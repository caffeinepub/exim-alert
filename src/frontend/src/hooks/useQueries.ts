import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  Course,
  ExamSchedule,
  Notice,
  Question,
  TestSession,
  UserProfile,
} from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllCourses() {
  const { actor, isFetching } = useActor();
  return useQuery<Course[]>({
    queryKey: ["courses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCourses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllNotices() {
  const { actor, isFetching } = useActor();
  return useQuery<Notice[]>({
    queryKey: ["notices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllNotices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllSchedules() {
  const { actor, isFetching } = useActor();
  return useQuery<ExamSchedule[]>({
    queryKey: ["schedules"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSchedules();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetQuestionsByCourse(courseId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Question[]>({
    queryKey: ["questions", courseId?.toString()],
    queryFn: async () => {
      if (!actor || courseId === null) return [];
      return actor.getQuestionsByCourse(courseId);
    },
    enabled: !!actor && !isFetching && courseId !== null,
  });
}

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();
  const query = useQuery<UserProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetTestHistory() {
  const { actor, isFetching } = useActor();
  return useQuery<TestSession[]>({
    queryKey: ["testHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTestHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveUserProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["currentUserProfile"] }),
  });
}

export function useSubmitTestAnswers() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      courseId,
      answers,
    }: { courseId: bigint; answers: bigint[] }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitTestAnswers(courseId, answers);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testHistory"] }),
  });
}
