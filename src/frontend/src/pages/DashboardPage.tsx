import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Award, BookOpen, Clock, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetAllCourses,
  useGetAllSchedules,
  useGetCallerUserProfile,
  useGetTestHistory,
} from "../hooks/useQueries";

const SKELETON_KEYS_2 = ["sk-a", "sk-b"];

export default function DashboardPage() {
  const { identity } = useInternetIdentity();
  const { data: profile } = useGetCallerUserProfile();
  const { data: courses, isLoading: cLoading } = useGetAllCourses();
  const { data: history, isLoading: hLoading } = useGetTestHistory();
  const { data: schedules, isLoading: sLoading } = useGetAllSchedules();

  if (!identity) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 px-6">
        <Award className="w-16 h-16 text-navy/30" />
        <h2 className="font-display text-xl font-bold text-navy">
          Please login to view your dashboard
        </h2>
        <p className="text-muted-foreground text-sm text-center">
          Sign in to track your progress, access courses, and take mock tests.
        </p>
      </div>
    );
  }

  const latestScore =
    history && history.length > 0
      ? history.sort((a, b) => Number(b.completedAt) - Number(a.completedAt))[0]
      : null;

  const courseMap = new Map((courses ?? []).map((c) => [c.id.toString(), c]));

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-6">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-navy">
            Welcome back, {profile?.name ?? "Student"} 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Continue your exam preparation journey.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Courses",
              value: cLoading ? "—" : String(courses?.length ?? 0),
              icon: BookOpen,
              color: "bg-navy",
            },
            {
              label: "Tests Taken",
              value: hLoading ? "—" : String(history?.length ?? 0),
              icon: TrendingUp,
              color: "bg-teal",
            },
            {
              label: "Best Score",
              value: hLoading
                ? "—"
                : history && history.length > 0
                  ? `${Math.max(...history.map((h) => Number(h.score)))}%`
                  : "N/A",
              icon: Award,
              color: "bg-amber-500",
            },
            {
              label: "Upcoming",
              value: sLoading ? "—" : String(schedules?.length ?? 0),
              icon: Clock,
              color: "bg-rose-500",
            },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card
                className="border-0 shadow-card"
                data-ocid={`dashboard.stat.item.${i + 1}`}
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center shrink-0`}
                  >
                    <s.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xl font-display font-bold text-foreground">
                      {s.value}
                    </p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg text-navy">
                Your Courses
              </h2>
              <Link
                to="/courses"
                className="text-teal text-sm font-medium"
                data-ocid="dashboard.courses.link"
              >
                View all →
              </Link>
            </div>
            {cLoading
              ? SKELETON_KEYS_2.map((k) => (
                  <Skeleton key={k} className="h-24" />
                ))
              : (courses ?? []).slice(0, 4).map((course, i) => (
                  <Card
                    key={course.id.toString()}
                    className="border-0 shadow-card"
                    data-ocid={`dashboard.course.item.${i + 1}`}
                  >
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-navy/10 flex items-center justify-center shrink-0">
                        <BookOpen className="w-6 h-6 text-navy" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-foreground line-clamp-1">
                          {course.title}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                          {course.scheduleInfo}
                        </p>
                        <Progress value={40} className="mt-2 h-1.5" />
                      </div>
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="shrink-0 border-teal text-teal hover:bg-teal/10"
                        data-ocid={`dashboard.course.button.${i + 1}`}
                      >
                        <Link
                          to="/courses/$courseId"
                          params={{ courseId: course.id.toString() }}
                        >
                          Go
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
          </div>

          <div className="space-y-4">
            <Card
              className="border-0 shadow-card"
              data-ocid="dashboard.recent_score.card"
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-navy flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-teal" />
                  Last Test Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                {hLoading ? (
                  <Skeleton className="h-16" />
                ) : latestScore ? (
                  <>
                    <p className="font-display text-4xl font-bold text-teal">
                      {Number(latestScore.score)}%
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {courseMap.get(latestScore.courseId.toString())?.title ??
                        "Course"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {Number(latestScore.totalQuestions)} questions
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No tests taken yet. Start a mock test!
                  </p>
                )}
              </CardContent>
            </Card>

            <Card
              className="border-0 shadow-card"
              data-ocid="dashboard.upcoming_exam.card"
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-navy flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal" />
                  Upcoming Exam
                </CardTitle>
              </CardHeader>
              <CardContent>
                {sLoading ? (
                  <Skeleton className="h-16" />
                ) : (schedules ?? []).length > 0 ? (
                  <>
                    <p className="font-semibold text-sm text-foreground">
                      {schedules![0].title}
                    </p>
                    <Badge className="mt-2 bg-teal/10 text-teal border-teal/20">
                      {schedules![0].dateText}
                    </Badge>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No upcoming exams scheduled.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
