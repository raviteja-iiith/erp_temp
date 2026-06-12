import Link from "next/link";
import { GraduationCap, BookOpen, Shield, School, ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  const productName = process.env.NEXT_PUBLIC_PRODUCTNAME || "BasicSass";

  const portals = [
    {
      title: "Student & Parent Portal",
      description: "Access academic progress, view schedules, check attendance, review results, and manage fee payments.",
      icon: GraduationCap,
      gradient: "from-emerald-400 to-green-600",
      glowColor: "group-hover:shadow-emerald-500/25",
      href: "/student/dashboard",
    },
    {
      title: "Teacher Portal",
      description: "Manage class assignments, submit evaluation marks, track attendance, and publish announcements.",
      icon: BookOpen,
      gradient: "from-amber-400 to-orange-600",
      glowColor: "group-hover:shadow-amber-500/25",
      href: "/teacher/dashboard",
    },
    {
      title: "Principal & Admin Portal",
      description: "Configure academic calendars, manage rosters, assign teachers, monitor finance reports, and edit roles.",
      icon: Shield,
      gradient: "from-primary to-success",
      glowColor: "group-hover:shadow-primary/25",
      href: "/admin/dashboard",
    },
  ];

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-base-100 text-base-content">
      {/* Animated background ambient glows */}
      <div className="absolute left-1/4 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[150px] animate-glow-pulse" />
      <div className="absolute right-1/4 bottom-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-accent/8 blur-[130px] animate-glow-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[600px] w-[600px] rounded-full bg-success/5 blur-[180px] animate-subtle-drift" />

      {/* Top Navigation */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-8 animate-fade-in-up">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-success text-white shadow-lg shadow-primary/20 transition-transform duration-300 hover:scale-110">
            <School className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-base-content">
            {productName}
          </span>
        </div>
        <Link
          href="/auth/login"
          className="btn btn-primary btn-sm rounded-xl shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-primary/40 hover:scale-105 border-none"
        >
          Sign In
        </Link>
      </header>

      {/* Hero / Portal Selection */}
      <main className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-12 text-center sm:px-8 lg:py-20">
        <div className="max-w-2xl space-y-5 animate-fade-in-up-delay-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-4 py-1.5 text-xs font-semibold text-primary border border-primary/20 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            School ERP System Gateway
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]">
            <span className="bg-gradient-to-r from-base-content via-primary to-success bg-clip-text text-transparent">
              Empowering Modern
            </span>
            <br />
            <span className="bg-gradient-to-r from-success via-primary to-accent bg-clip-text text-transparent">
              School Communities
            </span>
          </h1>
          <p className="text-base text-base-content/60 sm:text-lg max-w-lg mx-auto leading-relaxed">
            Select your destination portal below to manage classes, grades, activities, and communication securely.
          </p>
        </div>

        {/* Portal Cards Grid */}
        <div className="mt-16 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portals.map((portal, index) => (
            <Link
              key={portal.title}
              href={portal.href}
              className={`group relative flex flex-col justify-between rounded-2xl border border-base-300/40 bg-base-200/30 backdrop-blur-md p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:bg-base-200/60 shadow-lg shadow-black/5 hover:shadow-2xl ${portal.glowColor} animate-fade-in-up-delay-${index + 2}`}
            >
              {/* Hover glow effect behind card */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-success/0 opacity-0 group-hover:opacity-5 transition-opacity duration-500" />

              <div className="relative z-10">
                {/* Icon wrapper */}
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${portal.gradient} text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}>
                  <portal.icon className="h-7 w-7" />
                </div>
                
                <h3 className="mt-6 text-xl font-bold text-base-content group-hover:text-primary transition-colors duration-300">
                  {portal.title}
                </h3>
                
                <p className="mt-3 text-sm text-base-content/50 leading-relaxed group-hover:text-base-content/70 transition-colors duration-300">
                  {portal.description}
                </p>
              </div>

              <div className="relative z-10 mt-8 flex items-center gap-1.5 text-sm font-semibold text-primary">
                Enter Portal
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-8 border-t border-base-300/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-base-content/40 animate-fade-in-up-delay-4">
        <p>© {new Date().getFullYear()} {productName}. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/legal/privacy" className="hover:text-primary transition-colors duration-300">Privacy Policy</Link>
          <Link href="/legal/terms" className="hover:text-primary transition-colors duration-300">Terms of Service</Link>
        </div>
      </footer>
    </div>
  );
}