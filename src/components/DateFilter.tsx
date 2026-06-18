"use client";

import * as React from "react";
import { Input } from "@/components/ui";

interface DateFilterProps {
  fromDate: string;
  toDate: string;
  onFromDateChange: (val: string) => void;
  onToDateChange: (val: string) => void;
  particularDate?: string;
  onParticularDateChange?: (val: string) => void;
}

export function DateFilter({
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  particularDate,
  onParticularDateChange,
}: DateFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
      {onParticularDateChange && (
        <div className="flex flex-col gap-1 w-full sm:w-36">
          <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none mb-1">
            Single Date
          </span>
          <Input
            type="date"
            value={particularDate || ""}
            onChange={(e) => onParticularDateChange(e.target.value)}
            className="h-10 text-xs"
          />
        </div>
      )}
      <div className="flex flex-col gap-1 w-full sm:w-36">
        <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none mb-1">
          From Date
        </span>
        <Input
          type="date"
          value={fromDate}
          onChange={(e) => onFromDateChange(e.target.value)}
          className="h-10 text-xs"
        />
      </div>
      <div className="flex flex-col gap-1 w-full sm:w-36">
        <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none mb-1">
          To Date
        </span>
        <Input
          type="date"
          value={toDate}
          onChange={(e) => onToDateChange(e.target.value)}
          className="h-10 text-xs"
        />
      </div>
    </div>
  );
}
