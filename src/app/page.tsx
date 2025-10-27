
import Link from "next/link";
import { getServerUser } from "@/lib/auth";
import { CheckCircle2, Calendar, Zap, ArrowRight } from "lucide-react";

export default async function Home() {
  const user = await getServerUser();

  if (user) {
    return null; 
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex flex-col">
     
      <nav className="border-b border-[var(--color-border)] bg-[var(--card)]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
            ✓ TaskFlow
          </div>
          <div className="flex gap-4">
            <Link
              href="/auth/login"
              className="px-6 py-2 text-[var(--color-foreground)] hover:text-accent transition-colors font-medium"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="px-6 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg font-medium transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-20">
        <div className="max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[var(--color-foreground)] mb-6 leading-tight">
            Organize Your Tasks,{" "}
            <span className="bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
              Boost Productivity
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl text-[var(--color-muted)] mb-8 max-w-2xl mx-auto leading-relaxed">
            A modern task management platform with calendar integration, real-time updates, and intelligent task organization to help you stay on top of everything.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/auth/signup"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-accent hover:bg-accent-hover text-white text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Get Started Free
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/auth/login"
              className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-accent text-accent hover:bg-accent/10 text-lg font-semibold rounded-lg transition-all"
            >
              Sign In
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12">
            <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-6 hover:shadow-lg transition-all hover:border-accent">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <CheckCircle2 className="text-accent" size={32} />
                </div>
              </div>
              <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-2">
                Smart Task Management
              </h3>
              <p className="text-[var(--color-muted)] text-sm">
                Create, organize, and track tasks with priorities, due dates, and status updates.
              </p>
            </div>

            <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-6 hover:shadow-lg transition-all hover:border-accent">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <Calendar className="text-blue-500" size={32} />
                </div>
              </div>
              <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-2">
                Calendar View
              </h3>
              <p className="text-[var(--color-muted)] text-sm">
                Visualize your tasks on a beautiful calendar with color-coded priorities.
              </p>
            </div>

            <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-6 hover:shadow-lg transition-all hover:border-accent">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-purple-500/10 rounded-lg">
                  <Zap className="text-purple-500" size={32} />
                </div>
              </div>
              <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-2">
                Instant Updates
              </h3>
              <p className="text-[var(--color-muted)] text-sm">
                Real-time synchronization across all your devices and team members.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] bg-[var(--card)]/50 backdrop-blur-sm mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-[var(--color-muted)] text-sm">
          <p>© 2025 TaskFlow. Built with Next.js, React, and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
