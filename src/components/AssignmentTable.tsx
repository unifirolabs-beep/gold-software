"use client";

import * as React from "react";
import { Assignment, useStore } from "@/lib/store";
import { Button, Card, Dialog } from "@/components/ui";
import { SearchBar } from "./SearchBar";
import { DateFilter } from "./DateFilter";
import { AssignmentForm } from "./AssignmentForm";
import { useToast } from "./Toast";
import {
  Plus,
  Edit,
  Trash2,
  Calendar,
  Layers,
  Scale,
  ArrowUpDown,
  SearchX,
  FileSpreadsheet,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function AssignmentTable() {
  const assignments = useStore((s) => s.assignments);
  const customers = useStore((s) => s.customers);
  const workers = useStore((s) => s.workers);
  const addAssignment = useStore((s) => s.addAssignment);
  const updateAssignment = useStore((s) => s.updateAssignment);
  const deleteAssignment = useStore((s) => s.deleteAssignment);
  const { showToast } = useToast();

  // Dialog States
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [selectedAssignment, setSelectedAssignment] = React.useState<Assignment | null>(null);

  // Search & Filter States
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("All");
  const [fromDate, setFromDate] = React.useState("");
  const [toDate, setToDate] = React.useState("");
  const [particularDate, setParticularDate] = React.useState("");
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("desc");

  const handleOpenCreate = () => {
    setSelectedAssignment(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (assign: Assignment) => {
    setSelectedAssignment(assign);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string, code: string) => {
    if (confirm(`Are you sure you want to delete assignment #${code.toUpperCase()}?`)) {
      deleteAssignment(id);
      showToast(`Assignment #${code.toUpperCase()} has been deleted.`, "warning");
    }
  };

  const handleFormSubmit = (data: Omit<Assignment, "id">) => {
    if (selectedAssignment) {
      updateAssignment(selectedAssignment.id, data);
      showToast(`Assignment updated successfully.`, "success");
    } else {
      const newId = `assign-${Math.random().toString(36).substring(2, 9)}`;
      addAssignment({ id: newId, ...data });
      showToast(`New assignment issued successfully.`, "success");
    }
    setIsFormOpen(false);
    setSelectedAssignment(null);
  };

  const handleStatusChange = (id: string, newStatus: Assignment["status"]) => {
    updateAssignment(id, { status: newStatus });
    showToast(`Status updated to "${newStatus}".`, "success");
  };

  const filteredAssignments = React.useMemo(() => {
    return assignments
      .filter((a) => {
        const cust = customers.find((c) => c.id === a.customerId);
        const wrk = workers.find((w) => w.id === a.workerId);

        const custName = cust?.name.toLowerCase() || "";
        const workerName = wrk?.name.toLowerCase() || "";
        const seal = a.sealName.toLowerCase();
        const work = a.workName.toLowerCase();

        // Search text matching Customer Name, Worker Name, Weight, Seal Name, Work Name
        const term = search.toLowerCase();
        const matchesSearch =
          custName.includes(term) ||
          workerName.includes(term) ||
          seal.includes(term) ||
          work.includes(term) ||
          a.weight.toString().includes(term);

        // Status Filter
        const matchesStatus = statusFilter === "All" ? true : a.status === statusFilter;

        // Particular Date Filter (matches due date or issue date?)
        // Let's match due date (toDate) or fromDate
        const matchesParticularDate = particularDate
          ? a.toDate === particularDate || a.fromDate === particularDate
          : true;

        // Date Range Filter (matches due date range)
        let matchesRange = true;
        if (fromDate && toDate) {
          matchesRange = a.toDate >= fromDate && a.toDate <= toDate;
        } else if (fromDate) {
          matchesRange = a.toDate >= fromDate;
        } else if (toDate) {
          matchesRange = a.toDate <= toDate;
        }

        return matchesSearch && matchesStatus && matchesParticularDate && matchesRange;
      })
      .sort((a, b) => {
        // Sort by due date (toDate)
        const dateA = new Date(a.toDate).getTime();
        const dateB = new Date(b.toDate).getTime();
        return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      });
  }, [assignments, customers, workers, search, statusFilter, fromDate, toDate, particularDate, sortOrder]);

  return (
    <div className="space-y-6 select-none">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-sans font-black text-zinc-950 uppercase tracking-wider">
            Work Assignments
          </h2>
          <p className="text-xs text-zinc-500 font-medium mt-1">
            Dispatch, track status stages, edit, and filter workbench jobs issued to artisans.
          </p>
        </div>
        <Button
          onClick={handleOpenCreate}
          variant="gold"
          className="h-10 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm rounded-xl"
        >
          <Plus className="w-4 h-4" /> Issue Work
        </Button>
      </div>

      {/* Searching, Status, Date Filters */}
      <Card className="p-5 border border-zinc-100 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-4">
              <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none mb-2 block">
                Search Work Sheets
              </span>
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search Customer, Worker, Seal, Weight..."
              />
            </div>
            <div className="lg:col-span-3">
              <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none mb-2 block">
                Workflow Stage
              </span>
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="flex h-11 w-full rounded-xl border border-zinc-200 bg-[#FCFCFD]/50 px-3.5 py-2 text-xs sm:text-sm text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A646]/30 focus-visible:border-[#C9A646] cursor-pointer font-sans font-semibold appearance-none pr-10 shadow-sm"
                >
                  <option value="All">All Stages</option>
                  <option value="Assigned">Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Delivered">Delivered</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-zinc-400">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-wrap gap-4 items-end">
              <DateFilter
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
                particularDate={particularDate}
                onParticularDateChange={setParticularDate}
              />
              {(fromDate || toDate || particularDate || search || statusFilter !== "All") && (
                <Button
                  onClick={() => {
                    setFromDate("");
                    setToDate("");
                    setParticularDate("");
                    setSearch("");
                    setStatusFilter("All");
                  }}
                  variant="ghost"
                  size="sm"
                  className="h-10 text-[9px] font-black hover:text-zinc-800"
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Main Table Card */}
      <Card className="p-0 border border-zinc-100 overflow-hidden shadow-sm bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans border-collapse">
            <thead>
              <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                <th className="px-5 py-4">Job Info</th>
                <th className="px-5 py-4">Artisan (Karigar)</th>
                <th className="px-5 py-4">Gold Details</th>
                <th className="px-5 py-4 cursor-pointer hover:text-zinc-700 transition" onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>
                  <div className="flex items-center gap-1">
                    Due Date <ArrowUpDown className="w-3 h-3 text-zinc-400" />
                  </div>
                </th>
                <th className="px-5 py-4">Stage Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50 select-text">
              <AnimatePresence mode="popLayout">
                {filteredAssignments.length > 0 ? (
                  filteredAssignments.map((a) => {
                    const cust = customers.find((c) => c.id === a.customerId);
                    const wrk = workers.find((w) => w.id === a.workerId);
                    return (
                      <motion.tr
                        key={a.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="hover:bg-zinc-50/35 transition-colors"
                      >
                        <td className="px-5 py-4">
                          <div className="font-bold text-sm text-zinc-900 leading-none">
                            {cust ? cust.name : "Unknown Customer"}
                          </div>
                          <div className="text-[10px] text-zinc-400 font-bold flex items-center gap-1 mt-1.5 leading-none uppercase tracking-wide">
                            <FileSpreadsheet className="w-3.5 h-3.5" /> {a.workName}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="font-bold text-xs text-zinc-800">
                            {wrk ? wrk.name : "Unassigned"}
                          </div>
                          <div className="text-[10px] text-zinc-400 font-semibold mt-1 leading-none">
                            {wrk?.specialization || "General worker"}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="font-bold text-sm text-zinc-900 tabular-nums flex items-center gap-1">
                            <Scale className="w-3.5 h-3.5 text-zinc-400" /> {a.weight.toFixed(2)} g
                          </div>
                          <div className="text-[10px] text-zinc-400 font-bold mt-1 leading-none uppercase tracking-wider">
                            {a.melting} • {a.sealName || "No stamp"}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="text-zinc-700 font-bold text-xs tabular-nums flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-zinc-400" /> {a.toDate}
                          </div>
                          <div className="text-[9.5px] text-zinc-450 font-semibold mt-1 leading-none">
                            Start: {a.fromDate}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <select
                            value={a.status}
                            onChange={(e) => handleStatusChange(a.id, e.target.value as any)}
                            className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-wider rounded-lg cursor-pointer border leading-none shadow-sm transition focus:outline-none ${
                              a.status === "Delivered"
                                ? "bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100/60"
                                : a.status === "Completed"
                                ? "bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100/60"
                                : a.status === "In Progress"
                                ? "bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100/60"
                                : "bg-zinc-50 border-zinc-200 text-zinc-700 hover:bg-zinc-100/60"
                            }`}
                          >
                            <option value="Assigned">Assigned</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <Button
                              onClick={() => handleOpenEdit(a)}
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50 rounded-lg flex items-center justify-center"
                              title="Edit Assignment"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                              onClick={() => handleDelete(a.id, a.id)}
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-zinc-400 hover:text-red-650 hover:bg-red-50/50 rounded-lg flex items-center justify-center"
                              title="Delete Assignment"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center select-none">
                      <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                        <SearchX className="w-8 h-8 text-zinc-350 stroke-1 mb-3" />
                        <h4 className="text-xs font-black text-zinc-800 uppercase tracking-widest leading-none">
                          No Assignments Found
                        </h4>
                        <p className="text-[11px] text-zinc-400 mt-2 font-medium">
                          No assignment records match your filter parameters. Modify your search criteria or add new assignments.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Assignment Form Dialog */}
      <Dialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedAssignment ? "Edit Workbench Assignment" : "Issue New Job Assignment"}
        size="lg"
      >
        <AssignmentForm
          initialData={selectedAssignment}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsFormOpen(false)}
        />
      </Dialog>
    </div>
  );
}
