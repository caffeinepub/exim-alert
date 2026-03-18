import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  ChevronRight,
  Clock,
  FileCheck,
  GraduationCap,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetAllCourses,
  useGetAllNotices,
  useGetAllSchedules,
} from "../hooks/useQueries";

const FEATURES = [
  {
    icon: BookOpen,
    title: "Comprehensive Courses",
    desc: "CBLR 2018, F Card, G Card and Diploma in Customs Clearance courses",
  },
  {
    icon: FileCheck,
    title: "Mock Test Engine",
    desc: "Full-length timed tests and topic-wise practice questions",
  },
  {
    icon: GraduationCap,
    title: "Expert Study Material",
    desc: "Curated content aligned with CBEC/CBIC examination pattern",
  },
];

const SKELETON_KEYS_3 = ["sk-a", "sk-b", "sk-c"];

export default function LandingPage() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const { data: courses, isLoading: coursesLoading } = useGetAllCourses();
  const { data: notices, isLoading: noticesLoading } = useGetAllNotices();
  const { data: schedules, isLoading: schedulesLoading } = useGetAllSchedules();

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-2 md:w-3 bg-navy" />
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Badge className="bg-teal/10 text-teal border-teal/20 font-medium">
              India's #1 Customs Broker Exam Portal
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold text-navy leading-tight">
              Master Customs
              <br />
              Law &amp; <span className="text-teal">Logistics</span>
              <br />
              Licensing Exams
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-md">
              Comprehensive preparation for Customs Brokers Licensing
              Regulations 2018, F Card, G Card, and Diploma in Customs Clearance
              examinations.
            </p>
            <div className="flex flex-wrap gap-3">
              {isAuthenticated ? (
                <Button
                  asChild
                  className="bg-navy text-white hover:bg-navy/90 rounded-full px-6"
                  data-ocid="hero.dashboard.button"
                >
                  <Link to="/dashboard">
                    Go to Dashboard <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              ) : (
                <Button
                  onClick={() => login()}
                  disabled={isLoggingIn}
                  className="bg-navy text-white hover:bg-navy/90 rounded-full px-6"
                  data-ocid="hero.login.button"
                >
                  {isLoggingIn ? "Signing in…" : "Sign In / Register"}{" "}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              )}
              <Button
                asChild
                variant="outline"
                className="rounded-full border-navy/30 text-navy px-6"
                data-ocid="hero.courses.button"
              >
                <Link to="/courses">Browse Courses</Link>
              </Button>
            </div>
            <div className="flex gap-6 pt-2">
              <div>
                <p className="text-xl font-display font-bold text-navy">
                  5000+
                </p>
                <p className="text-xs text-muted-foreground">Students</p>
              </div>
              <div>
                <p className="text-xl font-display font-bold text-navy">200+</p>
                <p className="text-xs text-muted-foreground">
                  Practice Questions
                </p>
              </div>
              <div>
                <p className="text-xl font-display font-bold text-navy">98%</p>
                <p className="text-xs text-muted-foreground">Pass Rate</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden md:flex justify-center"
          >
            <div className="relative w-80 h-80 bg-navy rounded-3xl flex items-center justify-center shadow-2xl">
              <Shield className="w-32 h-32 text-teal opacity-80" />
              <div className="absolute -top-4 -right-4 bg-teal rounded-2xl p-4 shadow-lg">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-navy" />
                  <span className="text-navy font-semibold text-sm">
                    30 min tests
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 md:py-16 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <Card className="border-0 shadow-card h-full">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center mb-4">
                    <f.icon className="w-5 h-5 text-teal" />
                  </div>
                  <h3 className="font-display font-semibold text-navy mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-10 md:py-14 bg-muted px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-navy">
              Featured Courses
            </h2>
            <Link
              to="/courses"
              className="text-teal text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
              data-ocid="landing.courses.link"
            >
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {coursesLoading
              ? SKELETON_KEYS_3.map((k) => (
                  <Skeleton key={k} className="h-48 rounded-xl" />
                ))
              : (courses ?? []).slice(0, 3).map((course, i) => (
                  <motion.div
                    key={course.id.toString()}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    data-ocid={`landing.course.item.${i + 1}`}
                  >
                    <Card className="border-0 shadow-card overflow-hidden">
                      <div className="h-28 bg-gradient-to-br from-navy to-navy/70 flex items-center justify-center">
                        <BookOpen className="w-10 h-10 text-teal opacity-80" />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-foreground mb-1 line-clamp-2">
                          {course.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                          {course.description}
                        </p>
                        <Button
                          asChild
                          size="sm"
                          className="w-full bg-teal text-white hover:bg-teal/90 rounded-full"
                          data-ocid={`landing.course.button.${i + 1}`}
                        >
                          <Link
                            to="/courses/$courseId"
                            params={{ courseId: course.id.toString() }}
                          >
                            Continue →
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
          </div>
        </div>
      </section>

      {/* Notices + Schedules */}
      <section className="py-10 md:py-14 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-navy flex items-center gap-2">
                <Bell className="w-5 h-5 text-teal" />
                Latest Notices
              </h2>
              <Link
                to="/notices"
                className="text-teal text-sm font-medium"
                data-ocid="landing.notices.link"
              >
                View all
              </Link>
            </div>
            <Card className="border-0 shadow-card">
              <CardContent className="p-4 divide-y divide-border">
                {noticesLoading
                  ? SKELETON_KEYS_3.map((k) => (
                      <Skeleton key={k} className="h-12 my-2" />
                    ))
                  : (notices ?? []).slice(0, 4).map((n, i) => (
                      <div
                        key={n.id.toString()}
                        className="py-3"
                        data-ocid={`landing.notice.item.${i + 1}`}
                      >
                        <p className="font-medium text-sm text-foreground line-clamp-1">
                          {n.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {new Date(
                            Number(n.createdAt) / 1_000_000,
                          ).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    ))}
              </CardContent>
            </Card>
          </div>
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-navy flex items-center gap-2">
                <Clock className="w-5 h-5 text-teal" />
                Upcoming Exams
              </h2>
              <Link
                to="/schedules"
                className="text-teal text-sm font-medium"
                data-ocid="landing.schedules.link"
              >
                View all
              </Link>
            </div>
            <Card className="border-0 shadow-card">
              <CardContent className="p-4 divide-y divide-border">
                {schedulesLoading
                  ? SKELETON_KEYS_3.map((k) => (
                      <Skeleton key={k} className="h-12 my-2" />
                    ))
                  : (schedules ?? []).slice(0, 4).map((s, i) => (
                      <div
                        key={s.id.toString()}
                        className="py-3"
                        data-ocid={`landing.schedule.item.${i + 1}`}
                      >
                        <p className="font-medium text-sm text-foreground line-clamp-1">
                          {s.title}
                        </p>
                        <p className="text-xs text-teal font-medium mt-0.5">
                          {s.dateText}
                        </p>
                      </div>
                    ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-white/80 py-10 px-6 mt-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-6 h-6 text-teal" />
                <span className="font-display font-bold text-white text-lg">
                  Exim Alert
                </span>
              </div>
              <p className="text-sm max-w-xs text-white/60">
                India's trusted online exam portal for customs brokers and
                logistics professionals.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="font-semibold text-white mb-2">Platform</p>
                <ul className="space-y-1">
                  <li>
                    <Link
                      to="/courses"
                      className="hover:text-teal transition-colors"
                    >
                      Courses
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/notices"
                      className="hover:text-teal transition-colors"
                    >
                      Notices
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/schedules"
                      className="hover:text-teal transition-colors"
                    >
                      Schedules
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Account</p>
                <ul className="space-y-1">
                  <li>
                    <Link
                      to="/dashboard"
                      className="hover:text-teal transition-colors"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/profile"
                      className="hover:text-teal transition-colors"
                    >
                      Profile
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-6 text-xs text-white/40 text-center">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="underline hover:text-teal"
              target="_blank"
              rel="noreferrer"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
