"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  LayoutDashboard, Package, ShoppingBag, Settings, Plus, LogOut, 
  ChevronRight, Check, X, Edit, Trash2, Image as ImageIcon,
  DollarSign, TrendingUp, Users, ExternalLink, Layers, Video, Menu
} from "lucide-react";
import Link from "next/link";

const API_URL = "http://localhost:5001/api";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ totalRevenue: 0, totalOrders: 0, totalProducts: 0 });
  const [settings, setSettings] = useState({ cashOnDelivery: true, bankTransfer: false, bankDetails: "" });
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState("product"); // 'product', 'banner', or 'category'
  const [editingItem, setEditingItem] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  
  // Form states
  const [formData, setFormData] = useState({ name: "", price: "", originalPrice: "", description: "", image: "", category: "", video: "", role: "" });
  const [isResetConfirming, setIsResetConfirming] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/Maalik/login");
    } else {
      fetchInitialData();
    }
  }, [router]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const data = new FormData();
    data.append("image", file);

    try {
      const res = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: data
      });
      const result = await res.json();
      if (res.ok) {
        setFormData({ ...formData, image: result.url });
      } else {
        alert("Upload Error: " + result.message);
      }
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Network Error: Could not reach the upload server. Make sure your backend is running.");
    } finally {
      setIsUploading(false);
    }
  };

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("admin_token");
      const headers = { "Content-Type": "application/json", "Authorization": `Bearer ${token}` };

      const [pRes, bRes, cRes, rRes, oRes, sRes, setRes] = await Promise.all([
        fetch(`${API_URL}/products`),
        fetch(`${API_URL}/banners`),
        fetch(`${API_URL}/categories`),
        fetch(`${API_URL}/reviews`),
        fetch(`${API_URL}/orders`),
        fetch(`${API_URL}/admin/stats`),
        fetch(`${API_URL}/admin/settings`)
      ]);
      
      const [pData, bData, cData, rData, oData, sData, setDataResult] = await Promise.all([
        pRes.json(), bRes.json(), cRes.json(), rRes.json(), oRes.json(), sRes.json(), setRes.json()
      ]);

      setProducts(pData);
      setBanners(bData);
      setCategories(cData);
      setReviews(rData);
      setOrders(oData);
      setStats(sData);
      setSettings(setDataResult);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    router.push("/Maalik/login");
  };

  // CRUD Operations
  const handleSaveItem = async (e) => {
    e.preventDefault();
    const endpointMap = {
      product: "products",
      banner: "banners",
      category: "categories",
      review: "reviews"
    };
    const endpoint = endpointMap[modalType];
    const method = editingItem ? "PUT" : "POST";
    const url = editingItem ? `${API_URL}/${endpoint}/${editingItem.id}` : `${API_URL}/${endpoint}`;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setIsModalOpen(false);
        setEditingItem(null);
        setFormData({ name: "", price: "", description: "", image: "", category: "", video: "", role: "" });
        fetchInitialData();
      } else {
        const errorData = await res.json();
        alert(`Error: ${errorData.message || "Failed to save item"}`);
      }
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Network Error: Could not connect to the server.");
    }
  };

  const handleDeleteItem = async (id, type) => {
    if (!confirm("Are you sure you want to delete this?")) return;
    const endpointMap = {
      product: "products",
      banner: "banners",
      category: "categories",
      review: "reviews"
    };
    const endpoint = endpointMap[type];
    try {
      const res = await fetch(`${API_URL}/${endpoint}/${id}`, { method: "DELETE" });
      if (res.ok) fetchInitialData();
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    if (item) {
      setFormData({ ...item });
    } else {
      setFormData({ name: "", price: "", description: "", image: "", category: "", video: "", role: "" });
    }
    setIsModalOpen(true);
  };

  const updateSetting = async (key, val) => {
    const newSettings = { ...settings, [key]: val };
    setSettings(newSettings);
    try {
      await fetch(`${API_URL}/admin/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSettings)
      });
    } catch (error) {
      console.error("Error updating settings:", error);
    }
  };

  const updateOrderStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`${API_URL}/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
      } else {
        alert("Failed to update status");
      }
    } catch (error) {
      console.error("Error updating order status:", error);
      alert("Error updating order status");
    }
  };

  const handleResetStats = async () => {
    if (!isResetConfirming) {
      setIsResetConfirming(true);
      setTimeout(() => setIsResetConfirming(false), 3000); // Reset button back to normal after 3 seconds
      return;
    }

    try {
      const res = await fetch(`${API_URL}/admin/reset`, { method: "DELETE" });
      if (res.ok) {
        setIsResetConfirming(false);
        fetchInitialData();
        alert("Store statistics and orders have been reset.");
      }
    } catch (error) {
      console.error("Error resetting stats:", error);
    }
  };

  const tabs = [
    { id: "dashboard", icon: LayoutDashboard, label: "Overview" },
    { id: "products", icon: Package, label: "Products" },
    { id: "categories", icon: Layers, label: "Categories" },
    { id: "reviews", icon: Video, label: "Reviews" },
    { id: "banners", icon: ImageIcon, label: "Banners" },
    { id: "orders", icon: ShoppingBag, label: "Orders" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-neon-blue border-t-transparent rounded-full animate-spin" />
        <p className="font-bold tracking-widest text-gray-400 text-xs">INITIALIZING DASHBOARD...</p>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex text-black">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`bg-[#0a0a0a] text-white transition-transform duration-300 fixed h-full z-50 shadow-2xl flex flex-col w-64
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neon-blue neon-glow-blue flex-shrink-0" />
            <span className="text-xl font-black tracking-tighter text-white">FLEXORA</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="text-white/50 hover:text-white p-2">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${activeTab === tab.id ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
            >
              <tab.icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-bold tracking-tight">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 p-4 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all font-bold"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span className="tracking-tight">Logout</span>
          </button>
        </div>
      </aside>

      {/* Content */}
      <section className="flex-1 p-6 md:p-10 overflow-y-auto w-full max-h-screen text-black">
        <header className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 lg:mb-12 gap-6">
          <div className="flex items-start lg:items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-3 bg-white rounded-2xl shadow-sm border border-gray-100 hover:bg-gray-50 flex-shrink-0 mt-1 lg:mt-0"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase text-black">{activeTab}</h1>
              <p className="text-gray-500 font-medium tracking-wide text-sm">Manage your platform and store properties</p>
            </div>
          </div>

          {(activeTab === 'products' || activeTab === 'banners' || activeTab === 'categories' || activeTab === 'reviews') && (
            <button 
              onClick={() => openModal(activeTab === 'products' ? "product" : activeTab === 'categories' ? "category" : activeTab === 'reviews' ? "review" : "banner")}
              className="bg-black text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-xl uppercase w-full lg:w-auto"
            >
              <Plus className="w-5 h-5" />
              ADD {activeTab.slice(0, -1)}
            </button>
          )}
        </header>

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 rounded-[20px] flex items-center justify-center text-blue-500">
                  <DollarSign className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Total Revenue</p>
                  <h2 className="text-3xl font-black tracking-tighter text-black">Rs. {stats.totalRevenue.toLocaleString()}</h2>
                </div>
              </div>
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex items-center gap-6">
                <div className="w-16 h-16 bg-green-50 rounded-[20px] flex items-center justify-center text-green-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Total Orders</p>
                  <h2 className="text-3xl font-black tracking-tighter text-black">{stats.totalOrders}</h2>
                </div>
              </div>
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex items-center gap-6">
                <div className="w-16 h-16 bg-purple-50 rounded-[20px] flex items-center justify-center text-purple-500">
                  <Package className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Total Products</p>
                  <h2 className="text-3xl font-black tracking-tighter text-black">{stats.totalProducts}</h2>
                </div>
              </div>
            </div>

            <div className="bg-black rounded-[40px] p-10 text-white flex items-center justify-between overflow-hidden relative">
                <div className="relative z-10">
                  <h2 className="text-4xl font-black tracking-tighter mb-2">STORE IS LIVE</h2>
                  <p className="text-white/60 font-bold max-w-md">Your e-commerce engine is performing healthy. All systems are operational.</p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link href="/" target="_blank" className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-neon-blue hover:text-white transition-all">
                      VIEW LIVE SITE <ExternalLink className="w-4 h-4" />
                    </Link>
                    <button 
                      onClick={handleResetStats}
                      className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 border-2 ${isResetConfirming ? 'bg-red-500 border-red-500 text-white animate-pulse' : 'bg-white/5 border-white/10 text-white/60 hover:border-red-500/50 hover:text-red-400'}`}
                    >
                      {isResetConfirming ? <Check className="w-4 h-4" /> : <Trash2 className="w-4 h-4" />}
                      {isResetConfirming ? 'CONFIRM RESET' : 'RESET ANALYTICS'}
                    </button>
                  </div>
               </div>
               <div className="w-64 h-64 bg-neon-blue/20 blur-[100px] rounded-full absolute -right-20 -bottom-20" />
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((p) => (
                <div key={p.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex flex-col group hover:border-neon-blue transition-colors">
                    <div className="w-full h-48 bg-gray-50 rounded-2xl flex items-center justify-center p-6 mb-6">
                        <img src={p.image} className="h-full object-contain group-hover:scale-110 transition-transform" alt={p.name} />
                    </div>
                    <div className="flex-1 mb-6">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold uppercase tracking-tight text-lg text-black">{p.name}</h4>
                          {p.category && (
                            <span className="text-[8px] font-black bg-gray-100 px-1.5 py-0.5 rounded tracking-widest text-gray-400 uppercase">
                              {p.category}
                            </span>
                          )}
                        </div>
                        <p className="text-neon-blue font-black text-xl">Rs. {parseFloat(p.price).toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => openModal("product", p)}
                        className="flex-1 p-3 bg-gray-50 rounded-xl hover:bg-black hover:text-white transition-all flex items-center justify-center gap-2 font-bold text-xs text-black"
                      >
                        <Edit className="w-4 h-4" /> EDIT
                      </button>
                      <button 
                        onClick={() => handleDeleteItem(p.id, "product")}
                        className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                </div>
            ))}
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((c) => (
                <div key={c.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex flex-col group hover:border-black transition-colors">
                    <div className="w-full h-40 bg-gray-50 rounded-2xl flex items-center justify-center p-6 mb-6">
                        <img src={c.image} className="h-full object-contain group-hover:scale-110 transition-transform" alt={c.name} />
                    </div>
                    <div className="flex-1 mb-6">
                        <h4 className="font-bold uppercase tracking-tight text-lg text-black">{c.name}</h4>
                        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Category Collection</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => openModal("category", c)}
                        className="flex-1 p-3 bg-gray-100 rounded-xl hover:bg-black hover:text-white transition-all flex items-center justify-center gap-2 font-bold text-xs text-black"
                      >
                        <Edit className="w-4 h-4" /> EDIT
                      </button>
                      <button 
                        onClick={() => handleDeleteItem(c.id, "category")}
                        className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                </div>
            ))}
          </div>
        )}

        {activeTab === 'banners' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {banners.map((b) => (
                <div key={b.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex items-center gap-6 group hover:border-black transition-colors">
                    <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center p-4 text-black">
                        <img src={b.image} className="h-full object-contain group-hover:rotate-12 transition-transform" alt="Banner" />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold uppercase tracking-tight text-black">Hero Asset</h4>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Image Only</p>
                    </div>
                    <div className="flex flex-col gap-2">
                       <button onClick={() => openModal("banner", b)} className="p-2 border border-black/5 rounded-lg hover:bg-black hover:text-white transition-all text-black">
                        <Edit className="w-4 h-4" />
                       </button>
                       <button onClick={() => handleDeleteItem(b.id, "banner")} className="p-2 border border-red-100 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                        <Trash2 className="w-4 h-4" />
                       </button>
                    </div>
                </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r) => (
                <div key={r.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex flex-col group hover:border-black transition-colors">
                    <div className="w-full h-40 bg-gray-50 rounded-2xl flex items-center justify-center relative overflow-hidden mb-6">
                        <img src={r.image} className="w-full h-full object-cover" alt={r.name} />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                          <Video className="text-white w-8 h-8" />
                        </div>
                    </div>
                    <div className="flex-1 mb-6">
                        <h4 className="font-bold uppercase tracking-tight text-lg text-black">{r.name}</h4>
                        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{r.role || 'Verified Customer'}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => openModal("review", r)}
                        className="flex-1 p-3 bg-gray-50 rounded-xl hover:bg-black hover:text-white transition-all flex items-center justify-center gap-2 font-bold text-xs text-black"
                      >
                        <Edit className="w-4 h-4" /> EDIT
                      </button>
                      <button 
                        onClick={() => handleDeleteItem(r.id, "review")}
                        className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                </div>
            ))}
          </div>
        )}

        {activeTab === 'orders' && (
            <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-8 py-6 text-xs font-bold tracking-widest text-gray-400 uppercase">Order Details</th>
                            <th className="px-8 py-6 text-xs font-bold tracking-widest text-gray-400 uppercase">Customer Info</th>
                            <th className="px-8 py-6 text-xs font-bold tracking-widest text-gray-400 uppercase">Status</th>
                            <th className="px-8 py-6 text-xs font-bold tracking-widest text-gray-400 uppercase">Price</th>
                            <th className="px-8 py-6 text-xs font-bold tracking-widest text-gray-400 uppercase">Method</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {[...orders].reverse().map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-8 py-6 flex flex-col justify-center">
                                    <p className="font-black text-sm text-black">Order #{order.id}</p>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">{new Date(order.created_at || order.id).toLocaleDateString()}</p>
                                </td>
                                <td className="px-8 py-6">
                                    <p className="font-bold text-black">{order.customerName}</p>
                                    <p className="text-[10px] text-gray-500 font-bold truncate max-w-[150px]">{order.phone} • {order.address}</p>
                                </td>
                                <td className="px-8 py-6">
                                    <select
                                      value={order.status || 'pending'}
                                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                      className={`px-4 py-2 outline-none cursor-pointer rounded-full text-[10px] font-black uppercase appearance-none ${
                                        order.status === 'delivered' ? 'bg-green-100 text-green-600' : 
                                        order.status === 'processing' ? 'bg-blue-100 text-blue-600' : 
                                        order.status === 'cancelled' ? 'bg-red-100 text-red-600' : 
                                        'bg-orange-100 text-orange-600'
                                      }`}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="processing">Processing</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </td>
                                <td className="px-8 py-6 font-black">Rs. {parseFloat(order.totalPrice).toLocaleString()}</td>
                                <td className="px-8 py-6">
                                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-gray-100 rounded-lg">
                                    {order.paymentMethod}
                                  </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}

        {activeTab === 'settings' && (
            <div className="max-w-xl space-y-8">
                <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
                  <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">Payment Methods</h3>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[32px]">
                        <div>
                            <p className="font-bold uppercase tracking-tight">Cash on Delivery</p>
                            <p className="text-xs text-gray-400">Accept cash payment upon arrival</p>
                        </div>
                        <button 
                            onClick={() => updateSetting('cashOnDelivery', !settings.cashOnDelivery)}
                            className={`w-14 h-8 rounded-full transition-all flex items-center px-1 ${settings.cashOnDelivery ? 'bg-green-500 shadow-lg shadow-green-500/20' : 'bg-gray-300'}`}
                        >
                            <div className={`w-6 h-6 bg-white rounded-full transition-all transform ${settings.cashOnDelivery ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                    </div>
                    <div className="flex flex-col p-6 bg-gray-50 rounded-[32px] gap-4">
                        <div className="flex items-center justify-between">
                          <div>
                              <p className="font-bold uppercase tracking-tight">Bank Transfer</p>
                              <p className="text-xs text-gray-400">Enable direct bank wire options</p>
                          </div>
                          <button 
                              onClick={() => updateSetting('bankTransfer', !settings.bankTransfer)}
                              className={`w-14 h-8 rounded-full transition-all flex items-center px-1 ${settings.bankTransfer ? 'bg-blue-500 shadow-lg shadow-blue-500/20' : 'bg-gray-300'}`}
                          >
                              <div className={`w-6 h-6 bg-white rounded-full transition-all transform ${settings.bankTransfer ? 'translate-x-6' : 'translate-x-0'}`} />
                          </button>
                        </div>
                        {settings.bankTransfer && (
                          <div className="mt-2 text-black">
                            <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-2">Bank Details (Account No, Title, IBAN)</label>
                            <textarea 
                              value={settings.bankDetails || ""}
                              onChange={(e) => setSettings({...settings, bankDetails: e.target.value})}
                              onBlur={(e) => updateSetting('bankDetails', e.target.value)}
                              rows={3}
                              placeholder="e.g. Bank Name: Example Bank&#10;Account Title: FLEXORA&#10;Account No: 123456789"
                              className="w-full mt-2 bg-white border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-neon-blue outline-none transition-all font-bold resize-none text-sm text-black"
                            />
                          </div>
                        )}
                    </div>
                    <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[32px]">
                        <div>
                            <p className="font-bold uppercase tracking-tight text-neon-purple">Offer System</p>
                            <p className="text-xs text-gray-400">Display original prices with strikethrough</p>
                        </div>
                        <button 
                            onClick={() => updateSetting('showOffers', !settings.showOffers)}
                            className={`w-14 h-8 rounded-full transition-all flex items-center px-1 ${settings.showOffers ? 'bg-neon-purple shadow-lg shadow-neon-purple/20' : 'bg-gray-300'}`}
                        >
                            <div className={`w-6 h-6 bg-white rounded-full transition-all transform ${settings.showOffers ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                    </div>
                  </div>
                </div>
            </div>
        )}
      </section>

      {/* CRUD Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="absolute inset-0 bg-foreground/80 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <div className="bg-white w-full max-w-xl rounded-[48px] p-10 sm:p-14 relative z-10 shadow-2xl animate-in fade-in zoom-in duration-300 my-auto">
            <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
              {editingItem ? 'Edit' : 'Add New'} {modalType}
            </h2>
            <p className="text-gray-400 font-medium mb-10">Fill in the details below to update your platform.</p>
            
            <form onSubmit={handleSaveItem} className="space-y-6 text-left text-black">
              <div className="grid grid-cols-2 gap-6">
                {(modalType === 'product' || modalType === 'category' || modalType === 'review') && (
                  <div className={modalType === 'review' ? 'col-span-1' : 'col-span-2'}>
                    <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Name</label>
                    <input 
                      required 
                      value={formData.name} 
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Enter name..."
                      className="w-full mt-2 bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-neon-blue outline-none transition-all font-bold text-black" 
                    />
                  </div>
                )}
                {modalType === 'review' && (
                  <div className="col-span-1">
                    <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Role/Title</label>
                    <input 
                      required 
                      value={formData.role} 
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      placeholder="e.g. Designer, Tech Enthusiast"
                      className="w-full mt-2 bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-neon-blue outline-none transition-all font-bold text-black" 
                    />
                  </div>
                )}
                {modalType === 'product' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Sale Price (Rs.)</label>
                      <input 
                        required 
                        type="number" 
                        value={formData.price} 
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        placeholder="499"
                        className="w-full mt-2 bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-neon-blue outline-none transition-all font-bold text-black" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Original Price (Rs.)</label>
                      <input 
                        type="number" 
                        value={formData.originalPrice} 
                        onChange={(e) => setFormData({...formData, originalPrice: e.target.value})}
                        placeholder="999"
                        className="w-full mt-2 bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-neon-blue outline-none transition-all font-bold text-black" 
                      />
                    </div>
                  </div>
                )}
                
                <div className={(modalType === 'product' || modalType === 'category' || modalType === 'review') ? 'col-span-2' : 'col-span-2'}>
                  <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">
                    {modalType === 'review' ? 'Thumbnail Image' : 'Display Image'}
                  </label>
                  <div className="flex flex-col gap-3 mt-2">
                    {formData.image && (
                      <div className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-100 p-2 relative group overflow-hidden">
                        <img src={formData.image} className="w-full h-full object-contain" alt="preview" />
                      </div>
                    )}
                    <label className={`w-full bg-gray-50 border-2 border-dashed border-gray-100 rounded-2xl py-4 px-6 flex items-center justify-center gap-3 cursor-pointer hover:border-neon-blue hover:text-neon-blue transition-all ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>
                      <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                      {isUploading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-neon-blue border-t-transparent rounded-full animate-spin" />
                          <span className="font-bold text-xs uppercase">Uploading...</span>
                        </>
                      ) : (
                        <>
                          <ImageIcon className="w-5 h-5" />
                          <span className="font-bold text-[10px] uppercase tracking-widest">Select From Documents</span>
                        </>
                      )}
                    </label>
                    <input 
                      required 
                      value={formData.image} 
                      onChange={(e) => setFormData({...formData, image: e.target.value})}
                      placeholder="Or enter path..."
                      className="w-full bg-gray-50 border-none rounded-2xl py-3 px-6 text-[10px] font-bold focus:ring-2 focus:ring-neon-blue outline-none transition-all" 
                    />
                  </div>
                </div>

                {modalType === 'review' && (
                  <div className="col-span-2">
                    <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Video File</label>
                    <div className="flex flex-col gap-3 mt-2">
                      <label className={`w-full bg-gray-50 border-2 border-dashed border-gray-100 rounded-2xl py-4 px-6 flex items-center justify-center gap-3 cursor-pointer hover:border-neon-blue hover:text-neon-blue transition-all ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>
                        <input type="file" accept="video/*" className="hidden" onChange={async (e) => {
                           const file = e.target.files[0];
                           if (!file) return;
                           setIsUploading(true);
                           const data = new FormData();
                           data.append("image", file); // uses same endpoint for now
                           try {
                             const res = await fetch(`${API_URL}/upload`, { method: "POST", body: data });
                             const result = await res.json();
                             if (res.ok) setFormData({ ...formData, video: result.url });
                           } catch (err) { console.error(err); }
                           setIsUploading(false);
                        }} />
                        <Video className="w-5 h-5" />
                        <span className="font-bold text-[10px] uppercase tracking-widest">Select Video File</span>
                      </label>
                      <input 
                        required 
                        value={formData.video} 
                        onChange={(e) => setFormData({...formData, video: e.target.value})}
                        placeholder="Video path (e.g. /uploads/video.mp4)"
                        className="w-full bg-gray-50 border-none rounded-2xl py-3 px-6 text-[10px] font-bold focus:ring-2 focus:ring-neon-blue outline-none transition-all" 
                      />
                    </div>
                  </div>
                )}

                {modalType === 'product' && (
                  <div className="col-span-2 md:col-span-1">
                    <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Category</label>
                    <select 
                      required
                      value={formData.category} 
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full mt-2 bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-neon-blue outline-none transition-all font-bold text-black appearance-none"
                    >
                      <option value="" disabled>Select</option>
                      {categories.map(c => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {modalType === 'product' && (
                <div>
                  <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Description</label>
                  <textarea 
                    rows={3}
                    value={formData.description} 
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Describe this product..."
                    className="w-full mt-2 bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-neon-blue outline-none transition-all font-bold resize-none" 
                  />
                </div>
              )}

              <div className="flex gap-4 pt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-5 rounded-3xl font-bold bg-gray-100 hover:bg-gray-200 transition-all uppercase tracking-widest text-[10px]">
                  CANCEL
                </button>
                <button type="submit" className="flex-[2] py-5 rounded-3xl font-bold bg-black text-white hover:scale-105 transition-all shadow-xl shadow-black/20 uppercase tracking-widest text-[10px]">
                  {editingItem ? 'Save Changes' : `Add ${modalType}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
