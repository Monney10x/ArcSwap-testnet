'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check if already authenticated
    const sessionToken = sessionStorage.getItem('admin_session');
    if (sessionToken) {
      router.push('/admin/dashboard');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Hash the password on client side for security
      const encoder = new TextEncoder();
      const data = encoder.encode(password);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');

      // Compare with stored hash (admin123 hashed)
      // SHA-256 of "admin123" = 0192523c1d6cba5c0b6370138a4172e0287cd5cbfe291eefaf1242a27126eaa6
      const correctHash = '0192523c1d6cba5c0b6370138a4172e0287cd5cbfe291eefaf1242a27126eaa6';

      if (hashHex === correctHash) {
        // Create session token
        const token = Math.random().toString(36).substring(2) + Date.now().toString(36);
        sessionStorage.setItem('admin_session', token);
        sessionStorage.setItem('admin_login_time', Date.now().toString());
        
        // Redirect to dashboard
        router.push('/admin/dashboard');
      } else {
        setError('Access Denied');
        setPassword('');
      }
    } catch (err) {
      setError('Authentication error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="absolute inset-0 z-0">
        <div className="glow-cyan" />
        <div className="glow-purple" />
        <div className="glow-blue" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="glass-card rounded-2xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gradient">Admin Dashboard</h1>
            <p className="text-muted-foreground">Enter your password to access the admin panel</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-2 rounded-lg bg-input text-foreground placeholder-muted-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                disabled={isLoading}
              />
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !password}
              className="w-full py-2 px-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 disabled:opacity-50 transition-all"
            >
              {isLoading ? 'Authenticating...' : 'Login'}
            </button>
          </form>

          <p className="text-xs text-center text-muted-foreground">
            Session expires when you logout or close the browser
          </p>
        </div>
      </div>
    </main>
  );
}
