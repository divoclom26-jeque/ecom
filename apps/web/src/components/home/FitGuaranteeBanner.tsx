import React from "react";
import { ShieldCheck, RefreshCw, Truck, HeartHandshake, CheckCircle2 } from "lucide-react";

export function FitGuaranteeBanner() {
  return (
    <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-500/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-800/90 to-slate-800/50 border border-slate-700/80 rounded-3xl p-8 sm:p-12 backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Guarantee Header */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>नोवामार्ट 100% नो-रिस्क फिट प्रॉमिस</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                फिटिंग की पूरी गारंटी हमारी, <br />
                <span className="text-amber-400">वरना 7 दिनों में फ्री अल्टरेशन।</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
                अगर आपके नए सिलाए गए कपड़े में 19-20 का भी फर्क लगे, तो चिंता न करें। हमारा कूरियर पार्टनर आपके घर से कपड़ा दोबारा पिकअप करेगा और मास्टरजी फ्री में फिटिंग ठीक करके वापस पहुंचाएंगे।
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>जीरो हिडन चार्ज (₹0 अल्टरेशन कॉस्ट)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>घर बैठे पिकअप व री-डिलीवरी</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>48 घंटे में एक्सप्रेस अल्टरेशन</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>सीनियर मास्टरजी द्वारा रिव्यू</span>
                </div>
              </div>
            </div>

            {/* Right Column: 3 Pillars Card */}
            <div className="lg:col-span-5 space-y-3">
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">पुराना सैंपल कपड़ा तकनीक</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    मास्टरजी आपके सबसे पसंदीदा पुराने कुर्ते या ब्लाउज का हुबहू नाप लेथ-पैटर्न पर उतारते हैं।
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">7-दिन नो-क्वेश्चन रिटर्न & फिट</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    डैशबोर्ड पर 1-क्लिक में फ्री अल्टरेशन रिक्वेस्ट डालें, डिलीवरी बॉय 24 घंटे में पहुंचेगा।
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">मास्टरजी कारीगरी सम्मान</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    हर सिलाई लोकल दर्जी को सीधे फेयर वेज और डिजिटल पहचान दिलाती है।
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
