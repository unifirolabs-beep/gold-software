"use client";

import * as React from "react";
import { useStore } from "@/lib/store";
import { Card } from "@/components/ui";
import { Users, UserCheck, ClipboardList, Clock, CheckCircle2, Truck, Scale } from "lucide-react";
import { motion } from "framer-motion";

export function DashboardCards() {
  const customers = useStore((s) => s.customers);
  const workers = useStore((s) => s.workers);
  const assignments = useStore((s) => s.assignments);

  const totalCustomers = customers.length;
  const totalWorkers = workers.length;
  const totalAssignments = assignments.length;
  const activeAssignments = assignments.filter((a) => a.status === "Assigned" || a.status === "In Progress").length;
  const completedAssignments = assignments.filter((a) => a.status === "Completed" || a.status === "Delivered").length;
  const pendingDeliveries = assignments.filter((a) => a.status === "Completed").length;
  const totalAssignedWeight = assignments
    .filter((a) => a.status === "Assigned" || a.status === "In Progress")
    .reduce((sum, a) => sum + (a.weight || 0), 0);

  const stats = [
    {
      label: "Total Customers",
      value: totalCustomers,
      icon: Users,
      desc: "Registered jewelry brands",
      color: "from-amber-500/10 to-amber-600/5",
      iconColor: "text-amber-600",
    },
    {
      label: "Total Workers",
      value: totalWorkers,
      icon: UserCheck,
      desc: "Active workshop karigars",
      color: "from-[#C9A646]/10 to-[#AA8632]/5",
      iconColor: "text-[#C9A646]",
    },
    {
      label: "Total Assignments",
      value: totalAssignments,
      icon: ClipboardList,
      desc: "Job cards generated",
      color: "from-zinc-500/10 to-zinc-600/5",
      iconColor: "text-zinc-600",
    },
    {
      label: "Active Jobs",
      value: activeAssignments,
      icon: Clock,
      desc: "In progress on workbenches",
      color: "from-blue-500/10 to-blue-600/5",
      iconColor: "text-blue-600",
    },
    {
      label: "Completed Jobs",
      value: completedAssignments,
      icon: CheckCircle2,
      desc: "Finished jewelry designs",
      color: "from-emerald-500/10 to-emerald-600/5",
      iconColor: "text-emerald-600",
    },
    {
      label: "Pending Deliveries",
      value: pendingDeliveries,
      icon: Truck,
      desc: "Awaiting client pick-up",
      color: "from-purple-500/10 to-purple-600/5",
      iconColor: "text-purple-600",
    },
    {
      label: "Active Weight",
      value: `${totalAssignedWeight.toFixed(2)} g`,
      icon: Scale,
      desc: "Gold active weight on floor",
      color: "from-yellow-500/10 to-yellow-600/5",
      iconColor: "text-yellow-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {stats.map((s, idx) => {
        const Icon = s.icon;
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <Card className="h-full border border-zinc-100 hover:border-[#C9A646]/30 bg-white relative overflow-hidden flex flex-col justify-between group shadow-sm hover:shadow-md transition-all duration-300">
              <div
                className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-gradient-to-br ${s.color} opacity-60 transition-transform duration-300 group-hover:scale-110`}
              />
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none mb-2">
                    {s.label}
                  </p>
                  <h3 className="text-2xl font-sans font-black text-zinc-950 tracking-tight leading-none">
                    {s.value}
                  </h3>
                </div>
                <div className={`p-2.5 rounded-xl bg-zinc-50 border border-zinc-100/60 ${s.iconColor} group-hover:scale-105 transition duration-300`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 text-[10px] text-zinc-500 font-semibold uppercase tracking-wider relative z-10">
                {s.desc}
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
