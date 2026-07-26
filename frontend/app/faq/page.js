"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomTaskbar from "@/components/BottomTaskbar";
import { ChevronDown, ChevronUp, Smartphone, CreditCard, Truck } from "lucide-react";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      category: "Phone Covers",
      icon: <Smartphone className="w-6 h-6" />,
      questions: [
        { q: "What materials are your phone covers made from?", a: "Our covers are made using a combination of shock-absorbing TPU and durable polycarbonate to provide strong protection while staying lightweight." },
        { q: "Are your cases protective against drops?", a: "Yes, our cases are designed with reinforced corners and raised edges to help protect your phone from everyday drops and impacts." },
        { q: "Will the case make my phone bulky?", a: "No, our cases are slim-fit and designed to maintain the original feel of your phone while adding protection." },
        { q: "Are the cases compatible with wireless charging?", a: "Yes, all our cases support wireless charging without needing to be removed." },
        { q: "Do your cases support MagSafe?", a: "Selected models are fully MagSafe-compatible with built-in magnets for secure attachment." },
        { q: "Will the case turn yellow over time?", a: "We use anti-yellowing materials in our clear cases, but slight discoloration may occur over extended use depending on exposure." }
      ]
    },
    {
      category: "MagSafe Wallets",
      icon: <CreditCard className="w-6 h-6" />,
      questions: [
        { q: "What is a MagSafe wallet?", a: "A MagSafe wallet is a magnetic card holder that securely attaches to the back of your MagSafe-compatible phone or case." },
        { q: "How many cards can the wallet hold?", a: "Our wallets typically hold 2–4 cards comfortably while maintaining a slim profile." },
        { q: "Is the wallet secure? Will it fall off?", a: "No, our wallets use strong built-in magnets to ensure a firm and secure attachment during daily use." },
        { q: "Does the wallet block cards or damage them?", a: "No, the magnets are safe for standard credit and debit cards." },
        { q: "Can I use the wallet with any phone?", a: "The wallet works best with MagSafe-enabled iPhones or phones/cases that support magnetic attachment." },
        { q: "Can I use the wallet with a phone case?", a: "Yes, as long as the case is MagSafe-compatible." }
      ]
    },
    {
      category: "Orders & Support",
      icon: <Truck className="w-6 h-6" />,
      questions: [
        { q: "How long does delivery take?", a: "Orders are typically delivered within 3–7 business days depending on your location." },
        { q: "Do you offer returns or exchanges?", a: "Yes, we offer easy returns and exchanges within 7–14 days of delivery (terms apply)." },
        { q: "How can I track my order?", a: "Once your order is shipped, you’ll receive a tracking link via email or SMS." },
        { q: "What if I receive a damaged or wrong product?", a: "Contact our support team within 48 hours with photos, and we’ll resolve it quickly." }
      ]
    }
  ];

  const toggleAccordion = (globalIndex) => {
    setOpenIndex(openIndex === globalIndex ? null : globalIndex);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black tracking-tighter uppercase mb-4">How Can We Help?</h1>
          <p className="text-gray-500 font-medium">Everything you need to know about Flexora products and service.</p>
        </div>

        <div className="space-y-12">
          {faqData.map((section, sIndex) => (
            <div key={sIndex}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 text-black">
                  {section.icon}
                </div>
                <h2 className="text-2xl font-black tracking-tight uppercase">{section.category}</h2>
              </div>

              <div className="space-y-4">
                {section.questions.map((item, qIndex) => {
                  const globalIndex = `${sIndex}-${qIndex}`;
                  const isOpen = openIndex === globalIndex;
                  
                  return (
                    <div 
                      key={qIndex}
                      className={`glass bg-white rounded-[32px] overflow-hidden border transition-all duration-300 ${isOpen ? 'border-neon-blue shadow-lg' : 'border-white/50 hover:border-gray-200'}`}
                    >
                      <button 
                        onClick={() => toggleAccordion(globalIndex)}
                        className="w-full px-8 py-6 text-left flex items-center justify-between gap-4"
                      >
                        <span className="font-bold text-lg text-black">{item.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-neon-blue flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        )}
                      </button>
                      
                      <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="px-8 pb-8 text-gray-500 font-medium leading-relaxed">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 glass bg-black text-white p-12 rounded-[48px] text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue blur-[120px] opacity-20" />
          <div className="relative z-10">
            <h2 className="text-3xl font-black tracking-tighter uppercase mb-4">Still have questions?</h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto italic">We're here to help. Reach out to our 24/7 premium support team and we'll get back to you shortly.</p>
            <a href="/contact" className="inline-block bg-white text-black px-10 py-4 rounded-2xl font-black hover:bg-neon-blue transition-colors uppercase tracking-widest text-sm">
              Contact Support
            </a>
          </div>
        </div>
      </div>

      <Footer />
      <BottomTaskbar />
    </main>
  );
}
