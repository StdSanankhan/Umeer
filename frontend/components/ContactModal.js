"use client";

import { useState } from "react";
import { X, Mail, MessageSquare } from "lucide-react";

export default function ContactModal({ isOpen, onClose }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const res = await fetch("http://localhost:5001/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message })
      });
      
      if (res.ok) {
        setStatus("success");
        setTimeout(() => {
          onClose();
          setStatus("idle");
          setEmail("");
          setMessage("");
        }, 2000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative glass bg-white w-full max-w-lg rounded-[32px] p-8 shadow-2xl overflow-hidden border border-white/50">
        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/20 blur-[60px]" />
        
        <div className="flex justify-between items-center mb-6 relative z-10">
          <h2 className="text-2xl font-black tracking-tighter uppercase">Contact Support</h2>
          <button onClick={onClose} className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {status === "success" ? (
          <div className="text-center py-12 relative z-10">
            <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
            <p className="text-gray-500">We'll get back to you as soon as possible.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold tracking-widest uppercase text-gray-500 ml-2">Your Email</label>
              <div className="relative focus-within:text-neon-blue text-gray-400 transition-colors">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email" 
                  className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-neon-blue transition-all outline-none text-black placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold tracking-widest uppercase text-gray-500 ml-2">How can we help?</label>
              <div className="relative focus-within:text-neon-blue text-gray-400 transition-colors">
                <MessageSquare className="absolute left-4 top-4 w-5 h-5" />
                <textarea 
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your issue or question..." 
                  className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-neon-blue transition-all outline-none text-black placeholder:text-gray-400 resize-none"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-black text-white font-bold py-3 rounded-xl hover:bg-neon-blue transition-all shadow-lg hover:shadow-neon-blue/30 uppercase tracking-widest text-sm mt-4 disabled:opacity-70"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>
            {status === "error" && (
              <p className="text-red-500 text-sm text-center mt-2">Failed to send message. Please try again.</p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
