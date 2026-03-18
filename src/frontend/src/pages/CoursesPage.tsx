import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { BookOpen, Clock } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllCourses } from "../hooks/useQueries";

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];

export default function CoursesPage() {
  const { data: courses, isLoading } = useGetAllCourses();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl md:text-3xl font-bold text-navy mb-2">
          All Courses
        </h1>
        <p className="text-muted-foreground mb-8">
          Comprehensive courses for customs broker licensing examinations.
        </p>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKELETON_KEYS.map((k) => (
              <Skeleton key={k} className="h-56" />
            ))}
          </div>
        ) : (
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="courses.list"
          >
            {(courses ?? []).map((course, i) => (
              <motion.div
                key={course.id.toString()}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                data-ocid={`courses.course.item.${i + 1}`}
              >
                <Card className="border-0 shadow-card h-full flex flex-col overflow-hidden group">
                  <div className="h-32 bg-gradient-to-br from-navy to-navy/60 flex items-center justify-center group-hover:from-navy/90 transition-all">
                    <BookOpen className="w-12 h-12 text-teal opacity-80" />
                  </div>
                  <CardContent className="p-5 flex flex-col flex-1">
                    <h2 className="font-display font-bold text-base text-foreground mb-2 line-clamp-2">
                      {course.title}
                    </h2>
                    <p className="text-sm text-muted-foreground flex-1 line-clamp-3 mb-3">
                      {course.description}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{course.scheduleInfo}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="flex-1 border-navy/20 text-navy hover:bg-navy/5"
                        data-ocid={`courses.course.button.${i + 1}`}
                      >
                        <Link
                          to="/courses/$courseId"
                          params={{ courseId: course.id.toString() }}
                        >
                          View Course
                        </Link>
                      </Button>
                      <Button
                        asChild
                        size="sm"
                        className="flex-1 bg-teal text-white hover:bg-teal/90"
                      >
                        <Link
                          to="/courses/$courseId/test"
                          params={{ courseId: course.id.toString() }}
                        >
                          Take Test
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {!isLoading && (courses ?? []).length === 0 && (
          <div className="text-center py-16" data-ocid="courses.empty_state">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No courses available yet.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
