import React from "react";
import { Scissors, Truck, RefreshCw, Sparkles, Check, ArrowRight } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: <Scissors className="w-6 h-6 text-amber-600" />,
      title: "मास्टरजी व डिज़ाइन चुनें",
      subtitle: "Choose Tailor & Customize",
      description:
        "अपने शहर के टॉप बुटीक या मास्टरजी को चुनें। गले का डिज़ाइन (Boat Neck, Deep U), आस्तीन (Sleeves), और कॉटन अस्तर ऑनलाइन सिलेक्ट करें।",
      highlight: "गला, आस्तीन व पैडिंग कस्टमाइज़ेशन",
    },
    {
      number: "02",
      icon: <Truck className="w-6 h-6 text-sky-600" />,
      title: "पुराने कपड़े से नाप पिकअप",
      subtitle: "No-Tape Measurement Pickup",
      description:
        "इंचिटेप उठाने की कोई ज़रूरत नहीं! हमारा डिलीवरी पार्टनर आपके घर आकर आपका सबसे सही फिटिंग वाला पुराना कपड़ा पिकअप कर लेगा।",
      highlight: "घर बैठे फ्री डोरस्टेप पिकअप",
    },
    {
      number: "03",
      icon: <RefreshCw className="w-6 h-6 text-emerald-600" />,
      title: "सिलाई व 7-दिन फ्री अल्टरेशन",
      subtitle: "Delivered with 100% Fit Guarantee",
      description:
        "मास्टरजी आपके पुराने नाप को हूबहू कॉपी करके नया कपड़ा सिलेंगे। डिलीवरी के बाद अगर 19-20 का भी फर्क लगे, तो 7 दिनों में फ्री अल्टरेशन।",
      highlight: "100% परफेक्ट फिटिंग गारंटी",
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-xs font-semibold text-amber-800">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>सरल व भरोसेमंद प्रक्रिया</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            ऑनलाइन सिलाई कैसे काम करती है?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            बिना दर्जी की दुकान जाए, सिर्फ 3 आसान स्टेप्स में घर बैठे अपने मनपसंद मास्टरजी से कपड़े सिलवाएं।
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="relative bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:shadow-lg hover:border-slate-300 transition-all duration-300 group"
            >
              {/* Step Number Top Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <span className="text-3xl font-black text-slate-300 font-mono tracking-tighter">
                  {step.number}
                </span>
              </div>

              {/* Text Information */}
              <div className="space-y-2 mb-6">
                <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">
                  {step.subtitle}
                </span>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Bottom Guarantee Highlight */}
              <div className="pt-4 border-t border-slate-200/70 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span className="text-xs font-semibold text-slate-800">
                  {step.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
