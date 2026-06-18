"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui";

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search..." }: SearchBarProps) {
  return (
    <div className="relative w-full">
      <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400 select-none z-10" />
      <Input
        type="text"
        placeholder={placeholder}
        className="pl-10 h-11"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
