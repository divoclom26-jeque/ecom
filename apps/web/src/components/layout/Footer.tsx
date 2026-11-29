import React from "react";
import { ShieldCheck, RefreshCw, Headphones, Zap, Terminal } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="p-2.5 rounded-lg bg-brand-500/10 text-brand-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Ultra-Fast Shipping</h4>
              <p className="text-xs text-slate-400">Dispatch within 24 hours</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">100% Genuine</h4>
              <p className="text-xs text-slate-400">Verified authentic brands</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">7-Day Free Returns</h4>
              <p className="text-xs text-slate-400">Hassle-free instant refund</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">24/7 Priority Support</h4>
              <p className="text-xs text-slate-400">Live chat & call assistance</p>
            </div>
          </div>
        </div>

        {/* Links & Brand */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 py-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-base">
                N
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Nova<span className="text-brand-400">Mart</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              An enterprise-grade, high-concurrency modern e-commerce storefront architected for speed, reliability, and seamless shopping experiences.
            </p>
            {/* Tech Stack Pills */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                Engineered With
              </span>
              <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                  Next.js 15
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                  TypeScript
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                  Tailwind CSS
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                  PostgreSQL
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                  MongoDB
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                  Redis
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                  Turborepo
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                  Docker
                </span>
              </div>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-white mb-4">Shop Categories</h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">Consumer Electronics</li>
              <li className="hover:text-white transition-colors cursor-pointer">Premium Fashion</li>
              <li className="hover:text-white transition-colors cursor-pointer">Home & Living</li>
              <li className="hover:text-white transition-colors cursor-pointer">Gaming & Tech Gear</li>
              <li className="hover:text-white transition-colors cursor-pointer">Audio & Acoustics</li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-white mb-4">Customer Care</h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">Track Your Order</li>
              <li className="hover:text-white transition-colors cursor-pointer">Shipping & Delivery</li>
              <li className="hover:text-white transition-colors cursor-pointer">Returns & Exchanges</li>
              <li className="hover:text-white transition-colors cursor-pointer">Warranty Policy</li>
              <li className="hover:text-white transition-colors cursor-pointer">Privacy & Terms</li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-white mb-4">Architecture Roadmap</h5>
            <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-2">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Phase 1: MVP Core UI
              </div>
              <div className="text-slate-400">Phase 2: PostgreSQL & Mongo DB</div>
              <div className="text-slate-400">Phase 3: Auth & Microservices</div>
              <div className="text-slate-400">Phase 4: Payment Gateways</div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} NovaMart Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-400 font-mono">
            <Terminal className="w-3.5 h-3.5 text-brand-400" />
            <span>Monorepo powered by Turborepo & pnpm</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
