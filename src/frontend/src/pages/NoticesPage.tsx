import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Bell, ChevronDown, ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useGetAllNotices } from "../hooks/useQueries";

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e"];

export default function NoticesPage() {
  const { data: notices, isLoading } = useGetAllNotices();
  const [expanded, setExpanded] = useState<string | null>(null);

  const sorted = [...(notices ?? [])].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt),
  );

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center">
            <Bell className="w-5 h-5 text-teal" />
          </div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-navy">
              Notices &amp; Announcements
            </h1>
            <p className="text-muted-foreground text-sm">
              Latest updates from examination authorities
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {SKELETON_KEYS.map((k) => (
              <Skeleton key={k} className="h-20" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div className="text-center py-16" data-ocid="notices.empty_state">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No notices available.</p>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="notices.list">
            {sorted.map((notice, i) => {
              const isOpen = expanded === notice.id.toString();
              const dateStr = new Date(
                Number(notice.createdAt) / 1_000_000,
              ).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              });
              return (
                <motion.div
                  key={notice.id.toString()}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i * 0.05, 0.3) }}
                  data-ocid={`notices.notice.item.${i + 1}`}
                >
                  <Card className="border-0 shadow-card overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded(isOpen ? null : notice.id.toString())
                      }
                      className="w-full text-left px-5 py-4 flex items-start gap-3 hover:bg-muted/40 transition-colors"
                      data-ocid={`notices.notice.toggle.${i + 1}`}
                      aria-expanded={isOpen}
                    >
                      <div className="w-8 h-8 rounded-lg bg-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Bell className="w-4 h-4 text-teal" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-foreground">
                          {notice.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {dateStr}
                        </p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                      )}
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <CardContent className="px-5 pb-5 pt-0">
                            <div className="ml-11 border-t border-border pt-4">
                              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                                {notice.body}
                              </p>
                            </div>
                          </CardContent>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}
