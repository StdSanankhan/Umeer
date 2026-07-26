"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomTaskbar from "@/components/BottomTaskbar";
import { User, Settings, Package, Heart, LogOut, ChevronRight, Mail, Lock, X, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const router = useRouter();
  
  // Local state to simulate auth
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginView, setIsLoginView] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Check login status on load
  useEffect(() => {
    const savedLogin = localStorage.getItem("isLoggedIn") === "true";
    const savedEmail = localStorage.getItem("userEmail");
    if (savedLogin) {
      setIsLoggedIn(true);
      if (savedEmail) setEmail(savedEmail);
    }
  }, []);

  const menuItems = [
    { icon: <Package className="w-5 h-5" />, label: "My Orders", desc: "Track and manage your orders", href: "/orders" },
    { icon: <Heart className="w-5 h-5" />, label: "Wishlist", desc: "Items you've saved for later", href: "/wishlist" },
    { icon: <Settings className="w-5 h-5" />, label: "Settings", desc: "Manage your profile and security", href: "/settings" },
  ];

  const handleSignOut = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isLoginView ? "login" : "register";
      const res = await fetch(`http://localhost:5001/api/users/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        if (isLoginView) {
          setIsLoggedIn(true);
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("userEmail", email);
        } else {
          // After signup, switch to login view
          setIsLoginView(true);
          alert("Account created! Please sign in.");
          setPassword("");
        }
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch (err) {
      setError("Network error. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      {!isLoggedIn ? (
        <div className="max-w-md mx-auto px-6 pt-32 pb-20">
          <div className="glass bg-white p-8 md:p-12 rounded-[40px] border border-white/50 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/20 blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-neon-purple/20 blur-[80px]" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 mx-auto shadow-sm">
                <User className="w-8 h-8 text-black" />
              </div>
              
              <h2 className="text-3xl font-black tracking-tighter uppercase text-center mb-2">
                {isLoginView ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-gray-500 text-center mb-8 text-sm">
                {isLoginView 
                  ? "Sign in to access your Flexora account" 
                  : "Join Flexora for exclusive access"}
              </p>

              {error && (
                <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold uppercase tracking-widest border border-red-100 flex items-center gap-2 animate-pulse transition-all">
                  <X className="w-4 h-4" /> {error}
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <div>
                  <div className="relative focus-within:text-neon-blue text-gray-400 transition-colors">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-neon-blue transition-all outline-none text-black placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <div className="relative focus-within:text-neon-blue text-gray-400 transition-colors">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="Password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-12 focus:ring-2 focus:ring-neon-blue transition-all outline-none text-black placeholder:text-gray-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-black transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-black text-white font-bold py-3 rounded-xl hover:bg-neon-blue transition-all shadow-lg hover:shadow-neon-blue/30 uppercase tracking-widest text-sm mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Processing..." : (isLoginView ? "Sign In" : "Sign Up")}
                </button>
              </form>

              <div className="mt-8 text-center text-sm font-medium">
                <span className="text-gray-400">
                  {isLoginView ? "Don't have an account? " : "Already have an account? "}
                </span>
                <button 
                  onClick={() => setIsLoginView(!isLoginView)}
                  className="text-black hover:text-neon-blue transition-colors underline decoration-2 underline-offset-4"
                >
                  {isLoginView ? "Sign Up" : "Sign In"}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-white overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20" />
              <User className="w-10 h-10 text-gray-400 relative z-10" />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-black tracking-tighter uppercase mb-1">Flexora Member</h1>
              <p className="text-gray-500 font-medium">{email || "customer@flexora.com"}</p>
            </div>
            <button 
              onClick={handleSignOut}
              className="md:ml-auto flex items-center gap-2 text-red-500 font-bold hover:bg-red-50 p-3 px-6 rounded-2xl transition-all"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {menuItems.map((item, i) => (
              <Link 
                key={i} 
                href={item.href}
                className="glass bg-white p-6 rounded-[32px] border-white/50 border flex items-center justify-between hover:scale-[1.02] transition-all hover:shadow-lg group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center group-hover:bg-neon-blue group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.label}</h3>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-gray-300 group-hover:text-neon-blue transition-colors group-hover:translate-x-1" />
              </Link>
            ))}
          </div>

          <div className="mt-12 glass bg-black text-white p-8 rounded-[40px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue blur-[120px] opacity-20" />
            <div className="relative z-10">
              <h3 className="text-2xl font-black tracking-tight mb-4 uppercase">Flexora Elite</h3>
              <p className="text-gray-400 mb-6 max-w-md italic">Exclusive access to limited drops, early sales, and premium support.</p>
              <button className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-neon-blue transition-colors">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <BottomTaskbar />
    </main>
  );
}
