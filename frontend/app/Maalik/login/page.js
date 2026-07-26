"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ArrowRight } from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5001/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem("admin_token", data.token);
        router.push("/Maalik");
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Network error. Is the backend running?");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1600&q=80')] bg-cover bg-center">
      <div className="absolute inset-0 bg-white/90 backdrop-blur-sm" />
      
      <div className="relative w-full max-w-md">
        <div className="glass bg-white/80 p-10 rounded-[40px] shadow-2xl border-white border">
          <div className="text-center mb-10">
            <Link href="/" className="flex items-center justify-center gap-2 mb-4">
              <span className="text-3xl font-black tracking-tighter">FLEXORA</span>
              <div className="w-2 h-2 rounded-full bg-neon-blue neon-glow-blue" />
            </Link>
            <h2 className="text-xl font-bold text-gray-400 uppercase tracking-widest">Admin Portal</h2>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold tracking-widest text-gray-500 uppercase ml-4">Email</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white rounded-2xl py-4 px-12 focus:ring-2 focus:ring-neon-blue outline-none transition-all shadow-sm border border-gray-100"
                  placeholder="admin@flexora.com"
                  required
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold tracking-widest text-gray-500 uppercase ml-4">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white rounded-2xl py-4 px-12 focus:ring-2 focus:ring-neon-blue outline-none transition-all shadow-sm border border-gray-100"
                  placeholder="••••••••"
                  required
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              </div>
            </div>

            {error && <p className="text-red-500 text-sm font-bold text-center">{error}</p>}

            <button
              type="submit"
              className="w-full bg-foreground text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl hover:shadow-neon-blue/20"
            >
              LOGIN TO DASHBOARD
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
