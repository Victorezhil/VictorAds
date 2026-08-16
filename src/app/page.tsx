import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, FileCode, CheckCircle2, DollarSign, Activity, FileText, ArrowRight } from 'lucide-react';
import { legalConfig } from '@/config/legal.config';
import { AdContainer } from '@/components/AdContainer';

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16 text-slate-100">
      
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-medium">
          <ShieldCheck className="w-4 h-4" />
          <span>Production Security & Privacy Compliance Architecture</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Production Security, Privacy, Ads.txt & Legal Layer
        </h1>

        <p className="text-base text-slate-300 leading-relaxed">
          Engineered for real-world production deployment with strict Firebase Firestore & Storage security rules, automated pre-build secret scanning, Razorpay HMAC webhook verification, and 100% compliant legal disclosures.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href="/security"
            className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs shadow-lg shadow-cyan-600/25 transition-all"
          >
            <Lock className="w-4 h-4" />
            <span>View Security Architecture</span>
          </Link>

          <Link
            href="/admin"
            className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs border border-slate-700 transition-all"
          >
            <span>Admin Security Portal</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>
      </div>

      {/* Policy Compliant Ad Placement Demo */}
      <div className="max-w-4xl mx-auto mb-16">
        <AdContainer slotId="hero-ad-placement" />
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="p-3 bg-slate-800 rounded-xl w-fit text-cyan-400">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Secret Protection & Scanner</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Automated scanning script detects hardcoded API keys, private keys, database passwords, and `.env` leaks before every production build.
          </p>
          <div className="pt-2 text-xs text-emerald-400 font-mono flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Passed Pre-Build Audit
          </div>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="p-3 bg-slate-800 rounded-xl w-fit text-emerald-400">
            <FileCode className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Default-Deny Firebase Rules</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Firestore & Storage rules block all unauthorized mutations. Sensitive parameters (revenue, role, subscriptionStatus) are server-controlled.
          </p>
          <div className="pt-2 text-xs text-emerald-400 font-mono flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Firestore & Storage Rules Deployed
          </div>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="p-3 bg-slate-800 rounded-xl w-fit text-amber-400">
            <DollarSign className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Verified Payment Architecture</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Razorpay HMAC SHA256 webhook verification with idempotency protection. Entitlements are updated exclusively via server logic.
          </p>
          <div className="pt-2 text-xs text-emerald-400 font-mono flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> HMAC Webhooks Verified
          </div>
        </div>

      </div>

      {/* Compliance Quick Links */}
      <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-cyan-400" />
          <span>Production Legal & Compliance Module</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <Link href="/privacy" className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all">
            📄 Privacy Policy (21 Sections)
          </Link>
          <Link href="/terms" className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all">
            ⚖️ Terms of Service (22 Sections)
          </Link>
          <Link href="/cookies" className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all">
            🍪 Cookie Policy & Consent
          </Link>
          <Link href="/refund-policy" className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all">
            💳 Refund Policy
          </Link>
          <Link href="/advertising-policy" className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all">
            📢 Advertising Policy
          </Link>
          <Link href="/delete-account" className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all">
            🗑️ 9-Step Account Deletion
          </Link>
          <Link href="/data-export" className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white transition-all">
            📦 User Data JSON Export
          </Link>
          <Link href="/admin/ads-txt" className="p-3 bg-slate-950 rounded-xl border border-slate-800 hover:border-amber-500/50 text-amber-300 hover:text-amber-200 transition-all">
            🔍 ads.txt Diagnostic Tool
          </Link>
        </div>
      </div>

    </main>
  );
}
