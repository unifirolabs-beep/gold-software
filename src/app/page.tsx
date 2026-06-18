"use client";

import * as React from "react";
import { useStore, Assignment } from "@/lib/store";
import { useToast } from "@/components/Toast";
import { DashboardCards } from "@/components/DashboardCards";
import { CustomerTable } from "@/components/CustomerTable";
import { WorkerTable } from "@/components/WorkerTable";
import { AssignmentTable } from "@/components/AssignmentTable";
import { StatusChart } from "@/components/StatusChart";
import { WeightChart } from "@/components/WeightChart";
import { Button, Card, Dialog, Input } from "@/components/ui";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  ClipboardList,
  BarChart3,
  Settings,
  Menu,
  X,
  ChevronRight,
  PlusCircle,
  TrendingUp,
  Clock,
  CheckCircle,
  Truck,
  RotateCcw,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function RootDashboardPage() {
  const { showToast } = useToast();
  const seedInitialData = useStore((s) => s.seedInitialData);
  const clearAllData = useStore((s) => s.clearAllData);
  const assignments = useStore((s) => s.assignments);
  const customers = useStore((s) => s.customers);
  const workers = useStore((s) => s.workers);
  const globalSettings = useStore((s) => s.settings);
  const updateSettings = useStore((s) => s.updateSettings);

  const [activeTab, setActiveTab] = React.useState<"dashboard" | "customers" | "workers" | "assignments" | "reports" | "settings">("dashboard");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = React.useState(false);

  // Settings Fields State
  const [companyName, setCompanyName] = React.useState(globalSettings.companyName || "");
  const [ownerName, setOwnerName] = React.useState(globalSettings.ownerName || "");
  const [address, setAddress] = React.useState(globalSettings.address || "");
  const [phone, setPhone] = React.useState(globalSettings.phone || "");

  // Update Settings fields when store loaded
  React.useEffect(() => {
    setCompanyName(globalSettings.companyName);
    setOwnerName(globalSettings.ownerName);
    setAddress(globalSettings.address);
    setPhone(globalSettings.phone);
  }, [globalSettings]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      companyName,
      ownerName,
      address,
      phone,
    });
    showToast("Settings updated successfully.", "success");
  };

  const handleResetDemoData = () => {
    if (confirm("This will overwrite your current database with the 15 customers, 10 workers, and 25 assignments demo set. Proceed?")) {
      seedInitialData(true);
      showToast("Demo data re-seeded successfully.", "success");
    }
  };

  const handleClearDatabase = () => {
    if (confirm("Are you sure you want to clear all data? This cannot be undone.")) {
      clearAllData();
      showToast("All customer, worker, and job records cleared.", "warning");
    }
  };

  // Recent Assignments (Latest 5 items)
  const recentAssignments = React.useMemo(() => {
    return [...assignments]
      .sort((a, b) => new Date(b.fromDate).getTime() - new Date(a.fromDate).getTime())
      .slice(0, 5);
  }, [assignments]);

  // Delivery Report (Active / Completed list)
  const deliveryReportData = React.useMemo(() => {
    return [...assignments]
      .filter((a) => a.status === "Completed" || a.status === "Delivered")
      .sort((a, b) => new Date(a.toDate).getTime() - new Date(b.toDate).getTime());
  }, [assignments]);

  return (
    <div className="flex min-h-screen bg-[#FCFCFD] text-[#1A1A1A] antialiased select-none font-sans overflow-hidden">
      
      {/* 🧭 DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-[#F4F4F6] flex-col flex-shrink-0 h-screen relative z-20 shadow-[1px_0_10px_rgba(0,0,0,0.01)]">
        <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
          <div>
            {/* Branding Logo */}
            <div className="flex items-center gap-3 mb-10 cursor-pointer group leading-none">
              <div className="w-10 h-10 bg-white border border-zinc-100 flex items-center justify-center font-sans font-black tracking-widest text-[#C9A646] text-xl rounded-xl shadow-premium transition-transform duration-300 group-hover:scale-105">
                A
              </div>
              <div>
                <h2 className="text-xs font-sans font-black tracking-widest text-zinc-950 uppercase leading-none">
                  {globalSettings.companyName.split(" ")[0] || "AURELIUS"}
                </h2>
                <p className="text-[9px] font-sans font-black text-zinc-400 tracking-widest uppercase mt-1.5 leading-none">
                  Gold Chain Manager
                </p>
              </div>
            </div>

            {/* Sidebar Navigation */}
            <nav className="space-y-1.5">
              {[
                { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                { id: "customers", label: "Customers", icon: Users },
                { id: "workers", label: "Worker Registry", icon: UserCheck },
                { id: "assignments", label: "Work Assignments", icon: ClipboardList },
                { id: "reports", label: "Reports & Analytics", icon: BarChart3 },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-[10.5px] font-sans font-black uppercase tracking-wider transition-all duration-200 rounded-xl hover:bg-zinc-50 hover:text-[#C9A646] ${
                      isActive
                        ? "bg-[#C9A646]/10 text-[#C9A646] border-r-2 border-[#C9A646] shadow-sm"
                        : "text-zinc-400 hover:text-zinc-800 bg-transparent"
                    }`}
                  >
                    <Icon className={`w-4.5 h-4.5 transition-colors duration-200 ${isActive ? "text-[#C9A646]" : "text-zinc-400"}`} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-1.5 pt-6 border-t border-[#F4F4F6]">
            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-3 px-4 py-3 text-[10.5px] font-sans font-black uppercase tracking-wider transition-all duration-200 rounded-xl hover:bg-zinc-50 hover:text-[#C9A646] ${
                activeTab === "settings"
                  ? "bg-[#C9A646]/10 text-[#C9A646] border-r-2 border-[#C9A646] shadow-sm"
                  : "text-zinc-400 hover:text-zinc-800 bg-transparent"
              }`}
            >
              <Settings className={`w-4.5 h-4.5 transition-colors duration-200 ${activeTab === "settings" ? "text-[#C9A646]" : "text-zinc-400"}`} /> Settings
            </button>
          </div>
        </div>
      </aside>

      {/* 🧭 MOBILE SIDEBAR DRAWER */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-zinc-950/20 backdrop-blur-sm lg:hidden"
            />
            
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white p-6 shadow-2xl flex flex-col justify-between lg:hidden"
            >
              <div className="flex-1 overflow-y-auto flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#F4F4F6] pb-4 mb-6 flex-shrink-0">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 border border-[#C9A646]/30 bg-white flex items-center justify-center font-sans font-black text-[#C9A646] rounded-xl text-xs">
                        A
                      </div>
                      <div className="leading-none">
                        <h1 className="text-xs font-sans font-black tracking-widest text-zinc-950 uppercase leading-none">
                          {globalSettings.companyName.split(" ")[0]}
                        </h1>
                        <span className="text-[7.5px] font-sans font-bold text-[#C9A646] tracking-widest uppercase block mt-0.5 leading-none">
                          Gold Chain Manager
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

                  <nav className="space-y-1.5 flex-1">
                    {[
                      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                      { id: "customers", label: "Customers", icon: Users },
                      { id: "workers", label: "Worker Registry", icon: UserCheck },
                      { id: "assignments", label: "Work Assignments", icon: ClipboardList },
                      { id: "reports", label: "Reports & Analytics", icon: BarChart3 },
                    ].map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveTab(item.id as any);
                            setIsMobileSidebarOpen(false);
                          }}
                          className={`w-full flex items-center gap-3.5 px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider transition-all rounded-xl ${
                            isActive
                              ? "bg-[#C9A646]/10 text-[#C9A646] border-l-4 border-[#C9A646] font-black"
                              : "text-zinc-550 hover:text-zinc-950 hover:bg-zinc-50/60"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {item.label}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="pt-6 border-t border-[#F4F4F6] space-y-1.5 mt-auto flex-shrink-0">
                  <button
                    onClick={() => {
                      setActiveTab("settings");
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3.5 px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider transition-all rounded-xl ${
                      activeTab === "settings"
                        ? "bg-[#C9A646]/10 text-[#C9A646] border-l-4 border-[#C9A646] font-black"
                        : "text-zinc-550 hover:text-zinc-950 hover:bg-zinc-50/60"
                    }`}
                  >
                    <Settings className="w-4 h-4" /> Settings
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 🖥️ MAIN WRAPPER CONTAINER */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden bg-[#F8F9FA]">
        
        {/* MOBILE TOP NAVIGATION */}
        <header className="sticky top-0 z-30 bg-white border-b border-[#F4F4F6] flex items-center justify-between h-[72px] px-4 shadow-sm lg:hidden flex-shrink-0">
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-2 text-zinc-700 hover:text-[#C9A646] transition-colors rounded-xl hover:bg-zinc-50"
          >
            <Menu className="w-5.5 h-5.5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 border border-[#C9A646]/30 bg-white flex items-center justify-center font-sans font-black text-[#C9A646] rounded-xl text-xs">
              A
            </div>
            <div className="leading-none">
              <h1 className="text-xs font-sans font-black tracking-widest text-zinc-950 uppercase leading-none">
                {globalSettings.companyName.split(" ")[0]}
              </h1>
              <span className="text-[7.5px] font-sans font-bold text-[#C9A646] tracking-widest uppercase block mt-0.5 leading-none">
                Gold Chain Manager
              </span>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center font-sans text-zinc-750 font-bold text-xs shadow-sm">
            AD
          </div>
        </header>

        {/* ⚙️ TAB CONTENT AREA */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto h-screen relative z-10 bg-transparent">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === "dashboard" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <nav className="flex items-center gap-2 text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-2 leading-none">
                    <span>Home</span>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-[#C9A646]">Workshop Overview</span>
                  </nav>
                  <h1 className="text-3xl font-sans font-black tracking-tight text-zinc-950">
                    Workshop Dashboard
                  </h1>
                  <p className="text-[12px] font-sans font-semibold text-zinc-500 mt-1.5 leading-none">
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* KPI Cards Row */}
              <DashboardCards />

              {/* Dashboard Layout Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Quick Actions Panel */}
                <Card className="lg:col-span-4 flex flex-col p-5 border border-zinc-100">
                  <div className="mb-5 border-b border-[#F4F4F6] pb-3">
                    <span className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-widest block mb-1">
                      Quick Entry Triggers
                    </span>
                    <h3 className="text-sm font-sans font-black text-zinc-950 uppercase tracking-wider">
                      Quick Actions
                    </h3>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-center space-y-3">
                    <Button
                      onClick={() => {
                        setActiveTab("customers");
                        // We will let the table handle form trigger
                        setTimeout(() => {
                          const addCustBtn = document.querySelector('button[title*="Add Customer"]') as HTMLButtonElement;
                          if (addCustBtn) addCustBtn.click();
                        }, 100);
                      }}
                      variant="outline"
                      className="w-full h-12 border-[#C9A646]/20 text-[#C9A646] hover:bg-[#C9A646]/5 hover:border-[#C9A646] hover:scale-[1.01] transition duration-200 flex items-center justify-center gap-2 font-black text-[10px]"
                    >
                      <PlusCircle className="w-4 h-4" /> Add Customer
                    </Button>
                    <Button
                      onClick={() => {
                        setActiveTab("workers");
                        setTimeout(() => {
                          const addWrkBtn = document.querySelector('button[title*="Add Worker"]') as HTMLButtonElement;
                          if (addWrkBtn) addWrkBtn.click();
                        }, 100);
                      }}
                      variant="outline"
                      className="w-full h-12 border-[#C9A646]/20 text-[#C9A646] hover:bg-[#C9A646]/5 hover:border-[#C9A646] hover:scale-[1.01] transition duration-200 flex items-center justify-center gap-2 font-black text-[10px]"
                    >
                      <PlusCircle className="w-4 h-4" /> Add Worker (Karigar)
                    </Button>
                    <Button
                      onClick={() => {
                        setActiveTab("assignments");
                        setTimeout(() => {
                          const addAssignBtn = document.querySelector('button[title*="Issue Work"]') as HTMLButtonElement;
                          if (addAssignBtn) addAssignBtn.click();
                        }, 100);
                      }}
                      variant="gold"
                      className="w-full h-12 hover:scale-[1.01] transition duration-200 flex items-center justify-center gap-2 font-black text-[10px] shadow-sm"
                    >
                      <PlusCircle className="w-4 h-4" /> Create Work Assignment
                    </Button>
                  </div>
                </Card>

                {/* Recent Activities Section */}
                <Card className="lg:col-span-8 p-5 border border-zinc-100">
                  <div className="flex justify-between items-center mb-5 border-b border-[#F4F4F6] pb-3">
                    <div>
                      <span className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-widest block mb-1">
                        Recent job activities
                      </span>
                      <h3 className="text-sm font-sans font-black text-zinc-950 uppercase tracking-wider">
                        Latest Work Assignments
                      </h3>
                    </div>
                    <Button
                      onClick={() => setActiveTab("assignments")}
                      variant="ghost"
                      size="sm"
                      className="h-8 text-[9px] font-black text-[#C9A646] uppercase tracking-wider hover:bg-zinc-50"
                    >
                      View All
                    </Button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-sans border-collapse">
                      <thead>
                        <tr className="bg-zinc-50/50 border-b border-zinc-100 text-[8.5px] font-black text-zinc-400 uppercase tracking-widest leading-none">
                          <th className="px-4 py-3">Customer</th>
                          <th className="px-4 py-3">Work Name</th>
                          <th className="px-4 py-3">Weight</th>
                          <th className="px-4 py-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-50">
                        {recentAssignments.length > 0 ? (
                          recentAssignments.map((a) => {
                            const cust = customers.find((c) => c.id === a.customerId);
                            return (
                              <tr key={a.id} className="hover:bg-zinc-50/20 transition-colors">
                                <td className="px-4 py-3.5 font-bold text-zinc-900">
                                  {cust ? cust.name : "Unknown Brand"}
                                </td>
                                <td className="px-4 py-3.5 font-semibold text-zinc-650">
                                  {a.workName}
                                </td>
                                <td className="px-4 py-3.5 font-bold text-zinc-800 tabular-nums">
                                  {a.weight.toFixed(2)} g
                                </td>
                                <td className="px-4 py-3.5 text-right">
                                  <span
                                    className={`inline-block px-2.5 py-0.5 text-[8.5px] font-black uppercase tracking-wider rounded-md leading-none ${
                                      a.status === "Delivered"
                                        ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                        : a.status === "Completed"
                                        ? "bg-blue-50 text-blue-700 border border-blue-100"
                                        : a.status === "In Progress"
                                        ? "bg-amber-50 text-amber-700 border border-amber-100"
                                        : "bg-zinc-100 text-zinc-550 border border-zinc-200"
                                    }`}
                                  >
                                    {a.status}
                                  </span>
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td colSpan={4} className="px-4 py-8 text-center text-zinc-400 font-semibold italic">
                              No assignments issued. Use the quick action button to start!
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}

          {/* TAB 2: CUSTOMERS */}
          {activeTab === "customers" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto">
              <CustomerTable />
            </motion.div>
          )}

          {/* TAB 3: WORKERS */}
          {activeTab === "workers" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto">
              <WorkerTable />
            </motion.div>
          )}

          {/* TAB 4: ASSIGNMENTS */}
          {activeTab === "assignments" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto">
              <AssignmentTable />
            </motion.div>
          )}

          {/* TAB 5: REPORTS */}
          {activeTab === "reports" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-7xl mx-auto">
              <div>
                <h2 className="text-xl font-sans font-black text-zinc-950 uppercase tracking-wider">
                  Reports & Analytics
                </h2>
                <p className="text-xs text-zinc-500 font-medium mt-1">
                  Examine gold workshop output metrics, active workloads, and print scheduled delivery logs.
                </p>
              </div>

              {/* Analytics Charts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Pie Chart Status distribution */}
                <Card className="p-5 border border-zinc-100 bg-white">
                  <div className="mb-4 border-b border-[#F4F4F6] pb-2">
                    <span className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-widest block mb-1">
                      Status distribution
                    </span>
                    <h3 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-wider">
                      Assignment Status Analytics
                    </h3>
                  </div>
                  <StatusChart />
                </Card>

                {/* Bar Chart Weight assigned */}
                <Card className="p-5 border border-zinc-100 bg-white">
                  <div className="mb-4 border-b border-[#F4F4F6] pb-2">
                    <span className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-widest block mb-1">
                      Workload per worker
                    </span>
                    <h3 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-wider">
                      Artisan Gold Load Analytics
                    </h3>
                  </div>
                  <WeightChart />
                </Card>
              </div>

              {/* Delivery Report Table */}
              <Card className="p-5 border border-zinc-100 bg-white">
                <div className="flex justify-between items-center mb-5 border-b border-[#F4F4F6] pb-3">
                  <div>
                    <span className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-widest block mb-1">
                      Ready for handover log
                    </span>
                    <h3 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-wider">
                      Gold Delivery Report Sheet
                    </h3>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-sans border-collapse">
                    <thead>
                      <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                        <th className="px-4 py-3.5">Customer Name</th>
                        <th className="px-4 py-3.5">Assigned Artisan</th>
                        <th className="px-4 py-3.5">Delivery Date</th>
                        <th className="px-4 py-3.5 text-right">Job Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50 select-text">
                      {deliveryReportData.length > 0 ? (
                        deliveryReportData.map((a) => {
                          const cust = customers.find((c) => c.id === a.customerId);
                          const wrk = workers.find((w) => w.id === a.workerId);
                          return (
                            <tr key={a.id} className="hover:bg-zinc-50/15 transition-colors">
                              <td className="px-4 py-3.5 font-bold text-zinc-900">
                                {cust ? cust.name : "Unknown Brand"}
                              </td>
                              <td className="px-4 py-3.5 font-semibold text-zinc-700">
                                {wrk ? wrk.name : "Unassigned Karigar"}
                              </td>
                              <td className="px-4 py-3.5 font-bold text-zinc-500 tabular-nums">
                                {a.toDate}
                              </td>
                              <td className="px-4 py-3.5 text-right">
                                <span
                                  className={`inline-block px-2.5 py-0.5 text-[8.5px] font-black uppercase tracking-wider rounded-md leading-none ${
                                    a.status === "Delivered"
                                      ? "bg-emerald-50 text-emerald-700"
                                      : "bg-blue-50 text-blue-700"
                                  }`}
                                >
                                  {a.status}
                                </span>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan={4} className="px-4 py-8 text-center text-zinc-400 font-semibold italic select-none">
                            No completed or delivered jobs on file. Complete assignments to populate delivery logs.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            </motion.div>
          )}

          {/* TAB 6: SETTINGS */}
          {activeTab === "settings" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto space-y-6">
              <div>
                <h2 className="text-xl font-sans font-black text-zinc-950 uppercase tracking-wider">
                  Studio Settings
                </h2>
                <p className="text-xs text-zinc-500 font-medium mt-1">
                  Adjust company info, seed database defaults, or reset localStorage values.
                </p>
              </div>

              {/* General Profile Settings Form */}
              <Card className="p-6 border border-zinc-100 bg-white">
                <form onSubmit={handleSaveSettings} className="space-y-4">
                  <h3 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-wider border-b border-[#F4F4F6] pb-2">
                    Branding & Profile
                  </h3>

                  <div>
                    <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
                      Company / Studio Name
                    </label>
                    <Input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
                      Owner / Representative Name
                    </label>
                    <Input
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
                        Contact Number
                      </label>
                      <Input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
                        Currency Unit
                      </label>
                      <Input
                        type="text"
                        value={globalSettings.currency}
                        disabled
                        className="bg-zinc-50 text-zinc-400 border-zinc-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
                      Office Address
                    </label>
                    <Input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="gold" className="h-10 text-[10px] font-black uppercase tracking-wider rounded-xl">
                      Save Profile Settings
                    </Button>
                  </div>
                </form>
              </Card>

              {/* Maintenance Tools */}
              <Card className="p-6 border border-zinc-100 bg-white">
                <div className="space-y-4">
                  <h3 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-wider border-b border-[#F4F4F6] pb-2 text-red-650">
                    System Maintenance Tools
                  </h3>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      type="button"
                      onClick={handleResetDemoData}
                      variant="outline"
                      className="flex-1 h-12 flex items-center justify-center gap-1.5 text-[9.5px] font-black uppercase rounded-xl border-amber-250 text-amber-700 hover:bg-amber-50"
                    >
                      <RefreshCw className="w-4 h-4" /> Reset Demo Set
                    </Button>
                    <Button
                      type="button"
                      onClick={handleClearDatabase}
                      variant="destructive"
                      className="flex-1 h-12 flex items-center justify-center gap-1.5 text-[9.5px] font-black uppercase rounded-xl shadow-none"
                    >
                      <Trash2 className="w-4 h-4" /> Clear Database
                    </Button>
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-normal mt-2">
                    * Resetting database clears all updates and inserts 15 dummy Customers, 10 Workers, and 25 corresponding Work Assignments.
                  </p>
                </div>
              </Card>
            </motion.div>
          )}

        </main>
      </div>

    </div>
  );
}
