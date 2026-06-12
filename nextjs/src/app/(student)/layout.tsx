"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  ClipboardList,
  Clock,
  FileText,
  GraduationCap,
  Megaphone,
  DollarSign,
  FolderOpen,
  User,
  Menu,
  X,
  Bell,
  LogOut,
  Calendar,
  School,
} from "lucide-react";

type NavLink = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

type NavGroup = {
  title: string;
  items: NavLink[];
};

const navGroups: NavGroup[] = [
  {
    title: "My Schooling",
    items: [
      { label: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
      { label: "Attendance", href: "/student/attendance", icon: ClipboardList },
      { label: "Timetable", href: "/student/timetable", icon: Clock },
    ],
  },
  {
    title: "Grades & Exams",
    items: [
      { label: "Examinations", href: "/student/examinations", icon: FileText },
      { label: "My Results", href: "/student/results", icon: GraduationCap },
    ],
  },
  {
    title: "School Services",
    items: [
      { label: "Announcements", href: "/student/announcements", icon: Megaphone },
      { label: "Fees & Dues", href: "/student/fees", icon: DollarSign },
      { label: "Materials", href: "/student/materials", icon: FolderOpen },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Profile", href: "/student/profile", icon: User },
    ],
  },
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
    router.refresh();
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="flex h-screen overflow-hidden bg-base-100 font-sans">
      {/* Mobile sidebar backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden transition-all duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-base-300/40 bg-base-200/80 backdrop-blur-xl p-4 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex h-14 items-center justify-between px-2 border-b border-base-300/40 mb-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-success text-white shadow-lg shadow-primary/20 transition-transform duration-300 hover:scale-110">
              <School className="h-4.5 w-4.5" />
            </div>
            <span className="font-bold text-base tracking-tight text-base-content">
              Student Portal
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-base-content/50 hover:bg-base-300/50 lg:hidden transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sidebar Nav Items */}
        <nav className="flex-1 overflow-y-auto space-y-5 px-1 pr-2">
          {navGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <h4 className="px-3 text-2xs font-bold uppercase tracking-wider text-base-content/35">
                {group.title}
              </h4>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`group flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-xl transition-all duration-300 ease-out relative ${
                          isActive
                            ? "bg-primary/15 text-primary font-semibold shadow-sm shadow-primary/5 pl-4"
                            : "text-base-content/60 hover:bg-base-300/30 hover:text-base-content hover:pl-4 hover:translate-x-1"
                        }`}
                      >
                        {/* Active vertical bar indicator */}
                        {isActive && (
                          <span className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-primary" />
                        )}
                        <item.icon
                          className={`h-4.5 w-4.5 transition-all duration-200 group-hover:scale-110 ${
                            isActive
                              ? "text-primary"
                              : "text-base-content/40 group-hover:text-base-content/70"
                          }`}
                        />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-base-300/40 pt-3 mt-4">
          <Link
            href="/student/profile"
            className="flex items-center gap-3 px-2 py-1.5 rounded-xl bg-base-300/20 hover:bg-base-300/40 transition-colors duration-200"
          >
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center text-white font-bold text-sm shadow-md shadow-primary/20">
              ST
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-base-content truncate">Student Portal</p>
              <p className="text-3xs text-base-content/50 truncate">Manage Profile</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-base-300/40 bg-base-200/60 backdrop-blur-xl flex items-center justify-between px-6 shrink-0 z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-base-content/60 hover:bg-base-300/40 lg:hidden transition-colors duration-200"
            >
              <Menu className="h-5.5 w-5.5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-base-content/50">
              <span>Student Hub</span>
              <span className="text-base-content/25">/</span>
              <span className="text-base-content font-semibold capitalize">
                {pathname.split("/").pop() || "Dashboard"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Academic Year Badge */}
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary border border-primary/20">
              <Calendar className="h-3.5 w-3.5" />
              AY {currentYear}-{currentYear + 1}
            </span>

            {/* Notification bell */}
            <button className="relative rounded-xl p-2 text-base-content/50 hover:bg-base-300/40 hover:text-base-content transition-all duration-200">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-primary animate-pulse shadow-sm shadow-primary/50" />
            </button>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="group btn btn-primary btn-sm rounded-xl border-none shadow-md shadow-primary/15 transition-all duration-300 hover:shadow-primary/30 hover:scale-105"
            >
              <LogOut className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              Logout
            </button>
          </div>
        </header>

        {/* Content Container */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-base-100 relative">
          {/* Subtle forest background ambient glow elements */}
          <div className="absolute right-10 top-10 -z-10 h-[350px] w-[350px] rounded-full bg-primary/4 blur-[120px] pointer-events-none animate-glow-pulse" />
          <div className="absolute left-1/3 bottom-10 -z-10 h-[300px] w-[300px] rounded-full bg-success/3 blur-[100px] pointer-events-none animate-subtle-drift" />
          
          <div className="max-w-7xl mx-auto space-y-6 animate-fade-in-up relative z-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}