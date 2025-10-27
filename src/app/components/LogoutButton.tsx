'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { LogOut } from 'lucide-react';

export default function LogoutButton() {
  const router = useRouter();
  const { logout } = useAuthStore();

  async function handleLogout() {
    console.log('Logging out...');
    
    await logout();
    
    setTimeout(() => {
      console.log('Redirecting to login');
      router.push('/auth/login');
    }, 100);
  }

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 hover:text-red-700 border border-red-500/30 hover:border-red-500/50 rounded-lg font-medium transition-all duration-200"
      aria-label="Logout"
      title="Logout"
    >
      <LogOut size={18} />
      <span className="hidden sm:inline">Logout</span>
    </button>
  );
}
