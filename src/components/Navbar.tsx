'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, User, LogOut, Menu, X, Lock } from 'lucide-react';
import { legalConfig } from '@/config/legal.config';
import { auth } from '@/lib/firebase/config';
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';

export const Navbar: React.FC = () => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-950/80 border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
        
        {/* Logo & Brand */}
        <Link href="/" className="flex items-center space-x-2 text-lg font-bold tracking-tight text-white hover:opacity-90">
          <ShieldCheck className="w-6 h-6 text-cyan-400" />
          <span>{legalConfig.companyName}</span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-6 text-sm">
          <Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link>
          <Link href="/security" className="hover:text-cyan-400 transition-colors">Security</Link>
          <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
          <Link href="/privacy" className="hover:text-cyan-400 transition-colors">Privacy</Link>
          <Link href="/admin" className="flex items-center space-x-1 text-amber-400 hover:text-amber-300 font-medium">
            <Lock className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>
        </nav>

        {/* User Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-3">
              <span className="text-xs text-slate-400">{user.email}</span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-all"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link
              href="/admin"
              className="flex items-center space-x-1 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs shadow-lg shadow-cyan-600/20 transition-all"
            >
              <User className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 space-y-3">
          <Link href="/about" className="block text-sm hover:text-cyan-400" onClick={() => setMenuOpen(false)}>About</Link>
          <Link href="/security" className="block text-sm hover:text-cyan-400" onClick={() => setMenuOpen(false)}>Security</Link>
          <Link href="/contact" className="block text-sm hover:text-cyan-400" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link href="/privacy" className="block text-sm hover:text-cyan-400" onClick={() => setMenuOpen(false)}>Privacy</Link>
          <Link href="/admin" className="block text-sm text-amber-400 font-medium" onClick={() => setMenuOpen(false)}>Admin Portal</Link>
        </div>
      )}
    </header>
  );
};
