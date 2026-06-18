"use client";

import * as React from "react";
import { Assignment, useStore } from "@/lib/store";
import { Button, Input, Select, Textarea } from "@/components/ui";

interface AssignmentFormProps {
  initialData?: Assignment | null;
  onSubmit: (data: Omit<Assignment, "id">) => void;
  onCancel: () => void;
}

export function AssignmentForm({ initialData, onSubmit, onCancel }: AssignmentFormProps) {
  const customers = useStore((s) => s.customers);
  const workers = useStore((s) => s.workers).filter((w) => w.status === "Active" || w.id === initialData?.workerId);

  const [customerId, setCustomerId] = React.useState(initialData?.customerId || "");
  const [workerId, setWorkerId] = React.useState(initialData?.workerId || "");
  const [workName, setWorkName] = React.useState(initialData?.workName || "");
  const [weight, setWeight] = React.useState(initialData?.weight?.toString() || "");
  const [melting, setMelting] = React.useState(initialData?.melting || "");
  const [width, setWidth] = React.useState(initialData?.width || "");
  const [size, setSize] = React.useState(initialData?.size || "");
  const [sealName, setSealName] = React.useState(initialData?.sealName || "");
  const [fromDate, setFromDate] = React.useState(initialData?.fromDate || new Date().toISOString().split("T")[0]);
  const [toDate, setToDate] = React.useState(initialData?.toDate || "");
  const [remarks, setRemarks] = React.useState(initialData?.remarks || "");
  const [status, setStatus] = React.useState<Assignment["status"]>(initialData?.status || "Assigned");

  // Auto pre-populate details from selected customer order details
  const handleCustomerChange = (selectedId: string) => {
    setCustomerId(selectedId);
    if (!selectedId) return;

    const cust = customers.find((c) => c.id === selectedId);
    if (cust) {
      setWeight(cust.weight.toString());
      setMelting(cust.melting);
      setSize(cust.length);
      setSealName(cust.seal);
      if (cust.remarks && !remarks) {
        setRemarks(`[Customer Instructions]: ${cust.remarks}`);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerId || !workerId || !workName || !weight || !melting || !toDate) {
      alert("Please fill in all mandatory fields (Customer, Worker, Work Name, Weight, Melting, and Due Date).");
      return;
    }

    onSubmit({
      customerId,
      workerId,
      workName,
      weight: parseFloat(weight) || 0,
      melting,
      width,
      size,
      sealName,
      fromDate,
      toDate,
      remarks,
      status,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Customer select */}
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Select Customer / Order *
          </label>
          <Select
            value={customerId}
            onChange={(e) => handleCustomerChange(e.target.value)}
            required
          >
            <option value="">-- Choose Customer --</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.chainVariety} - {c.weight}g)
              </option>
            ))}
          </Select>
        </div>

        {/* Worker select */}
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Assign to Artisan (Karigar) *
          </label>
          <Select
            value={workerId}
            onChange={(e) => setWorkerId(e.target.value)}
            required
          >
            <option value="">-- Choose Artisan --</option>
            {workers.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} ({w.specialization})
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Job / Task Name *
          </label>
          <Input
            type="text"
            placeholder="e.g. Link Weaving, Polishing, Hallmarking"
            value={workName}
            onChange={(e) => setWorkName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Assignment Status
          </label>
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
          >
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Delivered">Delivered</option>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Gold Weight (g) *
          </label>
          <Input
            type="number"
            step="0.001"
            placeholder="45.0"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Melting (Purity) *
          </label>
          <Input
            type="text"
            placeholder="e.g. 91.6%"
            value={melting}
            onChange={(e) => setMelting(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Width / Thickness
          </label>
          <Input
            type="text"
            placeholder="e.g. 3mm"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
          />
        </div>
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Length / Size
          </label>
          <Input
            type="text"
            placeholder="e.g. 20 inches"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Seal / Stamp Name
          </label>
          <Input
            type="text"
            placeholder="e.g. 916 Hallmark"
            value={sealName}
            onChange={(e) => setSealName(e.target.value)}
          />
        </div>
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Assigned Date
          </label>
          <Input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Due Date (To Date) *
          </label>
          <Input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            required
          />
        </div>
      </div>

      <div>
        <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
          Job Handover Remarks
        </label>
        <Textarea
          placeholder="Specific notes for the artisan working on this job card..."
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-3 pt-3 border-t border-[#F4F4F6]">
        <Button type="button" variant="outline" onClick={onCancel} className="h-10 text-[10px] rounded-xl">
          Cancel
        </Button>
        <Button type="submit" variant="gold" className="h-10 text-[10px] rounded-xl">
          {initialData ? "Save Assignment" : "Issue Assignment"}
        </Button>
      </div>
    </form>
  );
}
