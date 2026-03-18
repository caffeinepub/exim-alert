import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  FileText,
  Home,
  Loader2,
  LogIn,
  LogOut,
  Shield,
  User,
} from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetCallerUserProfile } from "../hooks/useQueries";
import ProfileSetup from "./ProfileSetup";

const navLinks = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Courses", to: "/courses" },
  { label: "Mock Tests", to: "/courses" },
  { label: "Notices", to: "/notices" },
  { label: "Schedules", to: "/schedules" },
];

const bottomTabs = [
  { label: "Home", to: "/", icon: Home },
  { label: "Courses", to: "/courses", icon: BookOpen },
  { label: "Tests", to: "/courses", icon: FileText },
  { label: "Notices", to: "/notices", icon: Bell },
  { label: "Profile", to: "/profile", icon: User },
];

export default function Layout() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const qc = useQueryClient();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const {
    data: profile,
    isLoading: profileLoading,
    isFetched,
  } = useGetCallerUserProfile();
  const showProfileSetup =
    isAuthenticated && !profileLoading && isFetched && profile === null;

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      qc.clear();
    } else {
      try {
        await login();
      } catch (err: any) {
        if (err?.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Desktop top nav */}
      <header className="hidden md:flex sticky top-0 z-50 w-full bg-card shadow-nav items-center px-6 py-3 gap-6">
        <Link to="/" className="flex items-center gap-2 mr-4">
          <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-lg text-navy">
            Exim Alert
          </span>
        </Link>
        <nav className="flex gap-1 flex-1" aria-label="Main navigation">
          {navLinks.map((l) => (
            <Link
              key={l.to + l.label}
              to={l.to}
              data-ocid={`nav.${l.label.toLowerCase().replace(" ", "_")}.link`}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                currentPath === l.to
                  ? "bg-navy/10 text-navy"
                  : "text-muted-foreground hover:text-navy hover:bg-navy/5"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Button
          onClick={handleAuth}
          disabled={isLoggingIn}
          data-ocid="nav.auth.button"
          className="bg-teal text-white hover:bg-teal/90 rounded-full px-5 text-sm"
        >
          {isLoggingIn ? (
            <>
              <Loader2 className="mr-2 h-3 w-3 animate-spin" />
              Logging in…
            </>
          ) : isAuthenticated ? (
            <>
              <LogOut className="mr-2 h-3 w-3" />
              Logout
            </>
          ) : (
            <>
              <LogIn className="mr-2 h-3 w-3" />
              Login / Register
            </>
          )}
        </Button>
      </header>

      {/* Mobile top bar */}
      <header className="flex md:hidden sticky top-0 z-50 w-full bg-card shadow-nav items-center px-4 py-3 justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-navy flex items-center justify-center">
            <Shield className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-display font-bold text-base text-navy">
            Exim Alert
          </span>
        </Link>
        <Button
          size="sm"
          onClick={handleAuth}
          disabled={isLoggingIn}
          data-ocid="nav.auth_mobile.button"
          className="bg-navy text-white hover:bg-navy/90 rounded-full px-4 text-xs h-8"
        >
          {isLoggingIn ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : isAuthenticated ? (
            "Logout"
          ) : (
            "Login"
          )}
        </Button>
      </header>

      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>

      {/* Mobile bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 md:hidden bg-card border-t border-border z-50 flex"
        aria-label="Bottom navigation"
      >
        {bottomTabs.map((tab) => {
          const Icon = tab.icon;
          const active =
            currentPath === tab.to ||
            (tab.to !== "/" && currentPath.startsWith(tab.to));
          return (
            <Link
              key={tab.label}
              to={tab.to}
              data-ocid={`bottom_nav.${tab.label.toLowerCase()}.link`}
              className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-colors ${
                active ? "text-navy" : "text-muted-foreground"
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? "text-navy" : ""}`} />
              <span className="text-[10px] font-medium">{tab.label}</span>
              {active && (
                <span className="absolute bottom-0 w-8 h-0.5 bg-teal rounded-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {showProfileSetup && <ProfileSetup />}
    </div>
  );
}
