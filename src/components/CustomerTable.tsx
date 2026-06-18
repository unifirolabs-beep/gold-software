"use client";

import * as React from "react";
import { Customer, useStore } from "@/lib/store";
import { Button, Card, Dialog } from "@/components/ui";
import { SearchBar } from "./SearchBar";
import { DateFilter } from "./DateFilter";
import { PrintCard } from "./PrintCard";
import { CustomerForm } from "./CustomerForm";
import { useToast } from "./Toast";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  ArrowUpDown,
  Phone,
  Calendar,
  Layers,
  Scale,
  Sparkles,
  SearchX,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function CustomerTable() {
  const customers = useStore((s) => s.customers);
  const addCustomer = useStore((s) => s.addCustomer);
  const updateCustomer = useStore((s) => s.updateCustomer);
  const deleteCustomer = useStore((s) => s.deleteCustomer);
  const { showToast } = useToast();

  // Dialog States
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isPrintOpen, setIsPrintOpen] = React.useState(false);
  const [selectedCustomer, setSelectedCustomer] = React.useState<Customer | null>(null);

  // Search & Filter States
  const [search, setSearch] = React.useState("");
  const [sortBy, setSortBy] = React.useState<"name" | "orderDate" | "deliveryDate">("name");
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("asc");
  const [fromDate, setFromDate] = React.useState("");
  const [toDate, setToDate] = React.useState("");
  const [particularDate, setParticularDate] = React.useState("");

  const handleOpenCreate = () => {
    setSelectedCustomer(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsFormOpen(true);
  };

  const handleOpenPrint = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsPrintOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}? All associated assignments will also be deleted.`)) {
      deleteCustomer(id);
      showToast(`Customer "${name}" deleted successfully.`, "warning");
    }
  };

  const handleFormSubmit = (data: Omit<Customer, "id">) => {
    if (selectedCustomer) {
      updateCustomer(selectedCustomer.id, data);
      showToast(`Customer "${data.name}" updated successfully.`, "success");
    } else {
      const newId = `cust-${Math.random().toString(36).substring(2, 9)}`;
      addCustomer({ id: newId, ...data });
      showToast(`Customer "${data.name}" registered successfully.`, "success");
    }
    setIsFormOpen(false);
    setSelectedCustomer(null);
  };

  const handleToggleSort = (field: "name" | "orderDate" | "deliveryDate") => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  // Processing Filtered & Sorted list
  const filteredCustomers = React.useMemo(() => {
    return customers
      .filter((c) => {
        // Search Filter
        const term = search.toLowerCase();
        const matchesSearch =
          c.name.toLowerCase().includes(term) ||
          c.phone.includes(term) ||
          c.chainVariety.toLowerCase().includes(term);

        // Particular Date Filter
        const matchesParticularDate = particularDate ? c.deliveryDate === particularDate : true;

        // Date Range Filter
        let matchesRange = true;
        if (fromDate && toDate) {
          matchesRange = c.deliveryDate >= fromDate && c.deliveryDate <= toDate;
        } else if (fromDate) {
          matchesRange = c.deliveryDate >= fromDate;
        } else if (toDate) {
          matchesRange = c.deliveryDate <= toDate;
        }

        return matchesSearch && matchesParticularDate && matchesRange;
      })
      .sort((a, b) => {
        let valA = a[sortBy] || "";
        let valB = b[sortBy] || "";

        if (typeof valA === "string" && typeof valB === "string") {
          return sortOrder === "asc"
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        }
        return 0;
      });
  }, [customers, search, sortBy, sortOrder, fromDate, toDate, particularDate]);

  return (
    <div className="space-y-6 select-none">
      {/* Top Banner and Quick Add */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-sans font-black text-zinc-950 uppercase tracking-wider">
            Customer Management
          </h2>
          <p className="text-xs text-zinc-500 font-medium mt-1">
            Register and manage jewelry brand accounts, view printable job cards, and track orders.
          </p>
        </div>
        <Button
          onClick={handleOpenCreate}
          variant="gold"
          className="h-10 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm rounded-xl"
        >
          <Plus className="w-4 h-4" /> Add Customer
        </Button>
      </div>

      {/* Searching & Sorting Filter Bar */}
      <Card className="p-5 border border-zinc-100 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-4">
              <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none mb-2 block">
                Search Directory
              </span>
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search name, phone, chain type..."
              />
            </div>
            <div className="lg:col-span-8 flex flex-wrap gap-4 items-end">
              <DateFilter
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
                particularDate={particularDate}
                onParticularDateChange={setParticularDate}
              />
              {(fromDate || toDate || particularDate || search) && (
                <Button
                  onClick={() => {
                    setFromDate("");
                    setToDate("");
                    setParticularDate("");
                    setSearch("");
                  }}
                  variant="ghost"
                  size="sm"
                  className="h-10 text-[9px] font-black hover:text-zinc-800"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Main Table Content */}
      <Card className="p-0 border border-zinc-100 overflow-hidden shadow-sm bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans border-collapse">
            <thead>
              <tr className="bg-zinc-50/60 border-b border-zinc-100 text-[9px] font-black text-zinc-400 uppercase tracking-widest leading-none select-none">
                <th className="px-5 py-4 cursor-pointer hover:text-zinc-700 transition" onClick={() => handleToggleSort("name")}>
                  <div className="flex items-center gap-1">
                    Customer Name <ArrowUpDown className="w-3 h-3 text-zinc-400" />
                  </div>
                </th>
                <th className="px-5 py-4 select-none">Chain variety</th>
                <th className="px-5 py-4 select-none">Ordered Weight</th>
                <th className="px-5 py-4 cursor-pointer hover:text-zinc-700 transition" onClick={() => handleToggleSort("orderDate")}>
                  <div className="flex items-center gap-1">
                    Order Date <ArrowUpDown className="w-3 h-3 text-zinc-400" />
                  </div>
                </th>
                <th className="px-5 py-4 cursor-pointer hover:text-zinc-700 transition" onClick={() => handleToggleSort("deliveryDate")}>
                  <div className="flex items-center gap-1">
                    Delivery Date <ArrowUpDown className="w-3 h-3 text-zinc-400" />
                  </div>
                </th>
                <th className="px-5 py-4 text-right select-none">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50 select-text">
              <AnimatePresence mode="popLayout">
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((cust) => (
                    <motion.tr
                      key={cust.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-zinc-50/35 transition-colors group"
                    >
                      <td className="px-5 py-4">
                        <div className="font-bold text-sm text-zinc-900 leading-none">{cust.name}</div>
                        <div className="text-[10px] text-zinc-400 font-semibold flex items-center gap-1 mt-1.5 leading-none">
                          <Phone className="w-3 h-3" /> {cust.phone}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-zinc-700 font-bold text-xs flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-zinc-400" /> {cust.chainVariety}
                        </div>
                        <div className="text-[10px] text-zinc-400 font-bold mt-1 leading-none uppercase tracking-wide">
                          {cust.melting} ({cust.seal})
                        </div>
                      </td>
                      <td className="px-5 py-4 font-bold text-sm text-zinc-900 tabular-nums">
                        <span className="flex items-center gap-1">
                          <Scale className="w-3.5 h-3.5 text-zinc-400" /> {cust.weight.toFixed(2)} g
                        </span>
                      </td>
                      <td className="px-5 py-4 text-zinc-500 font-bold text-xs tabular-nums">
                        {cust.orderDate}
                      </td>
                      <td className="px-5 py-4 text-zinc-900 font-bold text-xs tabular-nums">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-zinc-400" /> {cust.deliveryDate || "TBD"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right print:hidden">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            onClick={() => handleOpenPrint(cust)}
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50 rounded-lg flex items-center justify-center"
                            title="Print Job Card"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleOpenEdit(cust)}
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50 rounded-lg flex items-center justify-center"
                            title="Edit Customer"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDelete(cust.id, cust.name)}
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-zinc-400 hover:text-red-650 hover:bg-red-50/50 rounded-lg flex items-center justify-center"
                            title="Delete Customer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center select-none">
                      <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                        <SearchX className="w-8 h-8 text-zinc-350 stroke-1 mb-3" />
                        <h4 className="text-xs font-black text-zinc-800 uppercase tracking-widest leading-none">
                          No Customers Found
                        </h4>
                        <p className="text-[11px] text-zinc-400 mt-2 font-medium">
                          No customer entries match your query or filter parameters. Try checking your keyword spelling.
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

      {/* Customer Form Dialog */}
      <Dialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedCustomer ? "Edit Customer Details" : "Register New Customer"}
        size="lg"
      >
        <CustomerForm
          initialData={selectedCustomer}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsFormOpen(false)}
        />
      </Dialog>

      {/* Print Card / Detail Dialog */}
      <Dialog
        isOpen={isPrintOpen}
        onClose={() => setIsPrintOpen(false)}
        title="Printable Job Work Card"
        size="xl"
      >
        {selectedCustomer && (
          <PrintCard
            customer={selectedCustomer}
            onEditClick={(c) => {
              setIsPrintOpen(false);
              handleOpenEdit(c);
            }}
          />
        )}
      </Dialog>
    </div>
  );
}
