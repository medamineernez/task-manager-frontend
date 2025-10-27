import { redirect } from 'next/navigation';
import { getServerUser } from '../../lib/auth';
import ThemeToggle from '../components/ThemeToggle';
import LogoutButton from '../components/LogoutButton';
import Link from 'next/link';
import { LayoutDashboard, CheckSquare, Calendar } from 'lucide-react';

export default async function DashboardPage() {
  const user = await getServerUser();
   
  if (!user) {
    redirect('/auth/login');
  }

  const quickLinks = [
    {
      title: 'Tasks',
      description: 'Manage and track your tasks',
      icon: CheckSquare,
      href: '/tasks',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Calendar',
      description: 'View tasks by date',
      icon: Calendar,
      href: '/calendar',
      color: 'from-purple-500 to-pink-500'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Header */}
      <div className="border-b border-[var(--color-border)] sticky top-0 z-30 bg-[var(--card)]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
                Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <LogoutButton />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-3">
            Welcome back, {user.name}! 👋
          </h2>
          <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
            Stay organized and manage your tasks efficiently. Get started by viewing your tasks or checking your calendar.
          </p>
        </div>

        {/* Quick Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:border-accent overflow-hidden relative"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${link.color} text-white`}>
                      <Icon size={28} />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2 group-hover:text-accent transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-[var(--color-muted)] text-sm">
                    {link.description}
                  </p>

                  {/* Arrow indicator */}
                  <div className="mt-4 inline-flex items-center text-accent font-semibold group-hover:translate-x-2 transition-transform">
                    Go to {link.title} →
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-6 text-center hover:border-accent transition-colors">
            <div className="text-4xl font-bold text-accent mb-2">📋</div>
            <p className="text-[var(--color-muted)] text-sm mb-2">Getting Started</p>
            <p className="text-2xl font-bold text-[var(--color-foreground)]">
              Create Your First Task
            </p>
          </div>

          <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-6 text-center hover:border-accent transition-colors">
            <div className="text-4xl font-bold text-accent mb-2">✨</div>
            <p className="text-[var(--color-muted)] text-sm mb-2">Pro Tip</p>
            <p className="text-2xl font-bold text-[var(--color-foreground)]">
              Use Calendar View
            </p>
          </div>

          <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-6 text-center hover:border-accent transition-colors">
            <div className="text-4xl font-bold text-accent mb-2">⚡</div>
            <p className="text-[var(--color-muted)] text-sm mb-2">Quick Access</p>
            <p className="text-2xl font-bold text-[var(--color-foreground)]">
              Floating Action Button
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
