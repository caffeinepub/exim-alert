import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type CourseId = bigint;
export interface Course {
    id: CourseId;
    title: string;
    description: string;
    scheduleInfo: string;
}
export type ScheduleId = bigint;
export interface TestSession {
    id: bigint;
    completedAt: bigint;
    userId: Principal;
    score: Percentage;
    totalQuestions: bigint;
    courseId: CourseId;
}
export type QuestionId = bigint;
export interface Notice {
    id: NoticeId;
    title: string;
    body: string;
    createdAt: bigint;
}
export interface Question {
    id: QuestionId;
    topic: string;
    correctIndex: bigint;
    explanation: string;
    questionText: string;
    courseId: CourseId;
    option1: string;
    option2: string;
    option3: string;
    option4: string;
}
export type NoticeId = bigint;
export type Percentage = bigint;
export interface UserProfile {
    name: string;
}
export interface ExamSchedule {
    id: ScheduleId;
    title: string;
    description: string;
    dateText: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCourse(title: string, description: string, scheduleInfo: string): Promise<CourseId>;
    addNotice(title: string, body: string): Promise<NoticeId>;
    addQuestion(courseId: CourseId, topic: string, questionText: string, option1: string, option2: string, option3: string, option4: string, correctIndex: bigint, explanation: string): Promise<QuestionId>;
    addSchedule(title: string, dateText: string, description: string): Promise<ScheduleId>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteCourse(id: CourseId): Promise<void>;
    deleteNotice(id: NoticeId): Promise<void>;
    deleteQuestion(id: QuestionId): Promise<void>;
    deleteSchedule(id: ScheduleId): Promise<void>;
    getAllCourses(): Promise<Array<Course>>;
    getAllNotices(): Promise<Array<Notice>>;
    getAllSchedules(): Promise<Array<ExamSchedule>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getQuestionsByCourse(courseId: CourseId): Promise<Array<Question>>;
    getTestHistory(): Promise<Array<TestSession>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initializeIfNeeded(): Promise<string>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitTestAnswers(courseId: CourseId, chosenOptions: Array<bigint>): Promise<{
        score: Percentage;
        totalQuestions: bigint;
    }>;
    updateCourse(id: CourseId, title: string, description: string, scheduleInfo: string): Promise<void>;
}
