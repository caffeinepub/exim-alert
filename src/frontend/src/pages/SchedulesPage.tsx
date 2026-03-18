import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Calendar, Clock } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllSchedules } from "../hooks/useQueries";

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d"];

export default function SchedulesPage() {
  const { data: schedules, isLoading } = useGetAllSchedules();

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center">
            <Calendar className="w-5 h-5 text-teal" />
          </div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-navy">
              Exam Schedules
            </h1>
            <p className="text-muted-foreground text-sm">
              Upcoming CBLR / F Card / G Card examination dates
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {SKELETON_KEYS.map((k) => (
              <Skeleton key={k} className="h-24" />
            ))}
          </div>
        ) : (schedules ?? []).length === 0 ? (
          <div className="text-center py-16" data-ocid="schedules.empty_state">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">
              No exam schedules available.
            </p>
          </div>
        ) : (
          <div className="space-y-4" data-ocid="schedules.list">
            {(schedules ?? []).map((s, i) => (
              <motion.div
                key={s.id.toString()}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.08, 0.3) }}
                data-ocid={`schedules.schedule.item.${i + 1}`}
              >
                <Card className="border-0 shadow-card">
                  <CardContent className="p-5 flex gap-4">
                    <div className="w-14 h-14 rounded-xl bg-navy flex flex-col items-center justify-center shrink-0">
                      <Calendar className="w-6 h-6 text-teal" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base text-foreground">
                        {s.title}
                      </h3>
                      <Badge className="mt-1.5 bg-teal/10 text-teal border-teal/20 text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {s.dateText}
                      </Badge>
                      {s.description && (
                        <p className="text-sm text-muted-foreground mt-2">
                          {s.description}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
