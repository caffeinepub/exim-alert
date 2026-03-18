import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Award,
  BookOpen,
  Check,
  Edit2,
  Loader2,
  TrendingUp,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetAllCourses,
  useGetCallerUserProfile,
  useGetTestHistory,
  useSaveUserProfile,
} from "../hooks/useQueries";

const SKELETON_KEYS_3 = ["sk-a", "sk-b", "sk-c"];

export default function ProfilePage() {
  const { identity } = useInternetIdentity();
  const { data: profile, isLoading: profileLoading } =
    useGetCallerUserProfile();
  const { data: history, isLoading: historyLoading } = useGetTestHistory();
  const { data: courses } = useGetAllCourses();
  const { mutate: saveProfile, isPending: saving } = useSaveUserProfile();

  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState("");

  const courseMap = new Map((courses ?? []).map((c) => [c.id.toString(), c]));
  const sortedHistory = [...(history ?? [])].sort(
    (a, b) => Number(b.completedAt) - Number(a.completedAt),
  );
  const bestScore =
    history && history.length > 0
      ? Math.max(...history.map((h) => Number(h.score)))
      : 0;

  if (!identity) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 px-6">
        <User className="w-16 h-16 text-navy/30" />
        <h2 className="font-display text-xl font-bold text-navy">
          Login to view your profile
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <Card
          className="border-0 shadow-card overflow-hidden"
          data-ocid="profile.card"
        >
          <div className="h-24 bg-gradient-to-r from-navy to-navy/70" />
          <CardContent className="px-6 pb-6">
            <div className="flex items-end gap-4 -mt-10 mb-4">
              <div className="w-20 h-20 rounded-2xl bg-teal flex items-center justify-center border-4 border-white shadow-lg">
                <User className="w-10 h-10 text-white" />
              </div>
              {!editing && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditing(true);
                    setNameInput(profile?.name ?? "");
                  }}
                  className="mb-2 text-muted-foreground hover:text-navy"
                  data-ocid="profile.edit.button"
                >
                  <Edit2 className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              )}
            </div>
            {profileLoading ? (
              <Skeleton className="h-8 w-40" />
            ) : editing ? (
              <div className="flex gap-2 items-center">
                <Input
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Your name"
                  className="max-w-xs"
                  data-ocid="profile.name.input"
                />
                <Button
                  size="sm"
                  onClick={() => {
                    saveProfile({ name: nameInput.trim() });
                    setEditing(false);
                  }}
                  disabled={saving || !nameInput.trim()}
                  className="bg-teal text-white hover:bg-teal/90"
                  data-ocid="profile.save.button"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                </Button>
              </div>
            ) : (
              <>
                <h2 className="font-display text-xl font-bold text-navy">
                  {profile?.name ?? "Student"}
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {identity.getPrincipal().toString().slice(0, 20)}…
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-3 gap-4">
          {[
            {
              label: "Tests Taken",
              value: historyLoading ? "—" : String(history?.length ?? 0),
              icon: TrendingUp,
            },
            {
              label: "Best Score",
              value: historyLoading
                ? "—"
                : history?.length
                  ? `${bestScore}%`
                  : "N/A",
              icon: Award,
            },
            {
              label: "Courses",
              value: String(courses?.length ?? 0),
              icon: BookOpen,
            },
          ].map((s, i) => (
            <Card
              key={s.label}
              className="border-0 shadow-card"
              data-ocid={`profile.stat.item.${i + 1}`}
            >
              <CardContent className="p-4 text-center">
                <s.icon className="w-5 h-5 text-teal mx-auto mb-1" />
                <p className="font-display font-bold text-xl text-navy">
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card
          className="border-0 shadow-card"
          data-ocid="profile.test_history.card"
        >
          <CardHeader>
            <CardTitle className="font-display text-lg text-navy flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal" />
              Test History
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            {historyLoading ? (
              <div className="space-y-3">
                {SKELETON_KEYS_3.map((k) => (
                  <Skeleton key={k} className="h-14" />
                ))}
              </div>
            ) : sortedHistory.length === 0 ? (
              <div
                className="text-center py-8"
                data-ocid="profile.test_history.empty_state"
              >
                <p className="text-muted-foreground text-sm">
                  No tests taken yet. Start a mock test!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {sortedHistory.map((session, i) => {
                  const courseName =
                    courseMap.get(session.courseId.toString())?.title ??
                    "Unknown Course";
                  const date = new Date(
                    Number(session.completedAt) / 1_000_000,
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  });
                  const score = Number(session.score);
                  return (
                    <div
                      key={session.id.toString()}
                      className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
                      data-ocid={`profile.test_history.item.${i + 1}`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                          score >= 75
                            ? "bg-teal/10"
                            : score >= 50
                              ? "bg-amber-50"
                              : "bg-red-50"
                        }`}
                      >
                        <p
                          className={`font-display font-bold text-sm ${
                            score >= 75
                              ? "text-teal"
                              : score >= 50
                                ? "text-amber-600"
                                : "text-red-500"
                          }`}
                        >
                          {score}%
                        </p>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground line-clamp-1">
                          {courseName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {date} · {Number(session.totalQuestions)} questions
                        </p>
                      </div>
                      <Badge
                        className={
                          score >= 75
                            ? "bg-teal/10 text-teal border-teal/20"
                            : score >= 50
                              ? "bg-amber-50 text-amber-600 border-amber-200"
                              : "bg-red-50 text-red-500 border-red-200"
                        }
                      >
                        {score >= 75 ? "Pass" : "Review"}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
