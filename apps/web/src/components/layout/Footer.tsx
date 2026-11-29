import React from "react";
import { ShieldCheck, RefreshCw, Headphones, Zap, CreditCard, Lock } from "lucide-react";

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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-base">
                N
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Nova<span className="text-brand-400">Mart</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Connecting India&apos;s finest neighborhood master tailors and bespoke boutiques with customers nationwide. Doorstep garment pickup, precision custom measurements, and 100% perfect fit guarantee.
            </p>
            {/* Accepted Payments */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-slate-400" /> Secure Payments Accepted
              </span>
              <div className="flex flex-wrap gap-2 text-[11px] font-medium text-slate-300">
                <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
                  UPI / QR
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
                  Visa & Mastercard
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
                  RuPay
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
                  Net Banking
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
                  Cash on Delivery
                </span>
              </div>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-white mb-4">Custom Tailoring Services</h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">Designer Blouse Stitching</li>
              <li className="hover:text-white transition-colors cursor-pointer">Men&apos;s Bespoke Kurtas & Pajamas</li>
              <li className="hover:text-white transition-colors cursor-pointer">Salwar Kameez & Anarkali Suits</li>
              <li className="hover:text-white transition-colors cursor-pointer">Bespoke 2-Piece Suits & Blazers</li>
              <li className="hover:text-white transition-colors cursor-pointer">Bridal Lehengas & Gowns</li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-white mb-4">Customer Care & Guarantees</h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">Track Stitching Order</li>
              <li className="hover:text-white transition-colors cursor-pointer">2-Way Pickup & Delivery Policy</li>
              <li className="hover:text-white transition-colors cursor-pointer">7-Day Free Alteration Guarantee</li>
              <li className="hover:text-white transition-colors cursor-pointer">Naap / Measurement Guidelines</li>
              <li className="hover:text-white transition-colors cursor-pointer">Terms of Service & Privacy</li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-white mb-3">Newsletter & Offers</h5>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Subscribe to receive weekly exclusive deals, early product drops, and festive discount coupons.
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-brand-500 transition-colors"
              />
              <button className="w-full py-2.5 px-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold transition-colors shadow-sm">
                Get Exclusive Deals
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} NovaMart Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>256-bit SSL Encrypted Shopping</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
