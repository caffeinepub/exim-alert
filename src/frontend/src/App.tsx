import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import CourseDetailPage from "./pages/CourseDetailPage";
import CoursesPage from "./pages/CoursesPage";
import DashboardPage from "./pages/DashboardPage";
import LandingPage from "./pages/LandingPage";
import MockTestPage from "./pages/MockTestPage";
import NoticesPage from "./pages/NoticesPage";
import ProfilePage from "./pages/ProfilePage";
import SchedulesPage from "./pages/SchedulesPage";
import TestResultPage from "./pages/TestResultPage";

const queryClient = new QueryClient();

const rootRoute = createRootRoute({ component: () => <Outlet /> });

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: LandingPage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const coursesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/courses",
  component: CoursesPage,
});

const courseDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/courses/$courseId",
  component: CourseDetailPage,
});

const mockTestRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/courses/$courseId/test",
  component: MockTestPage,
});

const testResultRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/courses/$courseId/result",
  component: TestResultPage,
});

const noticesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/notices",
  component: NoticesPage,
});

const schedulesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/schedules",
  component: SchedulesPage,
});

const profileRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/profile",
  component: ProfilePage,
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    indexRoute,
    dashboardRoute,
    coursesRoute,
    courseDetailRoute,
    mockTestRoute,
    testResultRoute,
    noticesRoute,
    schedulesRoute,
    profileRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
