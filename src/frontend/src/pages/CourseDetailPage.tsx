import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { BookOpen, ChevronLeft, Clock, FileText, Play } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllCourses, useGetQuestionsByCourse } from "../hooks/useQueries";

export default function CourseDetailPage() {
  const { courseId } = useParams({ from: "/layout/courses/$courseId" });
  const { data: courses, isLoading } = useGetAllCourses();
  const courseIdBig = BigInt(courseId);
  const course = courses?.find((c) => c.id === courseIdBig);
  const { data: questions, isLoading: qLoading } =
    useGetQuestionsByCourse(courseIdBig);

  const topics = [...new Set((questions ?? []).map((q) => q.topic))].filter(
    Boolean,
  );

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">Course not found.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link to="/courses">Back to Courses</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
      <Link
        to="/courses"
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-navy mb-6 w-fit"
        data-ocid="course_detail.back.link"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Courses
      </Link>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="h-40 rounded-2xl bg-gradient-to-br from-navy to-navy/60 flex items-center justify-center mb-6">
          <BookOpen className="w-16 h-16 text-teal opacity-80" />
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-navy mb-3">
          {course.title}
        </h1>
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {course.scheduleInfo}
          </span>
        </div>
        <p className="text-muted-foreground mb-6">{course.description}</p>

        {topics.length > 0 && (
          <Card className="border-0 shadow-card mb-6">
            <CardContent className="p-5">
              <h3 className="font-display font-semibold text-navy mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal" />
                Topics Covered
              </h3>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <Badge
                    key={t}
                    className="bg-navy/10 text-navy border-navy/20 font-normal"
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="border-0 shadow-card mb-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-foreground">
                  {qLoading ? "…" : (questions?.length ?? 0)} Questions
                  Available
                </p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  30-minute timed mock test
                </p>
              </div>
              <Button
                asChild
                className="bg-teal text-white hover:bg-teal/90 rounded-full"
                data-ocid="course_detail.take_test.button"
              >
                <Link to="/courses/$courseId/test" params={{ courseId }}>
                  <Play className="mr-2 w-4 h-4" />
                  Start Test
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
