"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomTaskbar from "@/components/BottomTaskbar";
import { Settings, User, Bell, Shield, ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const sections = [
    { icon: <User className="w-5 h-5" />, label: "Profile", desc: "Update your name and email" },
    { icon: <Bell className="w-5 h-5" />, label: "Notifications", desc: "Choose what alerts you receive" },
    { icon: <Shield className="w-5 h-5" />, label: "Privacy & Security", desc: "Manage password and authentication" },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        <div className="flex items-center gap-4 mb-12">
          <Link href="/account" className="p-2 hover:bg-gray-100 rounded-full transition-all">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-4xl font-black tracking-tighter uppercase leading-none">Settings</h1>
        </div>

        <div className="space-y-6">
          {sections.map((section, i) => (
            <div key={i} className="glass bg-white p-8 rounded-[40px] border-white/50 border shadow-sm group hover:scale-[1.01] transition-all">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-14 h-14 bg-gray-100 rounded-3xl flex items-center justify-center group-hover:bg-neon-blue group-hover:text-white transition-colors">
                  {section.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-1">{section.label}</h3>
                  <p className="text-gray-400 text-sm">{section.desc}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">Full Name</label>
                    <input type="text" className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-neon-blue transition-all outline-none" placeholder="Sanaullah Khan" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-4">Email Address</label>
                    <input type="email" className="w-full bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-neon-blue transition-all outline-none" placeholder="sana@flexora.com" />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button className="flex items-center gap-2 bg-foreground text-white px-8 py-3 rounded-2xl font-bold hover:bg-neon-blue transition-colors group">
                  <Save className="w-5 h-5" />
                  Save Changes
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
      <BottomTaskbar />
    </main>
  );
}
