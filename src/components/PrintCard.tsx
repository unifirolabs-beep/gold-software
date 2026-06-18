"use client";

import * as React from "react";
import { Customer } from "@/lib/store";
import { Button } from "@/components/ui";
import { Printer, Share2, Edit3 } from "lucide-react";

interface PrintCardProps {
  customer: Customer;
  onEditClick?: (customer: Customer) => void;
}

export function PrintCard({ customer, onEditClick }: PrintCardProps) {
  const handlePrint = () => {
    window.print();
  };

  const getWhatsAppLink = () => {
    const text = `*Aurelius Gold Studio - Job Ticket*
----------------------------------
*Customer:* ${customer.name}
*Phone:* ${customer.phone}
*Chain Variety:* ${customer.chainVariety}
*Weight:* ${customer.weight}g
*Length:* ${customer.length || "N/A"}
*Hook Style:* ${customer.hook || "N/A"}
*Seal:* ${customer.seal || "N/A"}
*Purity (Melting):* ${customer.melting}
*Sample Weight:* ${customer.sampleWeight ? customer.sampleWeight + "g" : "N/A"}
*Expected Wastage:* ${customer.wastage ? customer.wastage + "g" : "N/A"}
*Order Date:* ${customer.orderDate}
*Delivery Date:* ${customer.deliveryDate || "N/A"}
*Remarks:* ${customer.remarks || "None"}
----------------------------------`;
    return `https://api.whatsapp.com/send?phone=${customer.phone.replace(/[^0-9+]/g, "")}&text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-white rounded-[24px] border border-zinc-100 p-6 max-w-2xl mx-auto shadow-sm select-none">
      {/* Action Toolbar - Hidden on Print */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6 pb-4 border-b border-[#F4F4F6] print:hidden">
        <h4 className="text-[10px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none">
          Job Card Actions
        </h4>
        <div className="flex items-center gap-2">
          {onEditClick && (
            <Button
              onClick={() => onEditClick(customer)}
              variant="outline"
              size="sm"
              className="h-9 px-3 rounded-lg text-[10px] font-black uppercase flex items-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit
            </Button>
          )}
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="sm"
              className="h-9 px-3 rounded-lg text-[10px] font-black uppercase flex items-center gap-1.5 border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300"
            >
              <Share2 className="w-3.5 h-3.5" /> WhatsApp
            </Button>
          </a>
          <Button
            onClick={handlePrint}
            variant="gold"
            size="sm"
            className="h-9 px-3 rounded-lg text-[10px] font-black uppercase flex items-center gap-1.5 shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" /> Print Card
          </Button>
        </div>
      </div>

      {/* Printable Job Ticket Container */}
      <div className="print-area border-2 border-zinc-950 p-6 rounded-2xl bg-white font-sans text-[#111] leading-normal relative select-text">
        {/* Header */}
        <div className="text-center border-b-2 border-dashed border-zinc-300 pb-5 mb-5">
          <h2 className="text-xl font-bold tracking-widest uppercase text-zinc-900 leading-none">
            AURELIUS GOLD STUDIO
          </h2>
          <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold mt-1.5">
            Jewelry Manufacturing Job Card
          </p>
          <div className="mt-3 inline-block bg-zinc-100 px-3 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase">
            ID: {customer.id.toUpperCase()}
          </div>
        </div>

        {/* Two column grid */}
        <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs mb-5">
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Customer / Brand
            </span>
            <span className="font-bold text-zinc-900 text-sm">{customer.name}</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Phone Number
            </span>
            <span className="font-semibold text-zinc-700">{customer.phone}</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Chain Variety
            </span>
            <span className="font-bold text-zinc-900 text-sm">{customer.chainVariety}</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Ordered Weight
            </span>
            <span className="font-bold text-zinc-900 text-sm">{customer.weight.toFixed(2)} g</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Chain Length
            </span>
            <span className="font-semibold text-zinc-800">{customer.length || "Standard"}</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Hook / Clasp Style
            </span>
            <span className="font-semibold text-zinc-800">{customer.hook || "Standard"}</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Seal stamp
            </span>
            <span className="font-bold text-zinc-900">{customer.seal || "None"}</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Purity (Melting Target)
            </span>
            <span className="font-bold text-[#C9A646]">{customer.melting}</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Sample Weight
            </span>
            <span className="font-semibold text-zinc-800">
              {customer.sampleWeight ? `${customer.sampleWeight.toFixed(2)} g` : "None Provided"}
            </span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Expected Max Wastage
            </span>
            <span className="font-semibold text-zinc-800">
              {customer.wastage ? `${customer.wastage.toFixed(2)} g` : "Standard"}
            </span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Job Issued On
            </span>
            <span className="font-semibold text-zinc-850">{customer.orderDate}</span>
          </div>
          <div>
            <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1">
              Delivery Target Date
            </span>
            <span className="font-bold text-zinc-900">{customer.deliveryDate || "TBD"}</span>
          </div>
        </div>

        {/* Remarks */}
        <div className="border-t border-zinc-200 pt-4 mb-6">
          <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block leading-none mb-1.5">
            Remarks & Handcraft Instructions
          </span>
          <p className="text-xs text-zinc-700 bg-zinc-50 border border-zinc-100 rounded-xl p-3.5 italic leading-relaxed">
            {customer.remarks || "No special remarks indicated for this build order ticket."}
          </p>
        </div>

        {/* Signatures */}
        <div className="border-t-2 border-dashed border-zinc-300 pt-8 mt-6 grid grid-cols-2 gap-8 text-center text-[10px] font-bold uppercase tracking-wider">
          <div className="flex flex-col items-center">
            <div className="w-32 border-b border-zinc-400 h-10 mb-2" />
            <span>Operational Manager</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-32 border-b border-zinc-400 h-10 mb-2" />
            <span>Artisan / Karigar</span>
          </div>
        </div>
      </div>
    </div>
  );
}
