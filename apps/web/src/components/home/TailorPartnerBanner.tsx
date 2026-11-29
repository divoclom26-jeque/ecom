import React from "react";
import { Scissors, TrendingUp, CheckCircle, ArrowRight, Store } from "lucide-react";

export function TailorPartnerBanner() {
  return (
    <section className="py-16 bg-amber-500 text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-900 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/40">
                <Store className="w-3.5 h-3.5" />
                <span>टेलर व बुटीक पार्टनर्स के लिए विशेष आमंत्रण</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                क्या आप एक लोकल टेलर या बुटीक संचालक हैं?
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                अपनी सिलाई की कला को सिर्फ अपनी गली-मोहल्ले तक सीमित न रखें। NovaMart से जुड़कर अपने शहर और पूरे देश से रोज़ाना नए सिलाई ऑर्डर्स पाएं। डिलीवरी और पिकअप का सारा इंतज़ाम हम करेंगे।
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>पहले 30 दिन 0% कमीशन</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>फ्री डोरस्टेप कूरियर सपोर्ट</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>साप्ताहिक सीधा बैंक भुगतान</span>
                </div>
              </div>
            </div>

            {/* Right Column: CTA Box */}
            <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 p-6 rounded-2xl text-center space-y-4">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                डिजिटल टेलर बनें
              </span>
              <p className="text-xs text-slate-300">
                2 मिनट में अपनी दुकान का फ्री रजिस्ट्रेशन करें और अपने काम की फोटो अपलोड करें।
              </p>
              
              <button
                type="button"
                className="w-full py-3.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all duration-200 shadow-lg shadow-amber-500/25 active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>टेलर पार्टनर रजिस्टर करें</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-slate-400">
                हेल्पलाइन: 1800-890-TAILOR (टोल फ्री सहायता)
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
