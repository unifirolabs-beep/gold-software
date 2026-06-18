"use client";

import * as React from "react";
import { Worker } from "@/lib/store";
import { Button, Input, Select, Textarea } from "@/components/ui";

interface WorkerFormProps {
  initialData?: Worker | null;
  onSubmit: (data: Omit<Worker, "id">) => void;
  onCancel: () => void;
}

export function WorkerForm({ initialData, onSubmit, onCancel }: WorkerFormProps) {
  const [name, setName] = React.useState(initialData?.name || "");
  const [phone, setPhone] = React.useState(initialData?.phone || "");
  const [address, setAddress] = React.useState(initialData?.address || "");
  const [specialization, setSpecialization] = React.useState(initialData?.specialization || "");
  const [experience, setExperience] = React.useState(initialData?.experience || "");
  const [joiningDate, setJoiningDate] = React.useState(initialData?.joiningDate || new Date().toISOString().split("T")[0]);
  const [status, setStatus] = React.useState<"Active" | "Inactive">(initialData?.status || "Active");
  const [notes, setNotes] = React.useState(initialData?.notes || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !specialization) {
      alert("Please complete the required fields (Name, Phone, Specialization).");
      return;
    }

    onSubmit({
      name,
      phone,
      address,
      specialization,
      experience,
      joiningDate,
      status,
      notes,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Worker Info */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-sans font-black text-[#C9A646] uppercase tracking-widest border-b border-[#F4F4F6] pb-1">
            Artisan Identification
          </h4>
          <div>
            <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
              Artisan Name *
            </label>
            <Input
              type="text"
              placeholder="e.g. Ramesh Karigar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
              Phone Number *
            </label>
            <Input
              type="tel"
              placeholder="e.g. +91 98222 11100"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Experience & Status */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-sans font-black text-[#C9A646] uppercase tracking-widest border-b border-[#F4F4F6] pb-1">
            Job Profiles & Status
          </h4>
          <div>
            <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
              Specialization *
            </label>
            <Input
              type="text"
              placeholder="e.g. Byzantine Weaving, Polishing"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
                Experience
              </label>
              <Input
                type="text"
                placeholder="e.g. 10 Years"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
                Status
              </label>
              <Select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Residence Address
          </label>
          <Input
            type="text"
            placeholder="Enter residential location..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Joining Date
          </label>
          <Input
            type="date"
            value={joiningDate}
            onChange={(e) => setJoiningDate(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
          Work logs & Notes
        </label>
        <Textarea
          placeholder="Notes about quality, special skills, speed, reliability..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-3 pt-3 border-t border-[#F4F4F6]">
        <Button type="button" variant="outline" onClick={onCancel} className="h-10 text-[10px] rounded-xl">
          Cancel
        </Button>
        <Button type="submit" variant="gold" className="h-10 text-[10px] rounded-xl">
          {initialData ? "Save Changes" : "Register Worker"}
        </Button>
      </div>
    </form>
  );
}
