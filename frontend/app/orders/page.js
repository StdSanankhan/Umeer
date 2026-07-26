"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomTaskbar from "@/components/BottomTaskbar";
import { Package, Clock, CheckCircle, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function OrdersPage() {
  const orders = [
    { id: "FLX-1029", date: "April 15, 2026", total: "$49.00", status: "In Transit", items: 1 },
    { id: "FLX-0982", date: "March 22, 2026", total: "$129.00", status: "Delivered", items: 2 },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        <div className="flex items-center gap-4 mb-12">
          <Link href="/account" className="text-gray-400 hover:text-black transition-colors">Account</Link>
          <ChevronRight className="w-4 h-4 text-gray-300" />
          <h1 className="text-3xl font-black tracking-tighter uppercase leading-none">Your Orders</h1>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="glass bg-white p-8 rounded-[40px] border-white/50 border shadow-sm">
              <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-2">Order ID</p>
                  <h3 className="text-xl font-black">{order.id}</h3>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-2">Ordered on</p>
                  <p className="font-bold">{order.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${
                  order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {order.status === 'Delivered' ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                  {order.status}
                </div>
                <span className="text-gray-300">|</span>
                <span className="text-gray-500 font-medium">{order.items} Items</span>
                <span className="ml-auto font-black text-xl">{order.total}</span>
              </div>

              <div className="h-[1px] bg-black/5 mb-6" />

              <button className="w-full py-4 border-2 border-black rounded-2xl font-bold hover:bg-black hover:text-white transition-all">
                Track Package
              </button>
            </div>
          ))}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-gray-200 mx-auto mb-6" />
            <h2 className="text-xl font-bold mb-2">No orders found</h2>
            <p className="text-gray-500">You haven't placed any orders yet.</p>
          </div>
        )}
      </div>

      <Footer />
      <BottomTaskbar />
    </main>
  );
}
