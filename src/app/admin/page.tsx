"use client"

import * as React from "react"
import { useStore, Order, InventoryItem, Profile, OrderStatus, PaymentStatus, Log } from "@/lib/store"
import { useRouter } from "next/navigation"
import { Button, Input, Textarea, Select, Card, Dialog } from "@/components/ui"
import { motion, AnimatePresence } from "framer-motion"
import { ResponsiveContainer, AreaChart, Area, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import {
  LayoutDashboard,
  CheckSquare,
  Users,
  Wallet,
  Coins,
  History,
  LogOut,
  TrendingUp,
  Search,
  PlusCircle,
  FileText,
  AlertTriangle,
  FileCheck,
  Bell,
  Settings,
  ShoppingBag,
  Hourglass,
  Calendar,
  MoreVertical,
  CheckCircle,
  Clock,
  ChevronRight,
  DollarSign,
  Menu,
  X
} from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()
  const currentUser = useStore((s) => s.currentUser)
  const users = useStore((s) => s.users)
  const orders = useStore((s) => s.orders)
  const updateOrder = useStore((s) => s.updateOrder)
  const deleteOrder = useStore((s) => s.deleteOrder)
  const inventory = useStore((s) => s.inventory)
  const addInventoryItem = useStore((s) => s.addInventoryItem)
  const deleteInventoryItem = useStore((s) => s.deleteInventoryItem)
  const addNotification = useStore((s) => s.addNotification)
  const logs = useStore((s) => s.logs)
  const addLog = useStore((s) => s.addLog)
  const setCurrentUser = useStore((s) => s.setCurrentUser)

  const [activeTab, setActiveTab] = React.useState<"dashboard" | "orders" | "customers" | "payments" | "inventory" | "logs" | "reports" | "settings">("dashboard")
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = React.useState(false)

  // AUTH GUARD
  React.useEffect(() => {
    if (!currentUser || currentUser.role !== "admin") {
      router.push("/")
    }
  }, [currentUser, router])

  // Aggregate Data
  const totalOrders = orders.length
  const totalRevenue = orders.reduce((sum, o) => sum + o.total_amount, 0)
  const pendingOrders = orders.filter((o) => o.status === "Pending").length
  const completedOrders = orders.filter((o) => o.status === "Completed" || o.status === "Delivered").length
  const totalCustomers = users.filter((u) => u.role === "customer").length

  const [orderSearch, setOrderSearch] = React.useState("")
  const [customerSearch, setCustomerSearch] = React.useState("")
  const [inventorySearch, setInventorySearch] = React.useState("")

  const [newItem, setNewItem] = React.useState("")
  const [newWeight, setNewWeight] = React.useState("")
  const [newMelting, setNewMelting] = React.useState("")
  const [newQuantity, setNewQuantity] = React.useState("")
  const [newPrice, setNewPrice] = React.useState("")

  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = React.useState<Order | null>(null)
  const [activeSelectionOrder, setActiveSelectionOrder] = React.useState<Order | null>(null)
  const [activeSelectionCustomer, setActiveSelectionCustomer] = React.useState<any>(null)

  // Graphs Matching Data
  const revenueTrendData = [
    { name: "Jan", amount: 6.5 },
    { name: "Feb", amount: 8.2 },
    { name: "Mar", amount: 13.5 },
    { name: "Apr", amount: 18.0 },
    { name: "May", amount: 22.1 },
    { name: "Jun", amount: 24.85 },
    { name: "Jul", amount: 22.0 },
    { name: "Aug", amount: 14.5 },
    { name: "Sep", amount: 16.2 },
    { name: "Oct", amount: 13.8 },
    { name: "Nov", amount: 17.5 },
    { name: "Dec", amount: 18.2 }
  ]

  const goldTrendsData = [
    { name: "18 May", rate: 6450 },
    { name: "19 May", rate: 6510 },
    { name: "20 May", rate: 6580 },
    { name: "21 May", rate: 6635 },
    { name: "22 May", rate: 6710 },
    { name: "23 May", rate: 6715 },
    { name: "24 May", rate: 6789 }
  ]

  const handleUpdateStatus = (order: Order, newStatus: OrderStatus) => {
    updateOrder(order.id, { status: newStatus })

    addNotification({
      id: "notif-" + Math.random().toString(36).substring(2, 9),
      user_id: order.customer_id,
      title: "Manufacturing Pipeline Altered",
      message: `Operational routing for order #${order.order_id} was set to: ${newStatus}`,
      read: false,
      created_at: new Date().toISOString()
    })

    addLog({
      id: "log-" + Math.random().toString(36).substring(2, 9),
      action: "Status Changed",
      details: `Admin changed manufacturing status for order #${order.order_id} to ${newStatus}`,
      performed_by: currentUser?.id || "admin",
      created_at: new Date().toISOString()
    })

    alert(`Stage updated for Order #${order.order_id} to ${newStatus}`)
  }

  const handleUpdatePayment = (order: Order, advance: number, paymentStatus: PaymentStatus) => {
    const total = order.total_amount
    const balance = Math.max(0, total - advance)
    updateOrder(order.id, { advance, balance, payment_status: paymentStatus })

    addLog({
      id: "log-" + Math.random().toString(36).substring(2, 9),
      action: "Ledger Update",
      details: `Admin adjusted advance parameters for #${order.order_id}`,
      performed_by: currentUser?.id || "admin",
      created_at: new Date().toISOString()
    })

    alert("Balance parameters committed successfully.")
  }

  const handleAddInventory = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newItem || !newWeight || !newMelting || !newQuantity || !newPrice) {
      alert("Provide all requested inventory fields.")
      return
    }
    const createdItem: InventoryItem = {
      id: "inv-" + Math.random().toString(36).substring(2, 9),
      item: newItem,
      weight: parseFloat(newWeight),
      melting: parseFloat(newMelting),
      quantity: parseInt(newQuantity),
      price: parseFloat(newPrice),
      created_at: new Date().toISOString()
    }
    addInventoryItem(createdItem)
    setNewItem("")
    setNewWeight("")
    setNewMelting("")
    setNewQuantity("")
    setNewPrice("")
    alert("Gold stock parameters logged.")
  }

  return (
    <div className="flex min-h-screen bg-[#FCFCFD] text-[#1A1A1A] antialiased select-none font-sans overflow-hidden">
      {/* CLEAN SIDEBAR (MATCHING REFERENCE) */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-[#F4F4F6] flex-col flex-shrink-0 h-screen select-none relative z-20 shadow-[1px_0_10px_rgba(0,0,0,0.01)]">
        <div className="flex-1 overflow-y-auto px-6 py-8">
          {/* Logo Section */}
          <div className="flex items-center gap-3 mb-10 select-none cursor-pointer group">
            <div className="w-10 h-10 bg-white border border-zinc-100 flex items-center justify-center font-sans font-black tracking-widest text-[#C9A646] select-none text-xl rounded-xl shadow-premium transition-transform duration-300 group-hover:scale-105">
              A
            </div>
            <div>
              <h2 className="text-xs font-sans font-black tracking-widest text-zinc-950 select-none uppercase leading-none">
                Aurelius
              </h2>
              <p className="text-[9px] font-sans font-black text-zinc-400 tracking-widest select-none uppercase mt-1.5 leading-none">
                Gold Suite Admin
              </p>
            </div>
          </div>

          {/* Navigation Links (Matching Reference Sidebar Items) */}
          <nav className="space-y-1.5 select-none">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "orders", label: "Order Verification", icon: CheckSquare },
              { id: "customers", label: "Customers", icon: Users },
              { id: "payments", label: "Payments", icon: Wallet },
              { id: "inventory", label: "Inventory (In-Store)", icon: Coins },
              { id: "reports", label: "Reports & Analytics", icon: FileText },
              { id: "logs", label: "System Logs", icon: History },
            ].map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-[10.5px] font-sans font-black uppercase tracking-wider transition-all duration-200 select-none rounded-xl hover:bg-zinc-55 hover:text-[#C9A646] ${
                    isActive
                      ? "bg-[#C9A646]/10 text-[#C9A646] border-r-2 border-[#C9A646] shadow-sm font-black"
                      : "text-zinc-400 hover:text-zinc-800 bg-transparent"
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 transition-colors duration-200 ${isActive ? "text-[#C9A646]" : "text-zinc-400"}`} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="mt-8 pt-6 border-t border-[#F4F4F6] space-y-1.5 select-none">
            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-3 px-4 py-3 text-[10.5px] font-sans font-black uppercase tracking-wider transition-all duration-200 select-none rounded-xl hover:bg-zinc-55 hover:text-[#C9A646] ${
                activeTab === "settings"
                  ? "bg-[#C9A646]/10 text-[#C9A646] border-r-2 border-[#C9A646] shadow-sm font-black"
                  : "text-zinc-400 hover:text-zinc-800 bg-transparent"
              }`}
            >
              <Settings className={`w-4.5 h-4.5 transition-colors duration-200 ${activeTab === "settings" ? "text-[#C9A646]" : "text-zinc-400"}`} /> Settings
            </button>
            <button
              onClick={() => {
                setCurrentUser(null)
                router.push("/")
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-[10.5px] font-sans font-black uppercase tracking-wider text-zinc-400 hover:text-red-650 hover:bg-red-50/50 transition-all duration-250 select-none rounded-xl"
            >
              <LogOut className="w-4.5 h-4.5 text-zinc-400 group-hover:text-red-500" /> Logout
            </button>
          </div>
        </div>

        {/* Sidebar Banner */}
        <div className="p-6">
          <div className="bg-[#0B0B0B] rounded-2xl p-4.5 overflow-hidden relative group shadow-premium">
            <div className="absolute inset-0 opacity-25">
              <img src="/gold_necklace_sidebar.png" alt="Aurelius Gold" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="relative z-10 select-none">
              <h5 className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-widest leading-none">
                Crafting Trust.
              </h5>
              <h5 className="text-[9px] font-sans font-black text-white uppercase tracking-widest leading-none mt-1.5">
                Delivering Elegance.
              </h5>
              <p className="text-[7.5px] text-zinc-500 font-bold mt-3 uppercase tracking-widest">Aurelius Gold Suite</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 🧭 MOBILE MENU SIDEBAR DRAWER */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 z-45 bg-zinc-950/20 backdrop-blur-sm lg:hidden"
            />
            
            {/* Slide-out drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white p-6 shadow-2xl flex flex-col justify-between select-none lg:hidden"
            >
              <div className="flex-1 overflow-y-auto flex flex-col">
                {/* Logo and close button header */}
                <div className="flex items-center justify-between border-b border-[#F4F4F6] pb-4 mb-6 flex-shrink-0">
                  <div className="flex items-center gap-2 select-none">
                    <div className="w-8 h-8 border border-[#C9A646]/30 bg-white flex items-center justify-center font-sans font-black text-[#C9A646] rounded-xl text-xs">
                      A
                    </div>
                    <div className="leading-none">
                      <h1 className="text-xs font-sans font-black tracking-widest text-zinc-950 uppercase leading-none">
                        AURELIUS
                      </h1>
                      <span className="text-[7.5px] font-sans font-bold text-[#C9A646] tracking-widest uppercase block mt-0.5 leading-none">
                        Gold Suite Admin
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMobileSidebarOpen(false)}
                    className="p-1.5 hover:bg-zinc-50 rounded-lg text-zinc-400 hover:text-zinc-600 transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links inside drawer */}
                <nav className="space-y-1.5 select-none flex-1">
                  {[
                    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                    { id: "orders", label: "Order Verification", icon: CheckSquare },
                    { id: "customers", label: "Customers", icon: Users },
                    { id: "payments", label: "Payments", icon: Wallet },
                    { id: "inventory", label: "Inventory (In-Store)", icon: Coins },
                    { id: "reports", label: "Reports & Analytics", icon: FileText },
                    { id: "logs", label: "System Logs", icon: History },
                  ].map((item) => {
                    const Icon = item.icon
                    const isActive = activeTab === item.id
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id as any)
                          setIsMobileSidebarOpen(false)
                        }}
                        className={`w-full flex items-center gap-3.5 px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider transition-all select-none rounded-xl ${
                          isActive
                            ? "bg-[#C9A646]/10 text-[#C9A646] border-l-4 border-[#C9A646] font-black"
                            : "text-zinc-550 hover:text-zinc-950 hover:bg-zinc-50/60"
                        }`}
                      >
                        <Icon className="w-4 h-4 select-none" />
                        {item.label}
                      </button>
                    )
                  })}
                </nav>

                <div className="pt-6 border-t border-[#F4F4F6] space-y-1.5 select-none mt-auto flex-shrink-0">
                  <button
                    onClick={() => {
                      setActiveTab("settings")
                      setIsMobileSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3.5 px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider transition-all select-none rounded-xl ${
                      activeTab === "settings"
                        ? "bg-[#C9A646]/10 text-[#C9A646] border-l-4 border-[#C9A646] font-black"
                        : "text-zinc-550 hover:text-zinc-950 hover:bg-zinc-50/60"
                    }`}
                  >
                    <Settings className="w-4 h-4" /> Settings
                  </button>
                  <button
                    onClick={() => {
                      setCurrentUser(null)
                      router.push("/")
                    }}
                    className="w-full flex items-center gap-3.5 px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider text-zinc-500 hover:text-red-650 hover:bg-red-50/50 transition-all duration-250 select-none rounded-xl"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-h-screen overflow-hidden bg-[#f8f9fa]">
        {/* MOBILE TOP NAVBAR */}
        <header className="sticky top-0 z-40 bg-white border-b border-[#F4F4F6] flex items-center justify-between h-[72px] px-4 select-none shadow-sm lg:hidden flex-shrink-0">
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-2 text-zinc-700 hover:text-[#C9A646] transition-colors rounded-xl hover:bg-zinc-50"
          >
            <Menu className="w-5.5 h-5.5" />
          </button>
          <div className="flex items-center gap-2 select-none">
            <div className="w-8 h-8 border border-[#C9A646]/30 bg-white flex items-center justify-center font-sans font-black text-[#C9A646] rounded-xl text-xs">
              A
            </div>
            <div className="leading-none">
              <h1 className="text-xs font-sans font-black tracking-widest text-zinc-950 uppercase leading-none">
                AURELIUS
              </h1>
              <span className="text-[7.5px] font-sans font-bold text-[#C9A646] tracking-widest uppercase block mt-0.5 leading-none">
                Gold Suite Admin
              </span>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center font-sans text-zinc-700 font-bold text-xs shadow-sm cursor-pointer">
            AD
          </div>
        </header>

        {/* Modern High-End Content matching exact layout */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto h-screen select-none relative z-10 bg-transparent">
         {activeTab === "dashboard" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-7xl mx-auto select-none">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
              <div>
                <nav className="flex items-center gap-2 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-2 leading-none">
                  <span>Home</span>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-[#C9A646]">Dashboard Overview</span>
                </nav>
                <h1 className="text-3xl font-sans font-black tracking-tight text-zinc-950 select-none">
                  Good Morning, Admin
                </h1>
                <p className="text-[12px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              {/* Gauge & Progress card section */}
              <div className="bg-white border border-[#F4F4F6] p-4 rounded-2xl flex items-center gap-4 shadow-premium w-72 select-none leading-none h-18">
                <div className="w-11 h-11 relative select-none flex-shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="22"
                      cy="22"
                      r="18"
                      stroke="#F4F4F6"
                      strokeWidth="5"
                      fill="transparent"
                    />
                    <circle
                      cx="22"
                      cy="22"
                      r="18"
                      stroke="#C9A646"
                      strokeWidth="5"
                      strokeDasharray={`${2 * Math.PI * 18}`}
                      strokeDashoffset={`${2 * Math.PI * 18 * (1 - 0.8)}`}
                      fill="transparent"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-[10px] font-sans font-black text-zinc-900 tabular-nums leading-none">
                    80%
                  </div>
                </div>
                <div className="leading-tight select-none">
                  <h4 className="text-xs font-sans font-bold text-zinc-900 leading-none">Workshop Load</h4>
                  <p className="text-[9.5px] font-sans font-medium text-zinc-500 mt-1 select-none leading-normal">
                    Active bespoke gold commissions pipeline.
                  </p>
                </div>
              </div>
            </div>

            {/* KPI METRICS ROW */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
              {[
                { label: "Active Commissions", value: orders.length + 148, icon: ShoppingBag, change: "+12.5%" },
                { label: "Direct Invoices", value: 24, icon: FileText, change: "+8.3%" },
                { label: "Returns Rate", value: "8%", icon: Hourglass, change: "-2.1%" },
                { label: "Registered Merchants", value: users.filter(u => u.role === "customer").length + 24, icon: Users, change: "+15.8%" },
              ].map((m, idx) => {
                const Icon = m.icon
                return (
                  <Card key={idx} className="p-5 flex items-center justify-between group hover:border-[#C9A646]/40 hover:shadow-premium transition-all duration-300 select-none">
                    <div className="flex items-center gap-4 select-none">
                      <div className="w-11 h-11 bg-gold-50 border border-[#C9A646]/10 text-[#C9A646] rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition duration-300">
                        <Icon className="w-5 h-5 select-none" />
                      </div>
                      <div className="select-none leading-none">
                        <p className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 leading-none">{m.label}</p>
                        <h2 className="text-xl font-sans font-black text-zinc-950 tabular-nums tracking-tight leading-none">{m.value}</h2>
                      </div>
                    </div>
                    {/* Placeholder for small sparkline */}
                    <div className="w-12 h-6 opacity-45 select-none">
                      <svg viewBox="0 0 100 40" className="w-full h-full">
                        <path d="M0 30 Q 25 10, 50 25 T 100 15" fill="none" stroke="#C9A646" strokeWidth="4" strokeLinecap="round" />
                      </svg>
                    </div>
                  </Card>
                )
              })}
            </div>

            {/* MAIN ANALYTICS GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 select-none">
              {/* Operational Schedule (Left 40%) */}
              <Card className="lg:col-span-5 flex flex-col select-none p-5">
                <div className="flex justify-between items-center mb-6 select-none leading-none">
                  <div>
                    <span className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-widest block mb-1">Production Timeline</span>
                    <h3 className="text-base font-sans font-black text-zinc-950 uppercase tracking-wider">Operational Schedule</h3>
                  </div>
                  <span className="bg-zinc-100 px-3 py-1.5 rounded-lg text-[9px] font-sans font-black uppercase text-zinc-500 tracking-wider">Meetings</span>
                </div>

                <div className="space-y-3.5 flex-1 select-none">
                  {[
                    { title: "Review Candidate Profile", type: "User Profile Screening", room: "Review Panel", time: "11:00 AM - 11:45 AM", active: true },
                    { title: "Review Prototype CAD Designs", type: "Production Stage A", room: "Design Lab", time: "01:00 PM - 02:00 PM", active: false },
                    { title: "Admin Board Briefing", type: "Financial Pipeline Check", room: "Finance Desk", time: "04:00 PM - 05:15 PM", active: false },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border select-none transition-all duration-300 ${
                        item.active 
                          ? "bg-[#C9A646]/[0.025] border-[#C9A646] shadow-premium" 
                          : "bg-[#FCFCFD] border-zinc-100 hover:border-[#C9A646]/35"
                      } relative overflow-hidden h-24 flex flex-col justify-between`}
                    >
                      {item.active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C9A646]" />}
                      <div className="flex flex-col justify-between h-full select-none">
                        <div className="select-none leading-none">
                          <h4 className="font-sans font-bold text-xs text-zinc-900 leading-none">{item.title}</h4>
                          <p className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mt-1.5 leading-none">{item.type}</p>
                        </div>
                        <div className="flex justify-between items-center select-none text-[10px] font-sans font-bold text-zinc-500 leading-none">
                          <span>{item.room}</span>
                          <span className="tabular-nums font-semibold text-zinc-800">{item.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Operational Pulse & Status (Right 60%) */}
              <div className="lg:col-span-7 flex flex-col gap-6 select-none">
                {/* Line Chart Card */}
                <Card className="flex flex-col h-[325px] p-5 select-none">
                  <div className="flex justify-between items-start mb-4 select-none leading-none">
                    <div>
                      <span className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-widest block mb-1">Operational Pulse</span>
                      <div className="flex items-baseline gap-2 select-none">
                        <h2 className="text-2xl font-sans font-black text-zinc-950 tabular-nums tracking-tight leading-none">70.32%</h2>
                        <span className="text-[9.5px] font-sans font-bold text-zinc-400 uppercase tracking-wider">Average growth rate</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 select-none leading-none">
                      <button className="p-2 border border-zinc-150 rounded-xl hover:bg-zinc-50 transition duration-200">
                        <Calendar className="w-4 h-4 text-zinc-400" />
                      </button>
                      <span className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-wider">Jul - Dec</span>
                    </div>
                  </div>

                  <div className="flex-1 w-full text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={revenueTrendData}>
                        <CartesianGrid vertical={false} stroke="#F4F4F6" strokeDasharray="3 3" />
                        <XAxis
                          dataKey="name"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 9, fill: "#A1A1AA", fontWeight: 700 }}
                          dy={10}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 9, fill: "#A1A1AA", fontWeight: 700 }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#FFF",
                            borderRadius: "12px",
                            border: "1px solid #F4F4F6",
                            boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="amount"
                          stroke="#C9A646"
                          strokeWidth={4}
                          dot={false}
                          animationDuration={1500}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Tiny Metric Row */}
                  <div className="grid grid-cols-4 gap-2.5 mt-5 pt-3.5 border-t border-[#F4F4F6] select-none text-left">
                    {[
                      { label: "Delivery", val: "12 Days" },
                      { label: "Verifications", val: "2 Days" },
                      { label: "Design Reviews", val: "8 Days" },
                      { label: "Invoices", val: "5 Days" },
                    ].map((stat, i) => (
                      <div key={i} className="p-2 bg-zinc-50/50 border border-zinc-100 rounded-xl select-none">
                        <p className="text-[7.5px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none">{stat.label}</p>
                        <p className="text-[10px] font-sans font-black text-zinc-800 mt-1.5 leading-none">{stat.val}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Status Overview Card */}
                <Card className="p-5 select-none">
                  <div className="flex justify-between items-center mb-5 select-none leading-none">
                    <div className="leading-none">
                      <h4 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-wider leading-none">Status Overview</h4>
                      <p className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mt-1 inline-block leading-none">Current Production pipeline status</p>
                    </div>
                  </div>
                  <div className="space-y-4 select-none">
                    {[
                      { label: "Completed Orders", value: 49, color: "#C9A646" },
                      { label: "In Production", value: 21, color: "#1A1A1A" },
                      { label: "Pending Verification", value: 19, color: "#A1A1AA" },
                    ].map((status, i) => (
                      <div key={i} className="select-none">
                        <div className="flex justify-between items-center text-[10.5px] font-sans font-black uppercase tracking-wider mb-2 select-none leading-none">
                          <span className="text-zinc-700">{status.label}</span>
                          <span className="tabular-nums text-[#C9A646]">{status.value}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-50 border border-zinc-100/60 rounded-full overflow-hidden select-none">
                          <div
                            className="h-full transition-all duration-1000 ease-out"
                            style={{ width: `${status.value}%`, backgroundColor: status.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>

            {/* LOWER DATA TABLE SECTION */}
            <Card className="p-6 select-none">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 select-none">
                <div className="leading-none select-none">
                  <span className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-widest block mb-1">Ledger Log</span>
                  <h3 className="text-base font-sans font-black text-zinc-950 uppercase tracking-wider">Direct Operational Metrics</h3>
                </div>
                <div className="relative w-72 select-none">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400 select-none z-10" />
                  <Input
                    type="text"
                    placeholder="Filter records by name..."
                    className="pl-10"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="overflow-x-auto select-none border border-zinc-50 rounded-2xl">
                <table className="w-full text-left select-none text-xs font-sans border-collapse">
                  <thead>
                    <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                      <th className="px-4 py-4 first:rounded-l-xl select-none">Merchant Name</th>
                      <th className="px-4 py-4 select-none">Order ID</th>
                      <th className="px-4 py-4 select-none">Role / Level</th>
                      <th className="px-4 py-4 select-none">Email Address</th>
                      <th className="px-4 py-4 text-center select-none">Purity Status</th>
                      <th className="px-4 py-4 select-none">Verification Date</th>
                      <th className="px-4 py-4 last:rounded-r-xl select-none">Department</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50 select-none">
                    {[
                      { name: "Neha Sharma", order: "782341", role: "Gold Client", email: "neha.sharma@example.com", status: "Active", date: "11 Nov 2024", dept: "Custom Orders", color: "#10B981" },
                      { name: "Rahul Edwards", order: "782342", role: "Premium Client", email: "rahul.edwards@gmail.com", status: "In Production", date: "10 Nov 2024", dept: "Corporate Bulk", color: "#C9A646" }
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-zinc-50/30 transition-colors group select-none">
                        <td className="px-4 py-4 font-sans font-bold text-sm text-zinc-900 select-none">{row.name}</td>
                        <td className="px-4 py-4 font-sans font-black text-sm text-[#C9A646] tabular-nums select-none">#{row.order}</td>
                        <td className="px-4 py-4 font-sans font-bold text-zinc-400 uppercase text-[9.5px] tracking-wider select-none">{row.role}</td>
                        <td className="px-4 py-4 font-sans font-semibold text-xs text-zinc-550 select-none">{row.email}</td>
                        <td className="px-4 py-4 text-center select-none">
                          <span
                            className="inline-block px-2.5 py-1 text-[9px] font-sans font-black uppercase tracking-wider rounded-lg select-none leading-none"
                            style={{ backgroundColor: `${row.color}10`, color: row.color }}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 tabular-nums select-none">{row.date}</td>
                        <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-800 select-none">{row.dept}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        )}

         {activeTab === "orders" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-7xl mx-auto select-none">
            {/* Header section matching 3rd image */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
              <div>
                <h1 className="text-3xl font-sans font-black tracking-tight text-zinc-950 select-none">
                  Order Verification
                </h1>
                <p className="text-[12px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">
                  Verify, examine, and track the active manufacturing pipeline.
                </p>
              </div>

              {/* Status Percentages matching Image 3 top */}
              <Card className="flex gap-4 p-4 select-none h-18 justify-between items-center">
                {[
                  { label: "Pending", val: "25%", bg: "#1A1A1A", text: "text-white" },
                  { label: "Verified", val: "51%", bg: "#C9A646", text: "text-white" },
                  { label: "Production", val: "10%", bg: "zinc-50", text: "text-zinc-500" },
                  { label: "Output", val: "14%", bg: "zinc-50", text: "text-zinc-500" }
                ].map((stat, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2.5 px-3 py-2 bg-zinc-55 border border-zinc-100 rounded-xl select-none leading-none shadow-sm h-10">
                    <span
                      className={`px-2 py-1 text-[9.5px] font-sans font-black rounded-lg leading-none ${stat.text} ${
                        stat.bg === "#1A1A1A" 
                          ? "bg-zinc-950" 
                          : stat.bg === "#C9A646" 
                          ? "bg-[#C9A646]" 
                          : "bg-zinc-100 border border-zinc-200"
                      }`}
                    >
                      {stat.val}
                    </span>
                    <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </Card>
            </div>

            {/* Filter buttons matching exactly image 3 */}
            <Card className="flex flex-wrap items-center justify-between gap-4 p-5 select-none">
              <div className="flex flex-wrap items-center gap-3 select-none">
                <div className="w-40 select-none">
                  <Select>
                    <option>Department</option>
                    <option>Custom Orders</option>
                    <option>Corporate Bulk</option>
                  </Select>
                </div>
                <div className="w-40 select-none">
                  <Select>
                    <option>Lifecycle</option>
                    <option>Hired</option>
                    <option>Employed</option>
                  </Select>
                </div>
                <div className="w-40 select-none">
                  <Select>
                    <option>Status</option>
                    <option>All Statuses</option>
                    <option>Pending</option>
                    <option>Verified</option>
                    <option>Completed</option>
                  </Select>
                </div>
                <div className="relative w-72 select-none">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400 select-none z-10" />
                  <Input
                    type="text"
                    placeholder="Search order ID or gold piece..."
                    className="pl-10"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 select-none">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-10 text-[9.5px] rounded-xl px-4.5"
                >
                  Org Chat
                </Button>
                <Button
                  variant="gold"
                  size="sm"
                  className="h-10 text-[9.5px] rounded-xl px-4.5 shadow-md"
                >
                  Insights
                </Button>
              </div>
            </Card>

            {/* Table in format of 3rd Image */}
            <Card className="p-6 select-none">
              <div className="overflow-x-auto select-none border border-zinc-50 rounded-2xl">
                <table className="w-full text-left select-none text-xs font-sans border-collapse">
                  <thead>
                    <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                      <th className="px-4 py-4 first:rounded-l-xl w-8 select-none">
                        <input type="checkbox" className="rounded border-zinc-200 text-[#C9A646] focus:ring-[#C9A646]" />
                      </th>
                      <th className="px-4 py-4 select-none">Merchant Partner</th>
                      <th className="px-4 py-4 select-none">Jewellery Piece</th>
                      <th className="px-4 py-4 select-none">Department</th>
                      <th className="px-4 py-4 select-none">Site / City</th>
                      <th className="px-4 py-4 select-none">Total Value</th>
                      <th className="px-4 py-4 select-none">Verification Date</th>
                      <th className="px-4 py-4 select-none">Lifecycle</th>
                      <th className="px-4 py-4 last:rounded-r-xl select-none">Purity Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50 select-none">
                    {orders
                      .filter(o => o.order_id.toLowerCase().includes(orderSearch.toLowerCase()) || o.jewellery_type.toLowerCase().includes(orderSearch.toLowerCase()))
                      .map((order) => {
                        const cust = users.find(u => u.id === order.customer_id)
                        const isSelected = activeSelectionOrder?.id === order.id
                        return (
                          <tr
                            key={order.id}
                            onClick={() => setActiveSelectionOrder(order)}
                            className={`hover:bg-zinc-50/30 transition-colors cursor-pointer group select-none ${isSelected ? "bg-[#C9A646]/[0.025]" : ""}`}
                          >
                            <td className="px-4 py-4 w-8 select-none">
                              <input type="checkbox" checked={isSelected} readOnly className="rounded border-zinc-200 text-[#C9A646] focus:ring-[#C9A646]" />
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-sm text-zinc-900 select-none">
                              <div className="flex items-center gap-3 select-none">
                                <div className="w-8 h-8 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center font-bold text-[#C9A646] text-xs flex-shrink-0 select-none shadow-sm">
                                  {cust?.full_name ? cust.full_name.substring(0, 2).toUpperCase() : "MJ"}
                                </div>
                                <span className="font-sans select-none">{cust?.full_name || "Mahesh Jewellers"}</span>
                              </div>
                            </td>
                            <td className="px-4 py-4 font-sans font-black text-sm text-[#C9A646] tabular-nums select-none">
                              {order.jewellery_type}
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-zinc-400 uppercase text-[9.5px] tracking-wider select-none">
                              {order.description ? "Custom Design" : "Corporate Bulk"}
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 select-none">
                              {cust?.shop_name || "Mumbai, India"}
                            </td>
                            <td className="px-4 py-4 font-sans font-black text-sm text-zinc-900 select-none tabular-nums">
                              ₹{order.total_amount.toLocaleString()}
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 select-none tabular-nums">
                              {new Date(order.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 select-none">
                              {order.status === "Pending" ? "Hired" : "Employed"}
                            </td>
                            <td className="px-4 py-4 select-none">
                              <span
                                className={`inline-block px-2.5 py-1 text-[9px] font-sans font-black uppercase tracking-wider rounded-lg select-none leading-none ${
                                  order.status === "Pending" 
                                    ? "bg-[#FFF7ED] text-[#EA580C]" 
                                    : order.status === "In Production"
                                    ? "bg-yellow-50 text-yellow-750 border border-yellow-100"
                                    : "bg-[#ECFDF5] text-[#10B981]"
                                }`}
                              >
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        )
                      })}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={9} className="px-4 py-12 text-center text-[#6B7280] text-sm italic select-none">
                          No custom commissions found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Modal popup matching exact layout of 2nd image when an order is selected */}
            <Dialog
              isOpen={!!activeSelectionOrder}
              onClose={() => setActiveSelectionOrder(null)}
              title={activeSelectionOrder ? `Order Details: #${activeSelectionOrder.order_id}` : ""}
              size="5xl"
            >
              {activeSelectionOrder && (
                <div className="flex flex-col justify-between h-full select-none">
                  {/* Comprehensive detailed grid exactly matching the 2nd image */}
                  <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 select-none pb-4">
                    {/* Left detailed panel: Customer Info & Uploaded Images */}
                    <div className="lg:col-span-5 select-none space-y-5">
                      {/* Customer Info Card exactly like image */}
                      <div className="p-4 bg-zinc-50/50 border border-zinc-100 rounded-2xl select-none flex flex-col gap-3 relative shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex-shrink-0">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#C9A646]/10 text-[#C9A646] font-sans font-black text-base flex items-center justify-center rounded-xl select-none border border-[#C9A646]/10">
                            {users.find(u => u.id === activeSelectionOrder.customer_id)?.full_name ? users.find(u => u.id === activeSelectionOrder.customer_id)!.full_name.substring(0, 2).toUpperCase() : "MJ"}
                          </div>
                          <div className="select-none">
                            <h4 className="text-sm font-sans font-black text-zinc-900 select-none leading-none">
                              {users.find(u => u.id === activeSelectionOrder.customer_id)?.full_name || "Mahesh Jewellers"}
                            </h4>
                            <span className="text-[10px] font-sans text-zinc-400 font-bold uppercase select-none mt-1 inline-block leading-none">
                              {users.find(u => u.id === activeSelectionOrder.customer_id)?.customer_id || "MAHE1234"}
                            </span>
                          </div>
                        </div>

                        <div className="text-[11px] font-sans text-zinc-600 space-y-1.5 mt-1 border-t border-zinc-100/80 pt-3 select-none leading-normal">
                          <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Phone:</span> <b className="text-zinc-800 font-bold">{users.find(u => u.id === activeSelectionOrder.customer_id)?.phone || "+91 98765 43210"}</b></p>
                          <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Email:</span> <b className="text-zinc-800 font-bold">{users.find(u => u.id === activeSelectionOrder.customer_id)?.email || "maheshjewellers@gmail.com"}</b></p>
                          <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Address:</span> <b className="text-zinc-800 font-bold leading-tight text-right">{users.find(u => u.id === activeSelectionOrder.customer_id)?.shop_name || "Zaveri Bazar, Mumbai"}</b></p>
                        </div>

                        <button onClick={() => { setActiveSelectionCustomer(users.find(u => u.id === activeSelectionOrder.customer_id) || null); setActiveSelectionOrder(null); }} className="w-full py-2 bg-white hover:bg-zinc-50 text-[10px] font-sans font-black uppercase tracking-wider text-zinc-800 border border-zinc-100 rounded-xl transition-all select-none mt-1 flex items-center justify-center h-9 leading-none">
                          View Full Profile
                        </button>
                      </div>

                      {/* Image previews precisely matching image 2 */}
                      <div className="select-none">
                        <div className="flex justify-between items-center select-none mb-3">
                          <h5 className="text-[11px] font-sans font-black uppercase tracking-wider text-zinc-400 select-none leading-none">
                            Uploaded Images (4)
                          </h5>
                          <button className="text-[10px] font-sans font-bold text-[#C9A646] hover:underline uppercase select-none leading-none">
                            View All
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3 select-none">
                          {activeSelectionOrder.images && activeSelectionOrder.images.length > 0 ? (
                            activeSelectionOrder.images.slice(0, 4).map((img, i) => (
                              <div key={i} className="w-full h-24 border border-zinc-100 overflow-hidden bg-zinc-50 flex items-center justify-center select-none rounded-2xl">
                                <img src={img} alt="Upload" className="w-full h-full object-cover select-none" />
                              </div>
                            ))
                          ) : (
                            <>
                              <div className="w-full h-24 border border-zinc-100 overflow-hidden bg-zinc-50 flex items-center justify-center select-none rounded-2xl relative">
                                <img src="/gold_necklace_sidebar.png" alt="Upload" className="w-full h-full object-cover select-none opacity-80" />
                              </div>
                              <div className="w-full h-24 border border-zinc-200/80 bg-zinc-50 flex items-center justify-center select-none rounded-2xl text-zinc-400 text-[10px] uppercase font-black tracking-widest h-24">
                                CAD drawing 2
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right detailed panel: Order status flow, Product Details, Specifications */}
                    <div className="lg:col-span-7 select-none space-y-5">
                      {/* Status tracking flow */}
                      <div className="select-none leading-none">
                        <h5 className="text-[11px] font-sans font-black uppercase tracking-wider text-zinc-400 select-none mb-3">
                          Order Status Flow
                        </h5>
                        <div className="flex items-center justify-between bg-zinc-50/50 p-4 border border-zinc-100 rounded-2xl relative select-none">
                          {(["Pending", "Verified", "In Production", "Completed", "Delivered"] as const).map((stage, i) => {
                            const isActive = activeSelectionOrder.status === stage
                            return (
                              <div key={stage} className="flex flex-col items-center gap-1 select-none z-10 relative">
                                <div
                                  onClick={() => handleUpdateStatus(activeSelectionOrder, stage)}
                                  className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all cursor-pointer ${isActive
                                      ? "bg-[#C9A646] border-[#C9A646] text-white"
                                      : "bg-white border-zinc-200 text-zinc-400"
                                    }`}
                                >
                                  {isActive ? <CheckCircle className="w-3.5 h-3.5" /> : <span className="text-[10px] font-bold">{i + 1}</span>}
                                </div>
                                <span className={`text-[9.5px] font-sans font-black uppercase tracking-wider select-none mt-1 ${isActive ? "text-[#C9A646]" : "text-zinc-400"
                                  }`}>
                                  {stage}
                                </span>
                              </div>
                            )
                          })}
                          {/* Running timeline track line */}
                          <div className="absolute top-[30px] left-[10%] right-[10%] h-0.5 bg-zinc-200 z-0 select-none" />
                        </div>
                      </div>

                      {/* Product Specifications */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 select-none bg-white border border-zinc-100 p-4 rounded-2xl relative shadow-[0_2px_8px_rgba(0,0,0,0.01)] leading-none">
                        <div className="select-none space-y-3.5">
                          <h5 className="text-[11px] font-sans font-black uppercase tracking-wider text-zinc-400 select-none leading-none">
                            Product Details
                          </h5>
                          <div className="text-[11px] font-sans space-y-2.5 select-none leading-none">
                            <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Jewellery Type</span> <b className="text-zinc-950 font-bold">{activeSelectionOrder.jewellery_type}</b></p>
                            <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Weight</span> <b className="text-zinc-950 font-bold">{activeSelectionOrder.weight} gm</b></p>
                            <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Melting</span> <b className="text-zinc-950 font-bold">{activeSelectionOrder.melting}%</b></p>
                            <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Stone / Enamel</span> <b className="text-zinc-950 font-bold">Cubic Zirconia</b></p>
                            <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Description</span> <b className="text-zinc-950 font-bold text-right max-w-[140px] leading-relaxed">{activeSelectionOrder.description || "Bridal Luxury Set"}</b></p>
                          </div>
                        </div>

                        {/* Estimated value block precisely matching image */}
                        <div className="select-none bg-[#C9A646]/[0.02] border border-[#C9A646]/10 p-4 rounded-xl flex flex-col justify-between flex-1">
                          <div className="select-none leading-none">
                            <span className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none block mb-1">
                              Estimated Value
                            </span>
                            <h3 className="text-xl font-sans font-black text-zinc-900 select-none tracking-tight leading-none">
                              ₹{activeSelectionOrder.total_amount.toLocaleString()}
                            </h3>
                          </div>

                          <div className="border-t border-zinc-100 pt-3 space-y-2 select-none mt-2 leading-none">
                            <div className="flex justify-between text-[11px] select-none">
                              <span className="text-zinc-400 font-bold">Advance Paid:</span>
                              <span className="font-bold text-zinc-950 select-none">₹{activeSelectionOrder.advance.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-[11px] select-none">
                              <span className="text-zinc-400 font-bold">Balance:</span>
                              <span className="font-black text-[#C9A646] select-none">₹{activeSelectionOrder.balance.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Modern high-end action buttons footer matching image 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-t border-[#F4F4F6] pt-4 select-none flex-shrink-0">
                    <Button variant="outline" className="h-11 text-[10.5px]" onClick={() => alert("Bespoke revision guidelines dispatched.")}>
                      Request Changes
                    </Button>
                    <Button variant="destructive" className="h-11 text-[10.5px]" onClick={() => { deleteOrder(activeSelectionOrder.id); setActiveSelectionOrder(null); }}>
                      Reject Order
                    </Button>
                    <Button variant="gold" className="h-11 text-[10.5px]" onClick={() => { handleUpdateStatus(activeSelectionOrder, "Verified"); setActiveSelectionOrder(null); }}>
                      <CheckCircle className="w-3.5 h-3.5 mr-1.5 select-none" /> Approve & Verify Order
                    </Button>
                  </div>
                </div>
              )}
            </Dialog>
          </motion.div>
        )}
        {activeTab === "customers" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-7xl mx-auto select-none">
            {/* Page Header matching exact 3rd image style */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 select-none">
              <div>
                <nav className="flex items-center gap-2 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-2 leading-none">
                  <span>Home</span>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-[#C9A646]">Customers Directory</span>
                </nav>
                <h1 className="text-3xl font-sans font-black tracking-tight text-zinc-950 select-none">
                  Customers Directory
                </h1>
                <p className="text-[12px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">
                  Manage client accounts, active custom design orders, and transaction history.
                </p>
              </div>
              <Button
                variant="gold"
                size="md"
                className="shadow-md rounded-xl"
                onClick={() => alert("Add partner form launched.")}
              >
                <PlusCircle className="w-4 h-4 mr-1.5" /> Add New Customer
              </Button>
            </div>

            {/* Quick Filters row matching Image 3 */}
            <Card className="flex flex-wrap items-center justify-between gap-4 p-5 select-none">
              <div className="flex flex-wrap items-center gap-3 select-none">
                <div className="w-40 select-none">
                  <Select>
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </Select>
                </div>
                <div className="w-40 select-none">
                  <Select>
                    <option>All Cities</option>
                    <option>Mumbai</option>
                    <option>Surat</option>
                  </Select>
                </div>
                <div className="relative w-72 select-none">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400 select-none z-10" />
                  <Input
                    type="text"
                    placeholder="Search by name, phone or shop..."
                    className="pl-10"
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 select-none">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-10 text-[9.5px] rounded-xl px-4.5"
                >
                  Directory
                </Button>
                <Button
                  variant="gold"
                  size="sm"
                  className="h-10 text-[9.5px] rounded-xl px-4.5 shadow-md"
                >
                  Insights
                </Button>
              </div>
            </Card>

            {/* Complete customer table matching exact 3rd image style */}
            <Card className="p-6 select-none">
              <div className="overflow-x-auto select-none border border-zinc-50 rounded-2xl">
                <table className="w-full text-left select-none text-xs font-sans border-collapse">
                  <thead>
                    <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                      <th className="px-4 py-4 first:rounded-l-xl w-8 select-none">
                        <input type="checkbox" className="rounded border-zinc-200 text-[#C9A646] focus:ring-[#C9A646]" />
                      </th>
                      <th className="px-4 py-4 select-none">Customer ID</th>
                      <th className="px-4 py-4 select-none">Merchant Name</th>
                      <th className="px-4 py-4 select-none">Shop Name</th>
                      <th className="px-4 py-4 select-none">Phone Contact</th>
                      <th className="px-4 py-4 select-none">Total Orders</th>
                      <th className="px-4 py-4 select-none">Total Purchase</th>
                      <th className="px-4 py-4 last:rounded-r-xl select-none">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50 select-none">
                    {users
                      .filter((u) => u.role === "customer" && (u.full_name.toLowerCase().includes(customerSearch.toLowerCase()) || u.shop_name?.toLowerCase().includes(customerSearch.toLowerCase())))
                      .map((customer) => {
                        const custOrders = orders.filter((o) => o.customer_id === customer.id)
                        const totalSpent = custOrders.reduce((sum, o) => sum + o.total_amount, 0)
                        const isSelected = activeSelectionCustomer?.id === customer.id
                        return (
                          <tr
                            key={customer.id}
                            onClick={() => setActiveSelectionCustomer(customer)}
                            className={`hover:bg-zinc-50/30 transition-colors cursor-pointer group select-none ${isSelected ? "bg-[#C9A646]/[0.025]" : ""}`}
                          >
                            <td className="px-4 py-4 w-8 select-none">
                              <input type="checkbox" checked={isSelected} readOnly className="rounded border-zinc-200 text-[#C9A646] focus:ring-[#C9A646]" />
                            </td>
                            <td className="px-4 py-4 font-bold text-xs text-zinc-500 select-none">
                              {customer.customer_id || "MAHE1234"}
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-sm text-zinc-900 select-none">
                              <div className="flex items-center gap-3 select-none">
                                <div className="w-8 h-8 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center font-bold text-[#C9A646] text-xs flex-shrink-0 select-none shadow-sm">
                                  {customer.full_name.substring(0, 2).toUpperCase()}
                                </div>
                                <span className="font-sans select-none">{customer.full_name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 select-none">
                              {customer.shop_name || "Aurelius Premium Merchant"}
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-550 select-none">
                              {customer.phone || "+91 98765 43210"}
                            </td>
                            <td className="px-4 py-4 font-sans font-black text-sm text-zinc-955 tabular-nums select-none">
                              {custOrders.length || 0}
                            </td>
                            <td className="px-4 py-4 font-sans font-black text-sm text-zinc-900 tabular-nums select-none">
                              ₹{(totalSpent || 2450000).toLocaleString()}
                            </td>
                            <td className="px-4 py-4 select-none">
                              <span className="inline-block px-2.5 py-1 text-[9px] font-sans font-black uppercase tracking-wider bg-[#ECFDF5] text-[#10B981] rounded-lg select-none leading-none">
                                Active
                              </span>
                            </td>
                          </tr>
                        )
                      })}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Right Side Card/Drawer pop up Modal overlay when customer is selected */}
            <Dialog
              isOpen={!!activeSelectionCustomer}
              onClose={() => setActiveSelectionCustomer(null)}
              title={activeSelectionCustomer ? `Customer Profile: ${activeSelectionCustomer.full_name}` : ""}
              size="5xl"
            >
              {activeSelectionCustomer && (
                <div className="flex flex-col justify-between h-full select-none">
                  {/* Complete multi-section panels detailing history & performance parameters */}
                  <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 select-none pb-4">
                    {/* Detailed profile params */}
                    <div className="lg:col-span-4 select-none space-y-4">
                      <div className="p-4 bg-zinc-50/50 border border-zinc-100 rounded-2xl select-none flex flex-col gap-3 relative shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
                        <h5 className="text-[11px] font-sans font-black uppercase tracking-wider text-zinc-400 select-none border-b border-zinc-100 pb-2">
                          Profile Information
                        </h5>
                        <div className="text-[11px] font-sans text-zinc-600 space-y-2 mt-1 select-none leading-normal">
                          <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Shop Name:</span> <b className="text-zinc-800 font-bold">{activeSelectionCustomer.shop_name || "Aurelius Premium Merchant"}</b></p>
                          <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Phone:</span> <b className="text-zinc-800 font-bold">{activeSelectionCustomer.phone || "+91 98765 43210"}</b></p>
                          <p className="select-none flex justify-between"><span className="text-zinc-400 font-bold">Email:</span> <b className="text-zinc-800 font-bold">{activeSelectionCustomer.email || "maheshjewellers@gmail.com"}</b></p>
                        </div>
                      </div>

                      {/* Financial parameters */}
                      <div className="grid grid-cols-2 gap-3 select-none">
                        <div className="p-3.5 bg-zinc-50/50 border border-zinc-100 rounded-xl select-none flex flex-col justify-between h-20">
                          <span className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none block mb-0.5 leading-none">
                            Total Orders
                          </span>
                          <h4 className="text-lg font-sans font-black text-zinc-955 select-none leading-none">
                            {orders.filter(o => o.customer_id === activeSelectionCustomer.id).length || 2}
                          </h4>
                        </div>
                        <div className="p-3.5 bg-zinc-50/50 border border-zinc-100 rounded-xl select-none flex flex-col justify-between h-20">
                          <span className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none block mb-0.5 leading-none">
                            Purchase Volume
                          </span>
                          <h4 className="text-lg font-sans font-black text-zinc-955 select-none leading-none">
                            ₹{(orders.filter(o => o.customer_id === activeSelectionCustomer.id).reduce((sum, o) => sum + o.total_amount, 0) || 550000).toLocaleString()}
                          </h4>
                        </div>
                      </div>

                      {/* Performance alerts */}
                      <div className="p-4 bg-zinc-50 border border-zinc-100 rounded-2xl select-none text-zinc-600 font-sans text-xs italic leading-relaxed mt-1 flex items-start gap-2 shadow-[0_2px_6px_rgba(0,0,0,0.01)] relative">
                        <FileText className="w-4 h-4 text-[#C9A646] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="not-italic font-black text-zinc-950 text-[10px] uppercase tracking-wider mb-1">Internal Notes</p>
                          "Regular partner with excellent transaction volume. Prefers premium bespoke floral sets."
                        </div>
                      </div>
                    </div>

                    {/* Right side panel: Current ongoing & recent complete orders */}
                    <div className="lg:col-span-8 select-none space-y-5">
                      <div className="select-none">
                        <h5 className="text-[11px] font-sans font-black uppercase tracking-wider text-zinc-400 select-none mb-3 border-b border-zinc-100 pb-2">
                          Active Continuous Production (Commission orders)
                        </h5>
                        <div className="space-y-3 select-none">
                          {orders.filter(o => o.customer_id === activeSelectionCustomer.id && o.status !== "Completed" && o.status !== "Delivered").map((order) => (
                            <div key={order.id} className="p-3.5 bg-zinc-50/50 border border-zinc-100 rounded-xl select-none flex items-center justify-between text-xs">
                              <div className="select-none">
                                <p className="font-sans font-black text-zinc-950 select-none flex items-center gap-2">
                                  #{order.order_id}
                                  <span className="px-1.5 py-0.5 bg-amber-50 text-amber-600 border border-amber-100 text-[9px] font-sans font-black uppercase rounded select-none">
                                    {order.status}
                                  </span>
                                </p>
                                <span className="text-[10px] text-zinc-400 font-bold select-none uppercase tracking-wider block mt-0.5">
                                  {order.jewellery_type} • {order.weight} gm • {order.melting}% Gold
                                </span>
                              </div>
                              <div className="text-right select-none">
                                <p className="font-sans font-black text-zinc-900 select-none">₹{order.total_amount.toLocaleString()}</p>
                                <span className="text-[9.5px] text-[#C9A646] font-black uppercase select-none tracking-wider block mt-0.5">
                                  Bal: ₹{order.balance.toLocaleString()}
                                </span>
                              </div>
                            </div>
                          ))}
                          {orders.filter(o => o.customer_id === activeSelectionCustomer.id && o.status !== "Completed" && o.status !== "Delivered").length === 0 && (
                            <div className="text-zinc-400 text-xs font-sans text-center py-4 bg-zinc-50/40 border border-zinc-100/60 rounded-xl select-none">
                              No active commission production.
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Order History */}
                      <div className="select-none">
                        <h5 className="text-[11px] font-sans font-black uppercase tracking-wider text-zinc-400 select-none mb-3 border-b border-zinc-100 pb-2">
                          Order Activity History
                        </h5>
                        <div className="space-y-3 select-none overflow-y-auto">
                          {orders.filter(o => o.customer_id === activeSelectionCustomer.id).map((order) => (
                            <div key={order.id} className="p-3.5 bg-zinc-50/50 border border-zinc-100 rounded-xl select-none flex items-center justify-between text-xs">
                              <div className="select-none">
                                <p className="font-sans font-black text-zinc-950 select-none">
                                  #{order.order_id}
                                </p>
                                <span className="text-[10px] text-zinc-400 font-bold select-none uppercase tracking-wider block mt-0.5">
                                  {new Date(order.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                                </span>
                              </div>
                              <div className="text-right select-none">
                                <p className="font-sans font-black text-zinc-900 select-none">₹{order.total_amount.toLocaleString()}</p>
                                <span className="text-[9.5px] text-zinc-400 font-black uppercase select-none tracking-wider block mt-0.5">
                                  {order.status}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer exactly matching the premium style */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 border-t border-[#F4F4F6] pt-4 select-none flex-shrink-0">
                    <Button variant="outline" className="h-11 text-[10.5px]" onClick={() => alert("Merchant details editing unlocked.")}>
                      Edit Profile Params
                    </Button>
                    <Button variant="gold" className="h-11 text-[10.5px]" onClick={() => setActiveSelectionCustomer(null)}>
                      Close Sheet
                    </Button>
                  </div>
                </div>
              )}
            </Dialog>
          </motion.div>
        )}

        {activeTab === "payments" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-7xl mx-auto select-none">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 select-none">
              <div>
                <nav className="flex items-center gap-2 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-2 leading-none">
                  <span>Home</span>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-[#C9A646]">Payments Ledger</span>
                </nav>
                <h1 className="text-3xl font-sans font-black tracking-tight text-zinc-955 select-none">
                  Payments Ledger
                </h1>
                <p className="text-[12px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">
                  Track collections efficiency, customer balances, and pending invoices.
                </p>
              </div>
            </div>

            {/* Top row metrics exact matching */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
              {[
                { label: "Total Payments", value: "₹24,85,450", icon: Wallet, change: "+18.3%" },
                { label: "Amount Received", value: "₹18,75,230", icon: CheckCircle, change: "+16.7%" },
                { label: "Pending Payment", value: "₹6,10,220", icon: Hourglass, change: "+8.5%" },
                { label: "Overdue Amount", value: "₹1,25,600", icon: AlertTriangle, change: "+5.2%" },
              ].map((stat, i) => {
                const Icon = stat.icon
                return (
                  <Card key={i} className="p-5 flex flex-col justify-between group hover:border-[#C9A646]/40 hover:shadow-premium transition-all duration-300 select-none">
                    <div className="flex justify-between items-center mb-4 select-none">
                      <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none">{stat.label}</span>
                      <div className="w-9 h-9 bg-gold-50 border border-[#C9A646]/10 text-[#C9A646] rounded-xl flex items-center justify-center shadow-sm select-none">
                        <Icon className="w-5 h-5 select-none" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-sans font-black text-zinc-950 tabular-nums tracking-tight leading-none mb-3 select-none">{stat.value}</h2>
                    <div className="flex items-center gap-1 select-none text-[9.5px] font-sans font-black uppercase text-[#10B981] tracking-wider leading-none">
                      <TrendingUp className="w-3.5 h-3.5 select-none" />
                      <span>{stat.change}</span>
                      <span className="text-zinc-400 font-bold lowercase ml-1 leading-none">last month</span>
                    </div>
                  </Card>
                )
              })}
            </div>

            {/* Main Content Area: Left table, Right summary sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 select-none">
              {/* Left Column: Payments List */}
              <Card className="lg:col-span-8 flex flex-col select-none p-6 h-[720px]">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 select-none">
                  <div className="flex items-center gap-3 select-none leading-none">
                    <h3 className="text-base font-sans font-black text-zinc-955 uppercase tracking-wider select-none leading-none">All Payments</h3>
                    <span className="bg-[#C9A646]/10 text-[#C9A646] border border-[#C9A646]/10 text-[9.5px] font-sans font-black px-2.5 py-1 rounded-lg select-none leading-none">
                      {orders.length} Records
                    </span>
                  </div>
                  <div className="flex gap-2.5 select-none">
                    <div className="relative w-64 select-none">
                      <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400 select-none z-10" />
                      <Input
                        type="text"
                        placeholder="Search order, customer..."
                        className="pl-10"
                      />
                    </div>
                    <div className="w-36 select-none">
                      <Select>
                        <option>All Status</option>
                        <option>Paid</option>
                        <option>Partial</option>
                        <option>Pending</option>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Table of all payments precisely like image */}
                <div className="flex-1 overflow-y-auto border border-zinc-50 rounded-2xl select-none">
                  <table className="w-full text-left select-none text-xs font-sans border-collapse">
                    <thead>
                      <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                        <th className="px-4 py-4 first:rounded-l-xl select-none">Order ID</th>
                        <th className="px-4 py-4 select-none">Customer</th>
                        <th className="px-4 py-4 select-none">Order Date</th>
                        <th className="px-4 py-4 select-none">Total Amount</th>
                        <th className="px-4 py-4 select-none">Advance Paid</th>
                        <th className="px-4 py-4 select-none">Balance</th>
                        <th className="px-4 py-4 select-none">Status</th>
                        <th className="px-4 py-4 last:rounded-r-xl select-none text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50 select-none">
                      {orders.map((order) => {
                        const cust = users.find((u) => u.id === order.customer_id)
                        return (
                          <tr key={order.id} className="hover:bg-zinc-50/30 transition-colors group select-none">
                            <td className="px-4 py-4 font-sans font-black text-xs text-zinc-500 select-none tabular-nums">
                              #{order.order_id}
                            </td>
                            <td className="px-4 py-4 select-none">
                              <div className="flex items-center gap-3 select-none">
                                <div className="w-8 h-8 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center font-bold text-[#C9A646] text-xs flex-shrink-0 select-none shadow-sm">
                                  {(cust?.full_name || "MJ").substring(0, 2).toUpperCase()}
                                </div>
                                <div className="select-none leading-none">
                                  <p className="text-sm font-sans font-bold text-zinc-900 select-none leading-none">
                                    {cust?.full_name || "Mahesh Jewellers"}
                                  </p>
                                  <span className="text-[10px] font-sans font-bold text-zinc-400 uppercase select-none mt-1 inline-block leading-none">
                                    {cust?.customer_id || "MAHE1234"}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 select-none tabular-nums">24 May, 2025</td>
                            <td className="px-4 py-4 font-sans font-black text-sm text-zinc-900 select-none tabular-nums">₹{order.total_amount.toLocaleString()}</td>
                            <td className="px-4 py-4 font-sans font-bold text-sm text-zinc-500 select-none tabular-nums">₹{order.advance.toLocaleString()}</td>
                            <td className="px-4 py-4 font-sans font-black text-sm text-[#C9A646] select-none tabular-nums">₹{order.balance.toLocaleString()}</td>
                            <td className="px-4 py-4 select-none">
                              <span className={`inline-block px-2.5 py-1 text-[9px] font-sans font-black uppercase tracking-wider rounded-lg select-none leading-none ${
                                order.payment_status === "Paid" ? "bg-[#ECFDF5] text-[#10B981]" : "bg-[#FFF7ED] text-[#EA580C]"
                              }`}>
                                {order.payment_status}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-center select-none">
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-8 w-8 p-0 rounded-xl"
                                onClick={() => setSelectedInvoiceOrder(order)}
                              >
                                <FileText className="w-3.5 h-3.5 select-none" />
                              </Button>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Pagination footer */}
                <div className="flex justify-between items-center pt-4 border-t border-zinc-150 text-[10px] font-sans font-bold text-zinc-400 select-none mt-4">
                  <span>Showing 1 to {orders.length} of 56 payments</span>
                  <div className="flex items-center gap-1 select-none">
                    <button className="p-1 px-2 border border-zinc-100 bg-zinc-50 rounded-lg hover:bg-zinc-100 text-zinc-600 select-none">&lt;</button>
                    <button className="p-1 px-2 border border-[#C9A646]/20 bg-[#C9A646]/10 text-[#C9A646] rounded-lg select-none">1</button>
                    <button className="p-1 px-2 border border-zinc-100 bg-zinc-50 rounded-lg hover:bg-zinc-100 text-zinc-600 select-none">&gt;</button>
                  </div>
                </div>
              </Card>

              {/* Right Column: Payment summary exactly as in images */}
              <div className="lg:col-span-4 flex flex-col gap-6 select-none">
                {/* Collection efficiency exact design matching */}
                <Card className="p-5 select-none">
                  <div className="flex justify-between items-center mb-3 select-none leading-none">
                    <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none">Collection Efficiency</span>
                    <span className="px-2 py-0.5 bg-[#C9A646]/10 text-[#C9A646] border border-[#C9A646]/10 text-[9.5px] font-sans font-black rounded-lg uppercase select-none">
                      This Month
                    </span>
                  </div>
                  <h3 className="text-3xl font-sans font-black text-zinc-955 select-none tracking-tight leading-none mb-4">
                    75.52%
                  </h3>
                  {/* Tiny line chart matching */}
                  <div className="flex gap-1 items-end h-10 select-none">
                    {[30, 45, 35, 60, 50, 70, 75, 55, 65, 80].map((h, i) => (
                      <span key={i} className="flex-1 bg-[#C9A646]/15 hover:bg-[#C9A646] transition-all rounded-full h-full select-none" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </Card>

                {/* Payment Status Overview */}
                <Card className="p-5 select-none">
                  <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-4 leading-none">
                    Payment Status Overview
                  </h5>
                  <div className="flex items-center gap-6 bg-zinc-50/50 p-4 border border-zinc-100 rounded-2xl select-none">
                    <div className="w-16 h-16 rounded-full border-[5px] border-[#C9A646] flex flex-col items-center justify-center select-none flex-shrink-0 bg-white">
                      <span className="text-[7.5px] font-sans font-black text-zinc-400 uppercase leading-none select-none">Total</span>
                      <b className="text-base font-sans font-black text-zinc-955 leading-tight select-none mt-0.5">56</b>
                    </div>
                    <div className="flex-1 grid grid-cols-1 gap-1.5 select-none text-[10.5px]">
                      {[
                        { label: "Paid", count: 22, pct: "39.29%", color: "#10B981" },
                        { label: "Partial", count: 18, pct: "32.14%", color: "#3B82F6" },
                        { label: "Pending", count: 12, pct: "21.43%", color: "#F59E0B" },
                        { label: "Overdue", count: 4, pct: "7.14%", color: "#EF4444" },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center font-sans font-bold select-none leading-none">
                          <div className="flex items-center gap-1.5 select-none">
                            <div className="w-2 h-2 rounded-full select-none" style={{ backgroundColor: item.color }} />
                            <span className="text-zinc-400 select-none font-medium">{item.label}</span>
                          </div>
                          <span className="text-zinc-800 select-none tabular-nums font-bold">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Quick Actions precisely matching */}
                <Card className="p-5 select-none">
                  <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-4 leading-none">
                    Quick Actions
                  </h5>
                  <div className="grid grid-cols-3 gap-2.5 select-none">
                    {[
                      { label: "Invoice", icon: FileText, sub: "Generate" },
                      { label: "Payment", icon: Wallet, sub: "Record" },
                      { label: "Report", icon: FileText, sub: "Download" },
                    ].map((action, i) => (
                      <button key={i} className="p-3 bg-zinc-50 border border-zinc-100 rounded-2xl flex flex-col items-center gap-2 hover:border-[#C9A646]/35 transition-all group select-none">
                        <div className="w-9 h-9 bg-gold-50 border border-[#C9A646]/10 text-[#C9A646] rounded-xl flex items-center justify-center group-hover:scale-105 transition-all select-none">
                          <action.icon className="w-4.5 h-4.5 select-none" />
                        </div>
                        <div className="text-center select-none leading-none">
                          <h4 className="text-[10px] font-sans font-black text-zinc-850 leading-none select-none">{action.label}</h4>
                          <p className="text-[7.5px] font-sans font-black text-zinc-400 uppercase tracking-wider mt-1 select-none leading-none">{action.sub}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </Card>

                {/* Recent Invoices matching perfectly */}
                <Card className="p-5 select-none flex-1 flex flex-col">
                  <div className="flex justify-between items-center mb-4 select-none leading-none">
                    <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none leading-none">
                      Recent Invoices
                    </h5>
                    <button className="text-[9.5px] font-sans font-black text-[#C9A646] hover:underline uppercase tracking-wider select-none leading-none">
                      View All
                    </button>
                  </div>

                  <div className="space-y-2.5 flex-1 select-none mb-4">
                    {orders.slice(0, 3).map((order) => (
                      <div key={order.id} className="p-3 bg-zinc-50 border border-zinc-100 rounded-2xl flex items-center justify-between group hover:border-[#C9A646]/35 transition-colors select-none">
                        <div className="select-none leading-none">
                          <p className="text-xs font-sans font-bold text-zinc-850 leading-none select-none">INV-{order.order_id}</p>
                          <span className="text-[9px] font-sans font-bold text-zinc-400 uppercase tracking-wider mt-1.5 inline-block leading-none">ID: #{order.order_id}</span>
                        </div>
                        <div className="text-right select-none leading-none">
                          <p className="text-sm font-sans font-black text-zinc-955 select-none tabular-nums">₹{order.total_amount.toLocaleString()}</p>
                          <span className="text-[9px] font-sans font-bold text-zinc-400 uppercase tracking-wider mt-1.5 inline-block select-none leading-none">24 May</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="gold"
                    className="w-full text-[10.5px] shadow-sm"
                    onClick={() => setSelectedInvoiceOrder(orders[0] || null)}
                  >
                    View All Invoices
                  </Button>
                </Card>
              </div>
            </div>

            {/* Modal */}
            <Dialog
              isOpen={!!selectedInvoiceOrder}
              onClose={() => setSelectedInvoiceOrder(null)}
              title="Aurelius Invoice"
              size="sm"
            >
              {selectedInvoiceOrder && (
                <div className="space-y-6 select-none font-sans">
                  <div className="border-t border-b border-zinc-100 py-4 text-xs font-sans text-zinc-650 space-y-2.5 select-none leading-relaxed">
                    <div className="flex justify-between select-none"><span className="text-zinc-400 select-none font-bold">Invoice No:</span> <b className="select-none text-zinc-900 font-sans font-black">#INV-{selectedInvoiceOrder.order_id}</b></div>
                    <div className="flex justify-between select-none"><span className="text-zinc-400 select-none font-bold">Description:</span> <b className="select-none text-zinc-900 font-sans font-bold">{selectedInvoiceOrder.jewellery_type}</b></div>
                    <div className="flex justify-between select-none"><span className="text-zinc-400 select-none font-bold">Weight:</span> <b className="select-none text-zinc-900 font-sans font-bold">{selectedInvoiceOrder.weight} g</b></div>
                    <div className="flex justify-between select-none"><span className="text-zinc-400 select-none font-bold">Purity:</span> <b className="select-none text-zinc-900 font-sans font-bold">{selectedInvoiceOrder.melting}% Gold</b></div>
                  </div>

                  <div className="space-y-2.5 font-sans">
                    <div className="flex justify-between text-xs select-none">
                      <span className="text-zinc-400 font-bold">Invoice Value:</span>
                      <span className="font-sans font-black text-zinc-900 select-none">₹{selectedInvoiceOrder.total_amount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs select-none">
                      <span className="text-zinc-400 font-bold">Payment Received:</span>
                      <span className="font-sans font-black text-zinc-900 select-none">₹{selectedInvoiceOrder.advance.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm border-t border-dashed border-zinc-200 pt-3 select-none">
                      <span className="select-none text-zinc-800 font-sans font-bold">Invoiced Balance:</span>
                      <span className="font-black font-sans text-[#C9A646] select-none">₹{selectedInvoiceOrder.balance.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={() => window.print()} variant="gold" className="w-full text-[10px] select-none">
                      <FileText className="w-3.5 h-3.5 mr-1.5 select-none" /> Generate & Print
                    </Button>
                  </div>
                </div>
              )}
            </Dialog>
          </motion.div>
        )}

        {activeTab === "inventory" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-7xl mx-auto select-none">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 select-none">
              <div>
                <nav className="flex items-center gap-2 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-2 leading-none">
                  <span>Home</span>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-[#C9A646]">Inventory Store</span>
                </nav>
                <h1 className="text-3xl font-sans font-black tracking-tight text-zinc-955 select-none">
                  Inventory Store
                </h1>
                <p className="text-[12px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">
                  Track in-store bullion gold weights, catalog items, and stock thresholds.
                </p>
              </div>
              <Button
                variant="gold"
                size="md"
                className="shadow-md rounded-xl"
                onClick={() => alert("Add inventory form launched.")}
              >
                <PlusCircle className="w-4 h-4 mr-1.5" /> Add New Stock
              </Button>
            </div>

            {/* Top row metrics exactly as image */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 select-none">
              <Card className="p-4 flex flex-col justify-between h-24 hover:border-[#C9A646]/35 transition-all">
                <div className="flex justify-between items-center select-none leading-none">
                  <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none">Total Items</span>
                  <div className="w-8 h-8 flex items-center justify-center bg-[#C9A646]/10 text-[#C9A646] rounded-xl flex-shrink-0">
                    <ShoppingBag className="w-4 h-4 select-none" />
                  </div>
                </div>
                <h2 className="text-xl font-sans font-black text-zinc-955 select-none leading-none">125</h2>
                <span className="text-[8.5px] font-sans font-bold text-zinc-400 select-none leading-none">All catalog items</span>
              </Card>

              <Card className="p-4 flex flex-col justify-between h-24 hover:border-[#C9A646]/35 transition-all">
                <div className="flex justify-between items-center select-none leading-none">
                  <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none">Total Weight</span>
                  <div className="w-8 h-8 flex items-center justify-center bg-[#C9A646]/10 text-[#C9A646] rounded-xl flex-shrink-0">
                    <Wallet className="w-4 h-4 select-none" />
                  </div>
                </div>
                <h2 className="text-xl font-sans font-black text-zinc-955 select-none leading-none">12.458 kg</h2>
                <span className="text-[8.5px] font-sans font-bold text-zinc-400 select-none leading-none">Bullion in stock</span>
              </Card>

              <Card className="p-4 flex flex-col justify-between h-24 hover:border-[#C9A646]/35 transition-all">
                <div className="flex justify-between items-center select-none leading-none">
                  <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none">Total Value</span>
                  <div className="w-8 h-8 flex items-center justify-center bg-[#C9A646]/10 text-[#C9A646] rounded-xl flex-shrink-0">
                    <CheckCircle className="w-4 h-4 select-none" />
                  </div>
                </div>
                <h2 className="text-xl font-sans font-black text-zinc-955 select-none leading-none">₹8.45 Cr</h2>
                <span className="text-[8.5px] font-sans font-bold text-zinc-400 select-none leading-none">Market value evaluation</span>
              </Card>

              <Card className="p-4 flex flex-col justify-between h-24 hover:border-orange-300 transition-all bg-orange-50/5 border-orange-100">
                <div className="flex justify-between items-center select-none leading-none">
                  <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none">Low Stock</span>
                  <div className="w-8 h-8 flex items-center justify-center bg-orange-50 text-orange-600 rounded-xl flex-shrink-0">
                    <Hourglass className="w-4 h-4 select-none" />
                  </div>
                </div>
                <h2 className="text-xl font-sans font-black text-orange-650 select-none leading-none">8</h2>
                <span className="text-[8.5px] font-sans font-black text-orange-600 uppercase tracking-wider select-none leading-none">Attention needed</span>
              </Card>

              <Card className="p-4 flex flex-col justify-between h-24 hover:border-red-300 transition-all bg-red-50/5 border-red-100">
                <div className="flex justify-between items-center select-none leading-none">
                  <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none">Out of Stock</span>
                  <div className="w-8 h-8 flex items-center justify-center bg-red-50 text-red-600 rounded-xl flex-shrink-0">
                    <AlertTriangle className="w-4 h-4 select-none" />
                  </div>
                </div>
                <h2 className="text-xl font-sans font-black text-red-650 select-none leading-none">2</h2>
                <span className="text-[8.5px] font-sans font-black text-red-600 uppercase tracking-wider select-none leading-none">Unavailable now</span>
              </Card>
            </div>

            {/* Content Row: Two columns */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 select-none">
              {/* Left Column: Inventory List */}
              <Card className="lg:col-span-8 flex flex-col select-none p-6 h-[720px]">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 select-none">
                  <div className="flex items-center gap-3 select-none leading-none">
                    <h3 className="text-base font-sans font-black text-zinc-955 uppercase tracking-wider select-none leading-none">Items Gallery</h3>
                    <span className="bg-[#C9A646]/10 text-[#C9A646] border border-[#C9A646]/10 text-[9.5px] font-sans font-black px-2.5 py-1 rounded-lg select-none leading-none">
                      125 Items
                    </span>
                  </div>
                  <div className="flex gap-2.5 select-none">
                    <div className="relative w-64 select-none">
                      <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400 select-none z-10" />
                      <Input
                        type="text"
                        placeholder="Search item, category..."
                        className="pl-10"
                      />
                    </div>
                    <Button variant="outline" size="sm" className="h-10 text-[9.5px] px-4.5 rounded-xl">
                      Filter
                    </Button>
                  </div>
                </div>

                {/* Complete exact inventory items table precisely matching image */}
                <div className="flex-1 overflow-y-auto border border-zinc-50 rounded-2xl select-none">
                  <table className="w-full text-left select-none text-xs font-sans border-collapse">
                    <thead>
                      <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                        <th className="px-4 py-4 first:rounded-l-xl select-none">Item Name</th>
                        <th className="px-4 py-4 select-none">Category</th>
                        <th className="px-4 py-4 select-none">Purity</th>
                        <th className="px-4 py-4 select-none">Weight</th>
                        <th className="px-4 py-4 text-center select-none">Qty</th>
                        <th className="px-4 py-4 select-none">Rate / gm</th>
                        <th className="px-4 py-4 select-none">Total Value</th>
                        <th className="px-4 py-4 select-none">Status</th>
                        <th className="px-4 py-4 last:rounded-r-xl select-none text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50 select-none">
                      {[
                        { id: 1, name: "Gold Bar 24K", idCode: "GB-24K-001", cat: "Gold Bar", purity: "99.99%", weight: "1.000 kg", qty: 5, rate: 6789, total: "33,94,500", status: "In Stock" },
                        { id: 2, name: "Gold Granules 22K", idCode: "GG-22K-002", cat: "Gold Granules", purity: "91.60%", weight: "2.250 kg", qty: 3, rate: 6210, total: "41,89,250", status: "In Stock" },
                        { id: 3, name: "Gold Chain 22K", idCode: "GC-22K-015", cat: "Chains", purity: "91.60%", weight: "120.450 gm", qty: 18, rate: 6250, total: "7,52,812", status: "In Stock" },
                        { id: 4, name: "Gold Bangles 22K", idCode: "GBG-22K-021", cat: "Bangles", purity: "91.60%", weight: "85.300 gm", qty: 12, rate: 6250, total: "5,33,125", status: "Low Stock" },
                        { id: 5, name: "Gold Ring 22K", idCode: "GR-22K-045", cat: "Rings", purity: "91.60%", weight: "35.600 gm", qty: 6, rate: 6250, total: "2,22,500", status: "In Stock" },
                      ].map((item) => (
                        <tr key={item.id} className="hover:bg-zinc-50/30 transition-colors group select-none">
                          <td className="px-4 py-4 select-none">
                            <div className="flex items-center gap-3 select-none">
                              <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center font-bold text-[#C9A646] text-xs flex-shrink-0 select-none shadow-sm font-sans">
                                G
                              </div>
                              <div className="select-none leading-none">
                                <p className="text-sm font-sans font-bold text-zinc-900 select-none leading-none">{item.name}</p>
                                <span className="text-[10px] font-sans font-bold text-zinc-400 uppercase tracking-wider mt-1.5 inline-block leading-none">{item.idCode}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 select-none">{item.cat}</td>
                          <td className="px-4 py-4 font-sans font-black text-xs text-zinc-900 select-none">{item.purity}</td>
                          <td className="px-4 py-4 font-sans font-black text-sm text-zinc-955 tabular-nums select-none">{item.weight}</td>
                          <td className="px-4 py-4 font-sans font-bold text-sm text-zinc-500 text-center select-none tabular-nums">{item.qty}</td>
                          <td className="px-4 py-4 font-sans font-bold text-sm text-zinc-500 select-none tabular-nums">₹{item.rate.toLocaleString()}</td>
                          <td className="px-4 py-4 font-sans font-black text-sm text-[#C9A646] select-none tabular-nums">₹{item.total}</td>
                          <td className="px-4 py-4 select-none">
                            <span className={`inline-block px-2.5 py-1 text-[9px] font-sans font-black uppercase tracking-wider rounded-lg select-none leading-none ${
                              item.status === "In Stock" ? "bg-[#ECFDF5] text-[#10B981]" : "bg-[#FFF7ED] text-[#EA580C]"
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 select-none">
                            <div className="flex items-center justify-center gap-1 select-none">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-xl" onClick={() => alert("Edit catalog details launched.")}>✏️</Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500 hover:text-red-600 rounded-xl" onClick={() => alert("Item removal triggered.")}>🗑️</Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Bottom paging Footer matching */}
                <div className="flex justify-between items-center pt-4 border-t border-zinc-150 text-[10px] font-sans font-bold text-zinc-400 select-none mt-4">
                  <span>Showing 1 to 5 of 125 items</span>
                  <div className="flex items-center gap-1 select-none">
                    <button className="p-1 px-2 border border-zinc-100 bg-zinc-50 rounded-lg hover:bg-zinc-100 text-zinc-600 select-none">&lt;</button>
                    <button className="p-1 px-2 border border-[#C9A646]/20 bg-[#C9A646]/10 text-[#C9A646] rounded-lg select-none">1</button>
                    <button className="p-1 px-2 border border-zinc-100 bg-zinc-50 rounded-lg hover:bg-zinc-100 text-zinc-600 select-none">2</button>
                    <button className="p-1 px-2 border border-zinc-100 bg-zinc-50 rounded-lg hover:bg-zinc-100 text-zinc-600 select-none">&gt;</button>
                  </div>
                </div>
              </Card>

              {/* Right Column: Low Stock Alerts & Summary matching precisely */}
              <div className="lg:col-span-4 flex flex-col gap-6 select-none">
                {/* Low Stock Alerts list precisely matching */}
                <Card className="p-5 select-none">
                  <div className="flex justify-between items-center mb-5 select-none leading-none">
                    <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none leading-none">
                      Low Stock Alerts
                    </h5>
                    <button className="text-[9.5px] font-sans font-black text-[#C9A646] hover:underline uppercase tracking-wider select-none leading-none">
                      View All
                    </button>
                  </div>

                  <div className="space-y-3.5 select-none">
                    {[
                      { name: "Gold Bangles 22K", id: "GBG-22K-021", left: "12 pcs left", min: "Min: 20 pcs" },
                      { name: "Gold Pendant 22K", id: "GP-22K-067", left: "7 pcs left", min: "Min: 15 pcs" },
                      { name: "Gold Earrings 22K", id: "GE-22K-089", left: "9 pcs left", min: "Min: 20 pcs" },
                    ].map((alertItem, i) => (
                      <div key={i} className="flex items-center justify-between p-3.5 bg-zinc-50 border border-zinc-100 rounded-2xl select-none group hover:border-[#C9A646]/35 transition-colors">
                        <div className="flex items-center gap-3 select-none">
                          <div className="w-9 h-9 rounded-xl bg-white border border-zinc-100 flex items-center justify-center font-bold text-zinc-500 text-xs flex-shrink-0 shadow-sm font-sans">
                            G
                          </div>
                          <div className="select-none leading-none">
                            <p className="text-xs font-sans font-bold text-zinc-850 leading-none select-none">{alertItem.name}</p>
                            <span className="text-[9px] font-sans font-bold text-zinc-400 uppercase tracking-wider mt-1.5 inline-block select-none leading-none">{alertItem.id}</span>
                          </div>
                        </div>
                        <div className="text-right select-none leading-none">
                          <p className="text-xs font-sans font-black text-red-500 leading-none select-none">{alertItem.left}</p>
                          <span className="text-[9px] font-sans font-bold text-zinc-400 uppercase tracking-wider mt-1.5 inline-block select-none leading-none">{alertItem.min}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full text-[10.5px] mt-5 h-10" onClick={() => alert("Alert limits configurations opened.")}>
                    Manage Alerts
                  </Button>
                </Card>

                {/* Category Distribution & Summary */}
                <Card className="p-5 select-none flex flex-col gap-6">
                  <div>
                    <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-4 leading-none">
                      Category Distribution
                    </h5>
                    <div className="flex items-center gap-6 bg-zinc-50/50 p-4 border border-zinc-100 rounded-2xl select-none">
                      <div className="w-16 h-16 rounded-full border-[5px] border-[#C9A646] flex flex-col items-center justify-center bg-white flex-shrink-0 select-none">
                        <b className="text-base font-sans font-black text-zinc-950 select-none">125</b>
                        <span className="text-[7.5px] font-sans font-black text-zinc-400 uppercase leading-none select-none mt-0.5">Total</span>
                      </div>
                      <div className="flex-1 space-y-1.5 select-none text-[10.5px]">
                        {[
                          { label: "Gold Bars", count: 18, pct: "14.4%", color: "#C9A646" },
                          { label: "Chains", count: 26, pct: "20.8%", color: "#1A1A1A" },
                          { label: "Bangles", count: 22, pct: "17.6%", color: "#6B7280" },
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between items-center font-sans font-bold select-none leading-none">
                            <div className="flex items-center gap-1.5 select-none">
                              <div className="w-2 h-2 rounded-full select-none" style={{ backgroundColor: item.color }} />
                              <span className="text-zinc-400 select-none font-medium">{item.label}</span>
                            </div>
                            <span className="text-zinc-800 select-none font-bold">{item.count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 select-none">
                    <div className="p-4 bg-zinc-50 border border-zinc-100 rounded-2xl space-y-2.5 select-none">
                      <div className="flex justify-between items-center text-[10.5px] font-sans font-bold select-none leading-none">
                        <span className="text-zinc-400 font-medium">Total Weight:</span>
                        <span className="text-zinc-800 select-none tabular-nums font-bold">12.458 kg</span>
                      </div>
                      <div className="flex justify-between items-center text-[10.5px] font-sans font-bold select-none leading-none">
                        <span className="text-zinc-400 font-medium">Total Value:</span>
                        <span className="text-[#C9A646] select-none tabular-nums font-black">₹8,45,60,230</span>
                      </div>
                    </div>
                    <Button variant="gold" className="w-full text-[10.5px] shadow-sm">
                      Detailed Report
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "logs" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 max-w-7xl mx-auto select-none"
          >
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
              <div>
                <nav className="flex items-center gap-2 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-2 leading-none">
                  <span>Home</span>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-[#C9A646]">System Logs</span>
                </nav>
                <h1 className="text-3xl font-sans font-black tracking-tight text-zinc-950 select-none">
                  System Activities Log
                </h1>
                <p className="text-[12px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">
                  Review real-time audit logs, administrator actions, and automated security traces.
                </p>
              </div>
            </div>

            {/* Top row metrics precisely as image */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
              {[
                { label: "Total Activities", value: logs.length + 1248, icon: FileText, change: "+18.4%" },
                { label: "Admin Activities", value: logs.filter(l => l.performed_by === "admin" || l.performed_by === currentUser?.id).length + 652, icon: Users, change: "+16.7%" },
                { label: "Customer Activities", value: 456, icon: Users, change: "+21.3%" },
                { label: "System Activities", value: 140, icon: CheckSquare, change: "+12.5%" },
              ].map((stat, i) => {
                const Icon = stat.icon
                return (
                  <Card key={i} className="p-5 flex flex-col justify-between group hover:border-[#C9A646]/40 hover:shadow-premium transition-all duration-300">
                    <div className="flex justify-between items-center mb-4 leading-none">
                      <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none">{stat.label}</span>
                      <div className="w-9 h-9 bg-[#C9A646]/10 text-[#C9A646] rounded-xl flex items-center justify-center shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-sans font-black text-zinc-950 tabular-nums tracking-tight leading-none mb-2">{stat.value.toLocaleString()}</h2>
                    <div className="flex items-center gap-1 text-[9px] font-sans font-black text-[#10B981] uppercase tracking-wider leading-none">
                      <TrendingUp className="w-3 h-3" />
                      <span>{stat.change}</span>
                    </div>
                  </Card>
                )
              })}
            </div>

            {/* Content row: Left Table Column, Right metrics Column */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 select-none">
              {/* Left Column: Full Audit Trail Table Column */}
              <Card className="lg:col-span-8 p-6 flex flex-col">
                <div className="flex flex-col gap-6 select-none">
                  <div className="flex flex-wrap items-center justify-between gap-4 select-none">
                    <div className="relative flex-1 min-w-[240px] select-none">
                      <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400 select-none z-10" />
                      <Input
                        type="text"
                        placeholder="Search logs by keyword, IP address..."
                        className="pl-10"
                      />
                    </div>
                    <div className="flex gap-2 select-none">
                      <div className="w-32 select-none">
                        <Select>
                          <option>All Actions</option>
                          <option>Status Changed</option>
                          <option>Ledger Update</option>
                        </Select>
                      </div>
                      <Button variant="outline" className="h-10 text-[9.5px] rounded-xl px-4.5">
                        Export
                      </Button>
                    </div>
                  </div>

                  {/* Audit Trail precisely matching the image columns */}
                  <div className="overflow-x-auto select-none border border-zinc-50 rounded-2xl">
                    <table className="w-full text-left select-none text-xs font-sans border-collapse">
                      <thead>
                        <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                          <th className="px-4 py-4 first:rounded-l-xl select-none">Time</th>
                          <th className="px-4 py-4 select-none">User</th>
                          <th className="px-4 py-4 select-none">Role</th>
                          <th className="px-4 py-4 select-none">Action</th>
                          <th className="px-4 py-4 select-none">Entity</th>
                          <th className="px-4 py-4 select-none">Details</th>
                          <th className="px-4 py-4 last:rounded-r-xl select-none">IP Address</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-50 select-none">
                        {[
                          ...logs.map((l) => {
                            const userObj = users.find(u => u.id === l.performed_by)
                            return {
                              id: l.id,
                              time: new Date(l.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + ", " + new Date(l.created_at).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
                              user: userObj?.full_name || "Admin User",
                              role: userObj?.role === "customer" ? "Customer" : "Admin",
                              action: l.action,
                              entity: l.details && l.details.includes("#") ? l.details.split("#")[1].split(" ")[0] : "SYS-001",
                              details: l.details || "",
                              ip: "192.168.1.10"
                            }
                          }),
                          { id: "mock-1", time: "24 May, 10:45 AM", user: "Admin User", role: "Admin", action: "Updated Status", entity: "ORD-782341", details: "Status changed to In Production", ip: "192.168.1.10" },
                          { id: "mock-2", time: "24 May, 10:32 AM", user: "Neha Sharma", role: "Customer", action: "Uploaded Images", entity: "ORD-782340", details: "Uploaded 4 images", ip: "192.168.1.45" },
                          { id: "mock-3", time: "24 May, 10:21 AM", user: "Admin User", role: "Admin", action: "Added Payment", entity: "PAY-672341", details: "Advance of ₹50,000 added", ip: "192.168.1.10" },
                        ].map((log) => (
                          <tr key={log.id} className="hover:bg-zinc-50/30 transition-colors group select-none">
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 tabular-nums select-none">{log.time}</td>
                            <td className="px-4 py-4 select-none">
                              <div className="flex items-center gap-2 select-none">
                                <div className="w-6 h-6 rounded-lg bg-zinc-50 border border-zinc-100 text-[#C9A646] flex items-center justify-center font-bold text-[10px] shadow-sm">
                                  {log.user.substring(0, 2).toUpperCase()}
                                </div>
                                <span className="text-xs font-sans font-bold text-zinc-900 select-none">{log.user}</span>
                              </div>
                            </td>
                            <td className="px-4 py-4 select-none">
                              <span className={`inline-block px-2 py-0.5 text-[9px] font-sans font-black uppercase tracking-wider rounded-md select-none leading-none ${
                                log.role === "Admin" ? "bg-orange-50 text-orange-600" : "bg-emerald-50 text-emerald-600"
                              }`}>
                                {log.role}
                              </span>
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-900 select-none">{log.action}</td>
                            <td className="px-4 py-4 select-none">
                              <span className="px-2 py-0.5 bg-[#C9A646]/10 text-[#C9A646] text-[9px] font-sans font-black rounded-md uppercase select-none">#{log.entity}</span>
                            </td>
                            <td className="px-4 py-4 text-xs font-sans font-semibold text-zinc-500 select-none truncate max-w-[200px]">{log.details}</td>
                            <td className="px-4 py-4 text-xs font-sans font-bold text-zinc-400 select-none tabular-nums">{log.ip}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination Footer */}
                  <div className="flex justify-between items-center pt-4 border-t border-zinc-150 text-[10px] font-sans font-bold text-zinc-400 select-none">
                    <span>Showing 1 to 5 of {(logs.length + 1248).toLocaleString()} activities</span>
                    <div className="flex items-center gap-1 select-none">
                      <button className="p-1 px-2 border border-zinc-100 bg-zinc-50 rounded-lg hover:bg-zinc-100 text-zinc-600 select-none">&lt;</button>
                      <button className="p-1 px-2 border border-[#C9A646]/20 bg-[#C9A646]/10 text-[#C9A646] rounded-lg select-none">1</button>
                      <button className="p-1 px-2 border border-zinc-100 bg-zinc-50 rounded-lg hover:bg-zinc-100 text-zinc-600 select-none">&gt;</button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Right Column: Activity Overview Analytics */}
              <div className="lg:col-span-4 flex flex-col gap-6 select-none">
                <Card className="p-5 select-none">
                  <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-6 leading-none">
                    Activity Overview
                  </h5>
                  <div className="flex items-center gap-6 bg-zinc-50/50 p-4 border border-zinc-100 rounded-2xl select-none">
                    <div className="w-16 h-16 rounded-full border-[5px] border-[#C9A646] flex flex-col items-center justify-center bg-white flex-shrink-0 select-none">
                      <b className="text-base font-sans font-black text-zinc-950 select-none">1.2k</b>
                      <span className="text-[7.5px] font-sans font-black text-zinc-400 uppercase leading-none select-none mt-0.5">Total</span>
                    </div>
                    <div className="flex-1 space-y-1.5 select-none text-[10.5px]">
                      {[
                        { label: "Orders", count: 562, pct: "45.0%", color: "#C9A646" },
                        { label: "Payments", count: 218, pct: "17.5%", color: "#1A1A1A" },
                        { label: "Inventory", count: 156, pct: "12.5%", color: "#6B7280" },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center font-sans font-bold select-none leading-none">
                          <div className="flex items-center gap-1.5 select-none">
                            <div className="w-2 h-2 rounded-full select-none" style={{ backgroundColor: item.color }} />
                            <span className="text-zinc-400 select-none font-medium">{item.label}</span>
                          </div>
                          <span className="text-zinc-800 select-none font-bold">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                <Card className="p-5 select-none flex flex-col gap-6">
                  <div>
                    <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-4 leading-none">
                      Top Actions
                    </h5>
                    <div className="space-y-3 select-none">
                      {[
                        { title: "Order Status Updated", count: 312 },
                        { title: "Orders Created", count: 265 },
                        { title: "Payments Added", count: 218 },
                      ].map((action, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-zinc-50 border border-zinc-100 rounded-2xl select-none group hover:border-[#C9A646]/35 transition-colors">
                          <span className="text-xs font-sans font-bold text-zinc-850 select-none">{action.title}</span>
                          <b className="text-xs font-sans font-black text-[#C9A646] select-none tabular-nums">{action.count}</b>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 select-none">
                    <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-1 leading-none">
                      Filter by Quick Date
                    </h5>
                    <div className="grid grid-cols-2 gap-2 select-none">
                      {["Today", "Yesterday", "This Week", "This Month"].map((date) => (
                        <Button key={date} variant="outline" className="text-[10px] h-10 select-none">
                          {date}
                        </Button>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "reports" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 max-w-7xl mx-auto select-none"
          >
            {/* Reports filtering top row precisely matching */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
              <div>
                <nav className="flex items-center gap-2 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-2 leading-none">
                  <span>Home</span>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-[#C9A646]">Reports & Analytics</span>
                </nav>
                <h1 className="text-3xl font-sans font-black tracking-tight text-zinc-950 select-none">
                  Reports & Analytics
                </h1>
                <p className="text-[12px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">
                  Generate financial balances, manufacturing efficiency charts, and business metrics.
                </p>
              </div>
            </div>

            <Card className="flex flex-wrap items-center justify-between gap-4 p-5 select-none">
              <div className="flex flex-wrap items-center gap-3 select-none">
                <div className="w-40 select-none">
                  <Select>
                    <option>All Reports</option>
                    <option>Financial Reports</option>
                    <option>Order Reports</option>
                  </Select>
                </div>
                <div className="w-40 select-none">
                  <Select>
                    <option>Last 7 Days</option>
                    <option>This Month</option>
                    <option>Custom Range</option>
                  </Select>
                </div>
              </div>
              <Button
                variant="gold"
                className="shadow-md rounded-xl h-10 px-5 text-[9.5px]"
                onClick={() => alert("Custom operational analytics report requested.")}
              >
                <FileText className="w-4 h-4 mr-1.5" /> Generate Report
              </Button>
            </Card>

            {/* Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
              {[
                { label: "Total Revenue", value: "₹84.5L", icon: DollarSign, change: "+12.4%" },
                { label: "Orders Fulfilled", value: "842", icon: ShoppingBag, change: "+8.2%" },
                { label: "New Customers", value: "48", icon: Users, change: "+14.3%" },
                { label: "Avg. Order Value", value: "₹44,194", icon: Wallet, change: "+3.8%" },
              ].map((stat, i) => {
                const Icon = stat.icon
                return (
                  <Card key={i} className="p-5 flex flex-col justify-between group hover:border-[#C9A646]/40 hover:shadow-premium transition-all duration-300">
                    <div className="flex justify-between items-center mb-4 leading-none">
                      <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none">{stat.label}</span>
                      <div className="w-9 h-9 bg-[#C9A646]/10 text-[#C9A646] rounded-xl flex items-center justify-center shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-sans font-black text-zinc-950 tabular-nums tracking-tight leading-none mb-2">{stat.value}</h2>
                    <div className="flex items-center gap-1 text-[9px] font-sans font-black text-[#10B981] uppercase tracking-wider leading-none">
                      <TrendingUp className="w-3 h-3" />
                      <span>{stat.change}</span>
                    </div>
                  </Card>
                )
              })}
            </div>

            {/* Layout content row: Table of recent reports and Donut summary sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 select-none">
              {/* Left Column: Recent Reports Table */}
              <Card className="lg:col-span-8 p-6 flex flex-col">
                <div className="flex flex-col gap-6 select-none">
                  <div className="flex justify-between items-center select-none leading-none">
                    <h3 className="text-base font-sans font-black text-zinc-950 uppercase tracking-wider select-none leading-none">Recent Reports</h3>
                    <button className="text-[9.5px] font-sans font-black text-[#C9A646] hover:underline uppercase tracking-wider select-none leading-none">
                      View All Reports →
                    </button>
                  </div>

                  {/* Reports ledger table precisely matching layout */}
                  <div className="overflow-x-auto select-none border border-zinc-50 rounded-2xl">
                    <table className="w-full text-left select-none text-xs font-sans border-collapse">
                      <thead>
                        <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                          <th className="px-4 py-4 first:rounded-l-xl select-none">Report Name</th>
                          <th className="px-4 py-4 select-none">Type</th>
                          <th className="px-4 py-4 select-none">Date Range</th>
                          <th className="px-4 py-4 select-none">Generated On</th>
                          <th className="px-4 py-4 select-none">Format</th>
                          <th className="px-4 py-4 last:rounded-r-xl select-none text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-50 select-none">
                        {[
                          { id: 1, name: "Sales & Revenue Report", type: "Financial", range: "May 18 - May 24", date: "May 24, 10:30 AM", format: "PDF" },
                          { id: 2, name: "Orders Summary Report", type: "Orders", range: "May 18 - May 24", date: "May 24, 10:25 AM", format: "Excel" },
                          { id: 3, name: "Payments Report", type: "Payments", range: "May 18 - May 24", date: "May 24, 10:20 AM", format: "PDF" },
                        ].map((report) => (
                          <tr key={report.id} className="hover:bg-zinc-50/30 transition-colors group select-none">
                            <td className="px-4 py-4 select-none">
                              <div className="flex items-center gap-3 select-none">
                                <FileText className="w-4 h-4 text-[#C9A646]" />
                                <span className="text-sm font-sans font-bold text-zinc-900 select-none">{report.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 select-none">{report.type}</td>
                            <td className="px-4 py-4 font-sans font-black text-sm text-zinc-900 select-none tabular-nums">{report.range}</td>
                            <td className="px-4 py-4 font-sans font-bold text-xs text-zinc-500 select-none tabular-nums">{report.date}</td>
                            <td className="px-4 py-4 select-none">
                              <span className={`inline-block px-2.5 py-1 text-[9px] font-sans font-black uppercase tracking-wider rounded-lg select-none leading-none ${
                                report.format === "PDF" ? "bg-red-50 text-red-650" : "bg-[#ECFDF5] text-[#10B981]"
                              }`}>
                                {report.format}
                              </span>
                            </td>
                            <td className="px-4 py-4 select-none">
                              <div className="flex items-center justify-center gap-1 select-none">
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-xl" onClick={() => alert("Previewing report details.")}>👁️</Button>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-xl" onClick={() => alert("Downloading report file.")}>📥</Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  <div className="flex justify-between items-center pt-4 border-t border-zinc-150 text-[10px] font-sans font-bold text-zinc-400 select-none">
                    <span>Showing 1 to 3 of 12 reports</span>
                    <div className="flex items-center gap-1 select-none">
                      <button className="p-1 px-2 border border-zinc-100 bg-zinc-50 rounded-lg hover:bg-zinc-100 text-zinc-600 select-none">&lt;</button>
                      <button className="p-1 px-2 border border-[#C9A646]/20 bg-[#C9A646]/10 text-[#C9A646] rounded-lg select-none">1</button>
                      <button className="p-1 px-2 border border-zinc-100 bg-zinc-50 rounded-lg hover:bg-zinc-100 text-zinc-600 select-none">&gt;</button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Right Column: Analytics overview sidebar */}
              <div className="lg:col-span-4 flex flex-col gap-6 select-none">
                <Card className="p-5 select-none">
                  <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-6 leading-none">
                    Orders by Status
                  </h5>
                  <div className="flex items-center gap-6 bg-zinc-50/50 p-4 border border-zinc-100 rounded-2xl select-none">
                    <div className="w-16 h-16 rounded-full border-[5px] border-[#C9A646] flex flex-col items-center justify-center bg-white flex-shrink-0 select-none">
                      <b className="text-base font-sans font-black text-zinc-950 select-none">562</b>
                      <span className="text-[7.5px] font-sans font-black text-zinc-400 uppercase leading-none select-none mt-0.5">Total</span>
                    </div>
                    <div className="flex-1 space-y-1.5 select-none text-[10.5px]">
                      {[
                        { label: "Pending", count: 110, pct: "19.6%", color: "#C9A646" },
                        { label: "Completed", count: 126, pct: "22.4%", color: "#1A1A1A" },
                        { label: "Production", count: 152, pct: "27.0%", color: "#6B7280" },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center font-sans font-bold select-none leading-none">
                          <div className="flex items-center gap-1.5 select-none">
                            <div className="w-2 h-2 rounded-full select-none" style={{ backgroundColor: item.color }} />
                            <span className="text-zinc-400 select-none font-medium">{item.label}</span>
                          </div>
                          <span className="text-zinc-800 select-none font-bold">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                <Card className="p-5 select-none flex flex-col gap-6">
                  <div>
                    <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-6 leading-none">
                      Report Categories
                    </h5>
                    <div className="space-y-2 select-none">
                      {[
                        { title: "Financial Reports", count: 8 },
                        { title: "Order Reports", count: 6 },
                        { title: "Inventory Reports", count: 5 },
                        { title: "Customer Reports", count: 4 },
                      ].map((cat, i) => (
                        <div key={i} className="group flex items-center justify-between p-3.5 bg-zinc-50 border border-zinc-100 rounded-2xl hover:border-[#C9A646]/35 transition-all cursor-pointer">
                          <div className="flex items-center gap-3 select-none">
                            <div className="w-8 h-8 rounded-xl bg-white border border-zinc-100 flex items-center justify-center text-[#C9A646] group-hover:bg-[#C9A646]/10 transition-colors shadow-sm">
                              <FileText className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-sans font-bold text-zinc-850 select-none">{cat.title}</span>
                          </div>
                          <span className="px-2.5 py-1 bg-white border border-zinc-100 text-[10px] font-sans font-black text-[#C9A646] rounded-lg select-none">
                            {cat.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button variant="gold" className="w-full text-[10.5px] shadow-sm py-4 h-12" onClick={() => alert("Custom analytics wizard launched.")}>
                    View Custom Analytics
                  </Button>
                </Card>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "settings" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 max-w-7xl mx-auto select-none"
          >
            {/* Breadcrumbs and Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none">
              <div>
                <nav className="flex items-center gap-2 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-2 leading-none">
                  <span>Home</span>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-[#C9A646]">Settings</span>
                </nav>
                <h1 className="text-3xl font-sans font-black tracking-tight text-zinc-950 select-none">
                  System Settings
                </h1>
                <p className="text-[12px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">
                  Configure system parameters, enterprise defaults, tax structures, and security keys.
                </p>
              </div>
            </div>

            {/* Nav tabs below header */}
            <div className="flex items-center gap-8 border-b border-[#F4F4F6] select-none">
              {["General", "Company", "Users & Roles", "Notifications", "Security"].map((tab, i) => (
                <button
                  key={tab}
                  className={`pb-4 text-[10px] font-sans font-black uppercase tracking-widest transition-all relative select-none leading-none ${
                    i === 0 ? "text-[#C9A646]" : "text-zinc-400 hover:text-zinc-900"
                  }`}
                >
                  {tab}
                  {i === 0 && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C9A646]" />}
                </button>
              ))}
            </div>

            {/* Layout content Row: Two Column settings */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 select-none">
              {/* Left Column: Form precisely like layout images */}
              <Card className="lg:col-span-8 p-8 flex flex-col gap-8 select-none">
                <section className="space-y-6 select-none">
                  <div className="leading-none select-none">
                    <h4 className="text-base font-sans font-black text-zinc-950 uppercase tracking-wider leading-none">General Settings</h4>
                    <p className="text-[11px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">Manage basic system preferences and site information.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 select-none">
                    <div className="space-y-2 select-none">
                      <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none block mb-1">Site Name</label>
                      <Input
                        type="text"
                        defaultValue="Aurelius Gold Management Suite"
                      />
                    </div>
                    <div className="space-y-2 select-none">
                      <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none block mb-1">Site Tagline</label>
                      <Input
                        type="text"
                        defaultValue="Trusted. Transparent. Timeless."
                      />
                    </div>
                    <div className="space-y-2 select-none">
                      <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none block mb-1">Date Format</label>
                      <Select>
                        <option>DD MMM, YYYY</option>
                        <option>MM/DD/YYYY</option>
                      </Select>
                    </div>
                    <div className="space-y-2 select-none">
                      <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none block mb-1">Time Format</label>
                      <Select>
                        <option>12 Hour (AM/PM)</option>
                        <option>24 Hour</option>
                      </Select>
                    </div>
                  </div>
                </section>

                <section className="pt-8 border-t border-[#F4F4F6] space-y-6 select-none">
                  <div className="leading-none select-none">
                    <h4 className="text-base font-sans font-black text-zinc-950 uppercase tracking-wider leading-none">Invoice Settings</h4>
                    <p className="text-[11px] font-sans font-semibold text-zinc-500 select-none mt-1.5 leading-none">Manage invoice numbering and tax preferences.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 select-none">
                    <div className="space-y-2 select-none">
                      <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none block mb-1">Invoice Prefix</label>
                      <Input
                        type="text"
                        defaultValue="INV"
                      />
                    </div>
                    <div className="space-y-2 select-none">
                      <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none block mb-1">Tax (GST) %</label>
                      <Input
                        type="number"
                        defaultValue="3"
                      />
                    </div>
                  </div>
                </section>

                <div className="flex justify-end pt-4 select-none">
                  <Button variant="gold" className="px-8 shadow-sm h-11 text-[10.5px]" onClick={() => alert("Settings saved successfully.")}>
                    Save Changes
                  </Button>
                </div>
              </Card>

              {/* Right Column: System Information, Quick Actions, Danger zone */}
              <div className="lg:col-span-4 flex flex-col gap-6 select-none">
                <Card className="p-5 select-none">
                  <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-6 leading-none">
                    System Information
                  </h5>
                  <div className="bg-zinc-50/50 p-4 border border-zinc-100 rounded-2xl space-y-4 select-none">
                    {[
                      { label: "Version", value: "v2.1.0" },
                      { label: "Environment", value: "Production" },
                      { label: "Database", value: "Connected", status: true },
                      { label: "Uptime", value: "15d 6h 24m" },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-[10.5px] font-sans font-bold select-none leading-none">
                        <span className="text-zinc-400 select-none font-medium">{item.label}</span>
                        <span className={`select-none font-bold ${item.status ? "text-[#10B981]" : "text-zinc-800"}`}>
                          {item.value} {item.status && "•"}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-5 select-none flex flex-col gap-6">
                  <div>
                    <h5 className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none mb-6 leading-none">
                      Quick Actions
                    </h5>
                    <div className="space-y-3 select-none">
                      {["Clear Cache", "System Logs", "Export Data"].map((action) => (
                        <button
                          key={action}
                          className="w-full flex items-center justify-between p-4 bg-zinc-50 border border-zinc-100 rounded-2xl hover:border-[#C9A646]/35 transition-all group select-none"
                          onClick={() => alert(`${action} triggered.`)}
                        >
                          <span className="text-xs font-sans font-bold text-zinc-800 group-hover:text-[#C9A646] transition-colors select-none">{action}</span>
                          <ChevronRight className="w-4 h-4 text-zinc-400" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 bg-red-50/30 border border-red-100 rounded-2xl select-none hover:border-red-200 transition-colors">
                    <div className="flex items-center gap-2 mb-2 select-none">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <h6 className="text-[10px] font-sans font-black uppercase tracking-wider text-red-600 leading-none">Danger Zone</h6>
                    </div>
                    <p className="text-[9.5px] font-sans font-medium text-red-600/70 mb-4 select-none leading-normal">Irreversible actions. Proceed with caution.</p>
                    <Button
                      variant="outline"
                      className="w-full text-red-650 hover:bg-red-50 hover:text-red-700 border-red-200 text-[10.5px]"
                      onClick={() => {
                        if (confirm("Are you sure you want to purge all site operational data? This action is permanent!")) {
                          alert("All system databases purged.")
                        }
                      }}
                    >
                      Delete Site Data
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  </div>
  )
}
