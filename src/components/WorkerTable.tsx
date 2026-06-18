"use client";

import * as React from "react";
import { Worker, useStore } from "@/lib/store";
import { Button, Card, Dialog } from "@/components/ui";
import { SearchBar } from "./SearchBar";
import { WorkerForm } from "./WorkerForm";
import { useToast } from "./Toast";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Briefcase,
  Phone,
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  FileText,
  SearchX,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function WorkerTable() {
  const workers = useStore((s) => s.workers);
  const assignments = useStore((s) => s.assignments);
  const customers = useStore((s) => s.customers);
  const addWorker = useStore((s) => s.addWorker);
  const updateWorker = useStore((s) => s.updateWorker);
  const deleteWorker = useStore((s) => s.deleteWorker);
  const { showToast } = useToast();

  // Dialog States
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isDetailOpen, setIsDetailOpen] = React.useState(false);
  const [selectedWorker, setSelectedWorker] = React.useState<Worker | null>(null);

  // Search
  const [search, setSearch] = React.useState("");

  const handleOpenCreate = () => {
    setSelectedWorker(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (worker: Worker, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedWorker(worker);
    setIsFormOpen(true);
  };

  const handleOpenDetail = (worker: Worker) => {
    setSelectedWorker(worker);
    setIsDetailOpen(true);
  };

  const handleDelete = (id: string, name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete worker ${name}? Their associated assignments will also be deleted.`)) {
      deleteWorker(id);
      showToast(`Worker "${name}" removed.`, "warning");
    }
  };

  const handleFormSubmit = (data: Omit<Worker, "id">) => {
    if (selectedWorker) {
      updateWorker(selectedWorker.id, data);
      showToast(`Worker "${data.name}" profile updated.`, "success");
    } else {
      const newId = `worker-${Math.random().toString(36).substring(2, 9)}`;
      addWorker({ id: newId, ...data });
      showToast(`Worker "${data.name}" registered.`, "success");
    }
    setIsFormOpen(false);
    setSelectedWorker(null);
  };

  const filteredWorkers = React.useMemo(() => {
    return workers.filter((w) => {
      const term = search.toLowerCase();
      return (
        w.name.toLowerCase().includes(term) ||
        w.phone.includes(term) ||
        w.specialization.toLowerCase().includes(term)
      );
    });
  }, [workers, search]);

  // Specific Worker Assignments Stats
  const workerAssignments = React.useMemo(() => {
    if (!selectedWorker) return [];
    return assignments.filter((a) => a.workerId === selectedWorker.id);
  }, [assignments, selectedWorker]);

  const activeWorkerJobs = workerAssignments.filter((a) => a.status === "Assigned" || a.status === "In Progress");
  const completedWorkerJobs = workerAssignments.filter((a) => a.status === "Completed" || a.status === "Delivered");
  const totalWorkerWeight = activeWorkerJobs.reduce((sum, a) => sum + a.weight, 0);

  return (
    <div className="space-y-6 select-none">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-sans font-black text-zinc-950 uppercase tracking-wider">
            Worker Registry
          </h2>
          <p className="text-xs text-zinc-500 font-medium mt-1">
            Manage jewelry artisans, track workshop load, and examine individual task assignments.
          </p>
        </div>
        <Button
          onClick={handleOpenCreate}
          variant="gold"
          className="h-10 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm rounded-xl"
        >
          <Plus className="w-4 h-4" /> Add Worker
        </Button>
      </div>

      {/* Filters Card */}
      <Card className="p-5 border border-zinc-100 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-md">
          <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none mb-2 block">
            Filter Artisans
          </span>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by artisan name or specialization..."
          />
        </div>
      </Card>

      {/* Workers List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredWorkers.length > 0 ? (
            filteredWorkers.map((w) => {
              const jobs = assignments.filter((a) => a.workerId === w.id);
              const activeCount = jobs.filter((a) => a.status === "Assigned" || a.status === "In Progress").length;
              return (
                <motion.div
                  key={w.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => handleOpenDetail(w)}
                  className="cursor-pointer"
                >
                  <Card className="border border-zinc-100 hover:border-[#C9A646]/30 bg-white p-5 flex flex-col justify-between h-56 hover:shadow-md transition duration-300 relative group">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-sans font-black text-base text-zinc-950 leading-none">
                            {w.name}
                          </h3>
                          <span className="inline-block mt-2 px-2.5 py-1 text-[9.5px] font-sans font-black uppercase tracking-wider bg-zinc-50 border border-zinc-100/60 text-zinc-500 rounded-lg leading-none">
                            {w.specialization}
                          </span>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider leading-none ${
                            w.status === "Active"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-650"
                          }`}
                        >
                          {w.status}
                        </span>
                      </div>

                      <div className="mt-4 space-y-2 text-xs font-semibold text-zinc-555">
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-zinc-400" />
                          <span>{w.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                          <span>Joined: {w.joiningDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#F4F4F6] pt-3 mt-4 flex items-center justify-between">
                      <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#C9A646]" /> {activeCount} Active Jobs
                      </span>
                      <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition">
                        <Button
                          onClick={(e) => handleOpenEdit(w, e)}
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50 rounded-lg flex items-center justify-center"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          onClick={(e) => handleDelete(w.id, w.name, e)}
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-zinc-400 hover:text-red-650 hover:bg-red-50/50 rounded-lg flex items-center justify-center"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })
          ) : (
            <div className="col-span-full py-12 text-center select-none bg-white border border-zinc-100 rounded-3xl">
              <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                <SearchX className="w-8 h-8 text-zinc-350 stroke-1 mb-3" />
                <h4 className="text-xs font-black text-zinc-800 uppercase tracking-widest leading-none">
                  No Artisans Found
                </h4>
                <p className="text-[11px] text-zinc-400 mt-2 font-medium">
                  We couldn't find any worker entries matching your search.
                </p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Worker Form Dialog */}
      <Dialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedWorker ? "Edit Artisan Profile" : "Register New Workshop Artisan"}
        size="lg"
      >
        <WorkerForm
          initialData={selectedWorker}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsFormOpen(false)}
        />
      </Dialog>

      {/* Worker Detail Dialog */}
      <Dialog
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Artisan Dashboard & Log"
        size="xl"
      >
        {selectedWorker && (
          <div className="space-y-6 select-text">
            {/* Header info card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-[#F4F4F6] pb-6">
              <div className="space-y-2.5">
                <h3 className="text-xl font-sans font-black text-zinc-900 leading-none">
                  {selectedWorker.name}
                </h3>
                <span className="inline-block px-2.5 py-1 text-[9.5px] font-sans font-black uppercase tracking-wider bg-zinc-50 border border-zinc-100/60 text-zinc-500 rounded-lg leading-none">
                  {selectedWorker.specialization}
                </span>
                <p className="text-xs text-zinc-555 font-medium flex items-center gap-1.5 mt-2">
                  <Phone className="w-4 h-4 text-zinc-400" /> {selectedWorker.phone}
                </p>
              </div>
              <div className="space-y-2 text-xs font-semibold text-zinc-555">
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-zinc-400" /> {selectedWorker.address || "No Address Provided"}
                </p>
                <p className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-zinc-400" /> Joined: {selectedWorker.joiningDate}
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-zinc-400" /> Experience: {selectedWorker.experience || "N/A"}
                </p>
              </div>
              <div className="bg-zinc-50/50 border border-zinc-100 rounded-2xl p-4 flex flex-col justify-between">
                <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-zinc-400 leading-none">
                  <span>Current Load</span>
                  <span className="text-[#C9A646] font-bold">{activeWorkerJobs.length} Jobs</span>
                </div>
                <div className="mt-3">
                  <div className="text-lg font-black text-zinc-900 tabular-nums">
                    {totalWorkerWeight.toFixed(2)} g
                  </div>
                  <p className="text-[10px] text-zinc-500 font-semibold mt-1">Assigned Gold Weight</p>
                </div>
              </div>
            </div>

            {/* Notes */}
            {selectedWorker.notes && (
              <div className="bg-amber-50/20 border border-amber-100/50 rounded-2xl p-4">
                <span className="text-[9px] font-black uppercase tracking-widest text-[#A26D00] block mb-1">
                  Manager Performance Notes
                </span>
                <p className="text-xs text-zinc-700 italic leading-relaxed">{selectedWorker.notes}</p>
              </div>
            )}

            {/* Assignments List */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-zinc-400" /> Assigned Job Sheet
              </h4>

              <div className="border border-zinc-100 rounded-2xl overflow-hidden bg-white">
                <table className="w-full text-left text-xs font-sans border-collapse">
                  <thead>
                    <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-black text-zinc-400 uppercase tracking-widest leading-none">
                      <th className="px-4 py-3.5">Customer Name</th>
                      <th className="px-4 py-3.5">Work Type</th>
                      <th className="px-4 py-3.5">Gold Weight</th>
                      <th className="px-4 py-3.5">Due Date</th>
                      <th className="px-4 py-3.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50">
                    {workerAssignments.length > 0 ? (
                      workerAssignments.map((a) => {
                        const cust = customers.find((c) => c.id === a.customerId);
                        return (
                          <tr key={a.id} className="hover:bg-zinc-50/20 transition">
                            <td className="px-4 py-3.5 font-bold text-zinc-900">
                              {cust ? cust.name : "Unknown Customer"}
                            </td>
                            <td className="px-4 py-3.5 font-semibold text-zinc-600">
                              {a.workName}
                            </td>
                            <td className="px-4 py-3.5 font-bold text-zinc-800 tabular-nums">
                              {a.weight.toFixed(2)} g
                            </td>
                            <td className="px-4 py-3.5 font-semibold text-zinc-500 tabular-nums">
                              {a.toDate}
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <span
                                className={`inline-block px-2 py-0.5 text-[8.5px] font-black uppercase tracking-wider rounded-md leading-none ${
                                  a.status === "Delivered"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : a.status === "Completed"
                                    ? "bg-blue-50 text-blue-700"
                                    : a.status === "In Progress"
                                    ? "bg-amber-50 text-amber-700"
                                    : "bg-zinc-100 text-zinc-500"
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
                        <td colSpan={5} className="px-4 py-8 text-center text-zinc-400 font-semibold italic">
                          No job assignments currently registered for this worker.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end pt-2 border-t border-[#F4F4F6]">
              <Button onClick={() => setIsDetailOpen(false)} variant="outline" className="h-10 text-[10px] rounded-xl">
                Close Sheet
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
