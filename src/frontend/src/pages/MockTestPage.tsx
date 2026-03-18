import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetAllCourses,
  useGetQuestionsByCourse,
  useSubmitTestAnswers,
} from "../hooks/useQueries";

const TIMER_SECONDS = 30 * 60;

export default function MockTestPage() {
  const { courseId } = useParams({ from: "/layout/courses/$courseId/test" });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();

  const { data: courses } = useGetAllCourses();
  const courseIdBig = BigInt(courseId);
  const course = courses?.find((c) => c.id === courseIdBig);
  const { data: questions, isLoading } = useGetQuestionsByCourse(courseIdBig);
  const { mutate: submitTest, isPending: submitting } = useSubmitTestAnswers();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [started, setStarted] = useState(false);

  const handleSubmit = useCallback(() => {
    if (!questions || questions.length === 0) return;
    const chosenOptions: bigint[] = questions.map((_, i) =>
      answers[i] !== undefined ? BigInt(answers[i]) : BigInt(0),
    );
    submitTest(
      { courseId: courseIdBig, answers: chosenOptions },
      {
        onSuccess: (result) => {
          navigate({
            to: "/courses/$courseId/result",
            params: { courseId },
            search: {
              score: Number(result.score),
              total: Number(result.totalQuestions),
            } as any,
          });
        },
        onError: () => toast.error("Failed to submit test. Please try again."),
      },
    );
  }, [questions, answers, courseIdBig, courseId, submitTest, navigate]);

  useEffect(() => {
    if (!started) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [started, handleSubmit]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${String(sec).padStart(2, "0")}`;
  };

  if (!identity) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground mb-4">
          Please login to take tests.
        </p>
        <Button asChild variant="outline">
          <Link to="/courses">Back</Link>
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="max-w-xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div
        className="max-w-xl mx-auto px-4 py-16 text-center"
        data-ocid="mock_test.empty_state"
      >
        <p className="text-muted-foreground mb-4">
          No questions available for this course.
        </p>
        <Button asChild variant="outline">
          <Link to="/courses/$courseId" params={{ courseId }}>
            Back to Course
          </Link>
        </Button>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12">
        <Link
          to="/courses/$courseId"
          params={{ courseId }}
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-navy mb-6"
          data-ocid="mock_test.back.link"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </Link>
        <Card className="border-0 shadow-card">
          <CardContent className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center mx-auto">
              <Clock className="w-8 h-8 text-teal" />
            </div>
            <h1 className="font-display text-2xl font-bold text-navy">
              {course?.title ?? "Mock Test"}
            </h1>
            <div className="flex justify-center gap-6 text-sm">
              <div>
                <span className="font-bold text-navy">{questions.length}</span>{" "}
                <span className="text-muted-foreground">Questions</span>
              </div>
              <div>
                <span className="font-bold text-navy">30</span>{" "}
                <span className="text-muted-foreground">Minutes</span>
              </div>
              <div>
                <span className="font-bold text-navy">4</span>{" "}
                <span className="text-muted-foreground">Options each</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Answer all questions before the timer ends. Results will be shown
              immediately.
            </p>
            <Button
              onClick={() => setStarted(true)}
              className="bg-teal text-white hover:bg-teal/90 rounded-full px-8"
              data-ocid="mock_test.start.button"
            >
              Start Test
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const q = questions[currentIdx];
  const totalQ = questions.length;
  const options = [q.option1, q.option2, q.option3, q.option4];

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-muted-foreground">
          Q {currentIdx + 1} / {totalQ}
        </span>
        <Badge
          className={`${
            timeLeft < 300
              ? "bg-red-50 text-red-500 border-red-200"
              : "bg-teal/10 text-teal border-teal/20"
          } font-mono font-semibold`}
        >
          <Clock className="w-3.5 h-3.5 mr-1" />
          {formatTime(timeLeft)}
        </Badge>
      </div>
      <Progress value={(currentIdx / totalQ) * 100} className="mb-6 h-2" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          <Card className="border-0 shadow-card mb-6">
            <CardContent className="p-6">
              <Badge className="bg-navy/10 text-navy border-navy/20 mb-3 text-xs">
                {q.topic}
              </Badge>
              <p className="font-semibold text-base text-foreground leading-relaxed">
                {q.questionText}
              </p>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {options.map((opt, oi) => {
              const selected = answers[currentIdx] === oi;
              return (
                <button
                  type="button"
                  key={opt}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [currentIdx]: oi }))
                  }
                  data-ocid={`mock_test.option.${oi + 1}`}
                  className={`w-full text-left rounded-xl border-2 p-4 transition-all ${
                    selected
                      ? "border-teal bg-teal/5 text-teal"
                      : "border-border hover:border-navy/30 bg-card"
                  }`}
                >
                  <span
                    className={`inline-flex w-6 h-6 rounded-full text-xs font-bold items-center justify-center mr-3 ${
                      selected
                        ? "bg-teal text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span className="text-sm">{opt}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-3 mt-6">
        <Button
          variant="outline"
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          disabled={currentIdx === 0}
          className="flex-1"
          data-ocid="mock_test.prev.button"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Prev
        </Button>
        {currentIdx < totalQ - 1 ? (
          <Button
            onClick={() => setCurrentIdx((i) => i + 1)}
            className="flex-1 bg-navy text-white hover:bg-navy/90"
            data-ocid="mock_test.next.button"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={submitting}
            className="flex-1 bg-teal text-white hover:bg-teal/90"
            data-ocid="mock_test.submit.button"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <CheckCircle2 className="w-4 h-4 mr-2" />
            )}
            {submitting ? "Submitting…" : "Submit Test"}
          </Button>
        )}
      </div>

      <div className="mt-6">
        <p className="text-xs text-muted-foreground mb-2">Question Navigator</p>
        <div className="flex flex-wrap gap-2">
          {questions.map((_, i) => (
            <button
              type="button"
              key={questions[i].id.toString()}
              onClick={() => setCurrentIdx(i)}
              data-ocid={`mock_test.q_nav.${i + 1}`}
              className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${
                i === currentIdx
                  ? "bg-navy text-white"
                  : answers[i] !== undefined
                    ? "bg-teal/20 text-teal"
                    : "bg-muted text-muted-foreground hover:bg-muted/60"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
