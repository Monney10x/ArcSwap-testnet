'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminDashboard } from '@/components/AdminDashboard';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated
    const sessionToken = sessionStorage.getItem('admin_session');
    const loginTime = sessionStorage.getItem('admin_login_time');

    if (!sessionToken || !loginTime) {
      // No session, redirect to login
      router.push('/admin');
      return;
    }

    // Check if session has expired (24 hours)
    const now = Date.now();
    const sessionAge = now - parseInt(loginTime);
    const sessionTimeout = 24 * 60 * 60 * 1000; // 24 hours

    if (sessionAge > sessionTimeout) {
      // Session expired, clear and redirect
      sessionStorage.removeItem('admin_session');
      sessionStorage.removeItem('admin_login_time');
      router.push('/admin');
      return;
    }

    setIsAuthenticated(true);
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem('admin_session');
    sessionStorage.removeItem('admin_login_time');
    router.push('/admin');
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return null; // Router will redirect
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="absolute inset-0 z-0">
        <div className="glow-cyan" />
        <div className="glow-purple" />
        <div className="glow-blue" />
      </div>

      <div className="relative z-10">
        {/* Admin Header */}
        <div className="border-b border-border bg-background/50 backdrop-blur-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gradient">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <AdminDashboard />
      </div>
    </main>
  );
}
