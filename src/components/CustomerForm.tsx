"use client";

import * as React from "react";
import { Customer } from "@/lib/store";
import { Button, Input, Select, Textarea } from "@/components/ui";

interface CustomerFormProps {
  initialData?: Customer | null;
  onSubmit: (data: Omit<Customer, "id">) => void;
  onCancel: () => void;
}

export function CustomerForm({ initialData, onSubmit, onCancel }: CustomerFormProps) {
  const [name, setName] = React.useState(initialData?.name || "");
  const [phone, setPhone] = React.useState(initialData?.phone || "");
  const [chainVariety, setChainVariety] = React.useState(initialData?.chainVariety || "");
  const [weight, setWeight] = React.useState(initialData?.weight?.toString() || "");
  const [length, setLength] = React.useState(initialData?.length || "");
  const [hook, setHook] = React.useState(initialData?.hook || "");
  const [seal, setSeal] = React.useState(initialData?.seal || "");
  const [sampleWeight, setSampleWeight] = React.useState(initialData?.sampleWeight?.toString() || "");
  const [melting, setMelting] = React.useState(initialData?.melting || "");
  const [wastage, setWastage] = React.useState(initialData?.wastage?.toString() || "");
  const [orderDate, setOrderDate] = React.useState(initialData?.orderDate || new Date().toISOString().split("T")[0]);
  const [deliveryDate, setDeliveryDate] = React.useState(initialData?.deliveryDate || "");
  const [remarks, setRemarks] = React.useState(initialData?.remarks || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !chainVariety || !weight || !melting) {
      alert("Please fill in all required fields (Name, Phone, Chain Variety, Weight, Melting).");
      return;
    }

    onSubmit({
      name,
      phone,
      chainVariety,
      weight: parseFloat(weight) || 0,
      length,
      hook,
      seal,
      sampleWeight: parseFloat(sampleWeight) || 0,
      melting,
      wastage: parseFloat(wastage) || 0,
      orderDate,
      deliveryDate,
      remarks,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Customer Information */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-sans font-black text-[#C9A646] uppercase tracking-widest border-b border-[#F4F4F6] pb-1">
            Client Details
          </h4>
          <div>
            <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
              Customer / Brand Name *
            </label>
            <Input
              type="text"
              placeholder="e.g. Raj Jewellers"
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
              placeholder="e.g. +91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Order Specifications */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-sans font-black text-[#C9A646] uppercase tracking-widest border-b border-[#F4F4F6] pb-1">
            Order Specifications
          </h4>
          <div>
            <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
              Chain Variety *
            </label>
            <Input
              type="text"
              placeholder="e.g. Byzantine Chain, Rope Chain"
              value={chainVariety}
              onChange={(e) => setChainVariety(e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
                Weight (g) *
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
                Length
              </label>
              <Input
                type="text"
                placeholder="e.g. 20 inches"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metal details */}
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Hook Style
          </label>
          <Input
            type="text"
            placeholder="e.g. S-Hook, Box Clasp"
            value={hook}
            onChange={(e) => setHook(e.target.value)}
          />
        </div>
        <div>
          <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
            Seal / Stamp
          </label>
          <Input
            type="text"
            placeholder="e.g. 916 Hallmark"
            value={seal}
            onChange={(e) => setSeal(e.target.value)}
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
              Sample Weight (g)
            </label>
            <Input
              type="number"
              step="0.001"
              placeholder="1.5"
              value={sampleWeight}
              onChange={(e) => setSampleWeight(e.target.value)}
            />
          </div>
          <div>
            <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
              Expected Wastage (g)
            </label>
            <Input
              type="number"
              step="0.001"
              placeholder="0.8"
              value={wastage}
              onChange={(e) => setWastage(e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
              Order Date
            </label>
            <Input
              type="date"
              value={orderDate}
              onChange={(e) => setOrderDate(e.target.value)}
            />
          </div>
          <div>
            <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
              Delivery Date
            </label>
            <Input
              type="date"
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div>
        <label className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest mb-1.5 block leading-none">
          Remarks & Special Instructions
        </label>
        <Textarea
          placeholder="Enter design specifics, polish level, etc."
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-3 pt-3 border-t border-[#F4F4F6]">
        <Button type="button" variant="outline" onClick={onCancel} className="h-10 text-[10px] rounded-xl">
          Cancel
        </Button>
        <Button type="submit" variant="gold" className="h-10 text-[10px] rounded-xl">
          {initialData ? "Save Changes" : "Create Customer"}
        </Button>
      </div>
    </form>
  );
}
