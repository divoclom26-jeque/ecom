import React from "react";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

interface PopularCategoriesProps {
  onSelectCategory: (categorySlug: string) => void;
}

export function PopularCategories({ onSelectCategory }: PopularCategoriesProps) {
  const categories = [
    {
      id: "blouse",
      title: "डिज़ाइनर ब्लाउज",
      subtitle: "Princess Cut, Boat Neck, Padded",
      price: "₹499",
      delivery: "3-4 दिन",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      tag: "सबसे लोकप्रिय",
    },
    {
      id: "suit",
      title: "मेंस कोट-पैंट व 3-पीस सूट",
      subtitle: "Italian Cut, Tuxedo, Blazer",
      price: "₹2,499",
      delivery: "5-6 दिन",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      tag: "प्रीमियम टेलरिंग",
    },
    {
      id: "kurta",
      title: "फेस्टिव कुर्ता-पायजामा",
      subtitle: "Nehru Jacket, Pathani, Sherwani",
      price: "₹699",
      delivery: "4 दिन",
      image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=600&q=80",
      tag: "फेस्टिव स्पेशल",
    },
    {
      id: "salwar",
      title: "सलवार सूट व अनारकली",
      subtitle: "Palazzo, Straight Cut, Astar",
      price: "₹549",
      delivery: "4 दिन",
      image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80",
      tag: "डेली व फेस्टिव",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>लोकप्रिय श्रेणियां</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              कस्टम सिलाई की मुख्य श्रेणियां
            </h2>
            <p className="text-sm text-slate-500">
              हर कैटेगरी में मास्टर कारीगरों द्वारा की जाने वाली हस्तनिर्मित सिलाई
            </p>
          </div>

          <span className="text-xs font-semibold text-amber-700 hover:text-amber-800 transition-colors cursor-pointer hidden md:inline-flex items-center gap-1">
            <span>सभी सिलाई सेवाएं देखें</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="group cursor-pointer bg-slate-50 border border-slate-200/90 rounded-2xl overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container with Aspect Ratio */}
              <div className="relative aspect-[4/3] w-full bg-slate-200 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-full border border-stone-200/90 shadow-xs">
                  {cat.tag}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                    {cat.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase">सिलाई शुरुआत</span>
                    <span className="text-base font-black text-slate-900 font-mono tabular-nums">
                      {cat.price}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 group-hover:translate-x-1 transition-transform">
                    <span>सिलवाएं</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
