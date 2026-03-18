import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link, useParams, useSearch } from "@tanstack/react-router";
import { Award, CheckCircle2, Home, RotateCcw, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllCourses } from "../hooks/useQueries";

export default function TestResultPage() {
  const { courseId } = useParams({ from: "/layout/courses/$courseId/result" });
  const search = useSearch({ strict: false }) as {
    score?: number;
    total?: number;
  };
  const { data: courses } = useGetAllCourses();
  const course = courses?.find((c) => c.id === BigInt(courseId));

  const score = search.score ?? 0;
  const total = search.total ?? 0;
  const correct = Math.round((score / 100) * total);
  const incorrect = total - correct;

  const grade =
    score >= 75 ? "Excellent" : score >= 50 ? "Good" : "Needs Improvement";
  const gradeColor =
    score >= 75 ? "text-teal" : score >= 50 ? "text-amber-500" : "text-red-500";

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card
          className="border-0 shadow-card overflow-hidden"
          data-ocid="test_result.card"
        >
          <div className="h-4 bg-gradient-to-r from-navy to-teal" />
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-navy flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-teal" />
            </div>
            <h1 className="font-display text-2xl font-bold text-navy mb-1">
              Test Completed!
            </h1>
            <p className="text-sm text-muted-foreground mb-6">
              {course?.title}
            </p>

            <div className="mb-6">
              <p className="font-display text-6xl font-extrabold text-navy">
                {score}%
              </p>
              <p className={`text-lg font-semibold mt-1 ${gradeColor}`}>
                {grade}
              </p>
            </div>

            <Progress value={score} className="h-3 mb-6" />

            <div className="grid grid-cols-3 gap-4 mb-8 text-center">
              <div className="bg-muted rounded-xl p-3">
                <p className="font-bold text-xl text-foreground">{total}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
              <div className="bg-teal/10 rounded-xl p-3">
                <div className="flex items-center justify-center gap-1 mb-0.5">
                  <CheckCircle2 className="w-4 h-4 text-teal" />
                  <p className="font-bold text-xl text-teal">{correct}</p>
                </div>
                <p className="text-xs text-muted-foreground">Correct</p>
              </div>
              <div className="bg-red-50 rounded-xl p-3">
                <div className="flex items-center justify-center gap-1 mb-0.5">
                  <XCircle className="w-4 h-4 text-red-500" />
                  <p className="font-bold text-xl text-red-500">{incorrect}</p>
                </div>
                <p className="text-xs text-muted-foreground">Incorrect</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                asChild
                variant="outline"
                className="flex-1 border-navy/20 text-navy"
                data-ocid="test_result.retry.button"
              >
                <Link to="/courses/$courseId/test" params={{ courseId }}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retry
                </Link>
              </Button>
              <Button
                asChild
                className="flex-1 bg-navy text-white hover:bg-navy/90"
                data-ocid="test_result.home.button"
              >
                <Link to="/dashboard">
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
