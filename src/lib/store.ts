import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  chainVariety: string;
  weight: number;
  length: string;
  hook: string;
  seal: string;
  sampleWeight: number;
  melting: string;
  wastage: number;
  orderDate: string;
  deliveryDate: string;
  remarks: string;
}

export interface Worker {
  id: string;
  name: string;
  phone: string;
  address: string;
  specialization: string;
  experience: string;
  joiningDate: string;
  status: "Active" | "Inactive";
  notes: string;
}

export interface Assignment {
  id: string;
  customerId: string;
  workerId: string;
  workName: string;
  weight: number;
  melting: string;
  width: string;
  size: string;
  sealName: string;
  fromDate: string;
  toDate: string;
  remarks: string;
  status: "Assigned" | "In Progress" | "Completed" | "Delivered";
}

export interface Settings {
  companyName: string;
  ownerName: string;
  phone: string;
  address: string;
  currency: string;
  meltingStandard: string;
}

interface GoldSystemState {
  customers: Customer[];
  workers: Worker[];
  assignments: Assignment[];
  settings: Settings;

  // ACTIONS
  addCustomer: (customer: Customer) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;

  addWorker: (worker: Worker) => void;
  updateWorker: (id: string, updates: Partial<Worker>) => void;
  deleteWorker: (id: string) => void;

  addAssignment: (assignment: Assignment) => void;
  updateAssignment: (id: string, updates: Partial<Assignment>) => void;
  deleteAssignment: (id: string) => void;

  updateSettings: (updates: Partial<Settings>) => void;
  seedInitialData: (force?: boolean) => void;
  clearAllData: () => void;
}

export const useStore = create<GoldSystemState>()(
  persist(
    (set, get) => ({
      customers: [],
      workers: [],
      assignments: [],
      settings: {
        companyName: "Aurelius Gold Studio",
        ownerName: "Lead Operational Admin",
        phone: "+91 99999 88888",
        address: "79, Goldsmith Arcade, Zaveri Bazar, Mumbai, MH - 400002",
        currency: "INR (₹)",
        meltingStandard: "91.6% (22K)",
      },

      addCustomer: (cust) => set((s) => ({ customers: [cust, ...s.customers] })),
      updateCustomer: (id, updates) =>
        set((s) => ({
          customers: s.customers.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        })),
      deleteCustomer: (id) =>
        set((s) => ({
          customers: s.customers.filter((c) => c.id !== id),
          assignments: s.assignments.filter((a) => a.customerId !== id),
        })),

      addWorker: (wrk) => set((s) => ({ workers: [wrk, ...s.workers] })),
      updateWorker: (id, updates) =>
        set((s) => ({
          workers: s.workers.map((w) => (w.id === id ? { ...w, ...updates } : w)),
        })),
      deleteWorker: (id) =>
        set((s) => ({
          workers: s.workers.filter((w) => w.id !== id),
          assignments: s.assignments.filter((a) => a.workerId !== id),
        })),

      addAssignment: (assign) => set((s) => ({ assignments: [assign, ...s.assignments] })),
      updateAssignment: (id, updates) =>
        set((s) => ({
          assignments: s.assignments.map((a) => (a.id === id ? { ...a, ...updates } : a)),
        })),
      deleteAssignment: (id) =>
        set((s) => ({
          assignments: s.assignments.filter((a) => a.id !== id),
        })),

      updateSettings: (updates) =>
        set((s) => ({
          settings: { ...s.settings, ...updates },
        })),

      clearAllData: () =>
        set({
          customers: [],
          workers: [],
          assignments: [],
        }),

      seedInitialData: (force = false) => {
        const hasData = get().customers.length > 0 || get().workers.length > 0 || get().assignments.length > 0;
        if (hasData && !force) return;

        // Seeding 15 Customers
        const mockCustomers: Customer[] = [
          {
            id: "cust-1",
            name: "Raj Jewellers",
            phone: "+91 98765 43210",
            chainVariety: "Box Chain",
            weight: 45.0,
            length: "20 inches",
            hook: "Box Clasp",
            seal: "916 Hallmark",
            sampleWeight: 1.5,
            melting: "91.6%",
            wastage: 0.8,
            orderDate: "2026-06-10",
            deliveryDate: "2026-06-25",
            remarks: "High polish requested, ensure robust hook solder.",
          },
          {
            id: "cust-2",
            name: "Mehta & Sons",
            phone: "+91 98123 45678",
            chainVariety: "Rope Chain",
            weight: 30.5,
            length: "18 inches",
            hook: "S-Hook",
            seal: "916 Hallmark",
            sampleWeight: 1.0,
            melting: "91.6%",
            wastage: 0.5,
            orderDate: "2026-06-12",
            deliveryDate: "2026-06-22",
            remarks: "Standard wastage applies. Double twisted design.",
          },
          {
            id: "cust-3",
            name: "Khanna Ornament House",
            phone: "+91 98321 87654",
            chainVariety: "Curb Chain",
            weight: 60.0,
            length: "22 inches",
            hook: "Round Hook",
            seal: "750 Hallmark",
            sampleWeight: 2.0,
            melting: "75.0%",
            wastage: 1.2,
            orderDate: "2026-06-08",
            deliveryDate: "2026-06-28",
            remarks: "Antique finish required. Heavy flat links.",
          },
          {
            id: "cust-4",
            name: "Divya Diamond Studio",
            phone: "+91 99887 76655",
            chainVariety: "Singapore Chain",
            weight: 15.2,
            length: "16 inches",
            hook: "Spring Ring",
            seal: "916 Hallmark",
            sampleWeight: 0.5,
            melting: "91.6%",
            wastage: 0.3,
            orderDate: "2026-06-15",
            deliveryDate: "2026-06-20",
            remarks: "Urgent wedding order. Extremely fine links.",
          },
          {
            id: "cust-5",
            name: "Kapoor Jewellers",
            phone: "+91 98989 89898",
            chainVariety: "Figaro Chain",
            weight: 25.0,
            length: "20 inches",
            hook: "Lobster Claw",
            seal: "916 Hallmark",
            sampleWeight: 1.0,
            melting: "91.6%",
            wastage: 0.4,
            orderDate: "2026-06-14",
            deliveryDate: "2026-06-24",
            remarks: "Check clasp security under tension.",
          },
          {
            id: "cust-6",
            name: "Singhal Gold Art",
            phone: "+91 97766 55443",
            chainVariety: "Snake Chain",
            weight: 18.8,
            length: "18 inches",
            hook: "Round Hook",
            seal: "916 Hallmark",
            sampleWeight: 0.8,
            melting: "91.6%",
            wastage: 0.3,
            orderDate: "2026-06-11",
            deliveryDate: "2026-06-21",
            remarks: "Very fine links, require laser welding.",
          },
          {
            id: "cust-7",
            name: "Verma Goldsmiths",
            phone: "+91 96655 44332",
            chainVariety: "Cable Chain",
            weight: 35.0,
            length: "24 inches",
            hook: "S-Hook",
            seal: "916 Hallmark",
            sampleWeight: 1.2,
            melting: "91.6%",
            wastage: 0.6,
            orderDate: "2026-06-09",
            deliveryDate: "2026-06-26",
            remarks: "Double round links, uniform size.",
          },
          {
            id: "cust-8",
            name: "Royal Gold Palace",
            phone: "+91 95544 33221",
            chainVariety: "Wheat Chain",
            weight: 40.2,
            length: "20 inches",
            hook: "Box Clasp",
            seal: "916 Hallmark",
            sampleWeight: 1.8,
            melting: "91.6%",
            wastage: 0.8,
            orderDate: "2026-06-13",
            deliveryDate: "2026-06-27",
            remarks: "Heavy textured braid finish.",
          },
          {
            id: "cust-9",
            name: "Mahalakshmi Jewellers",
            phone: "+91 94433 22110",
            chainVariety: "Anchor Chain",
            weight: 28.0,
            length: "22 inches",
            hook: "S-Hook",
            seal: "750 Hallmark",
            sampleWeight: 1.1,
            melting: "75.0%",
            wastage: 0.5,
            orderDate: "2026-06-07",
            deliveryDate: "2026-06-23",
            remarks: "Standard polish, sturdy links.",
          },
          {
            id: "cust-10",
            name: "Tanishq Franchise Mumbai",
            phone: "+91 93322 11009",
            chainVariety: "Tennis Link Chain",
            weight: 55.5,
            length: "18 inches",
            hook: "Box Clasp",
            seal: "916 Hallmark",
            sampleWeight: 2.5,
            melting: "91.6%",
            wastage: 1.5,
            orderDate: "2026-06-16",
            deliveryDate: "2026-06-30",
            remarks: "Bespoke diamond mounts on links.",
          },
          {
            id: "cust-11",
            name: "Kalyan Retail",
            phone: "+91 92211 00998",
            chainVariety: "Spiga Chain",
            weight: 22.0,
            length: "20 inches",
            hook: "Lobster Claw",
            seal: "916 Hallmark",
            sampleWeight: 0.9,
            melting: "91.6%",
            wastage: 0.4,
            orderDate: "2026-06-15",
            deliveryDate: "2026-06-25",
            remarks: "Matte gold finish, even square links.",
          },
          {
            id: "cust-12",
            name: "Goyal Chain Palace",
            phone: "+91 91100 99887",
            chainVariety: "Rope Chain",
            weight: 48.0,
            length: "22 inches",
            hook: "S-Hook",
            seal: "916 Hallmark",
            sampleWeight: 1.6,
            melting: "91.6%",
            wastage: 0.9,
            orderDate: "2026-06-12",
            deliveryDate: "2026-06-28",
            remarks: "Durable hollow design rope pattern.",
          },
          {
            id: "cust-13",
            name: "Gupta Gold Crafts",
            phone: "+91 90099 88776",
            chainVariety: "Box Chain",
            weight: 32.5,
            length: "18 inches",
            hook: "Box Clasp",
            seal: "916 Hallmark",
            sampleWeight: 1.2,
            melting: "91.6%",
            wastage: 0.6,
            orderDate: "2026-06-10",
            deliveryDate: "2026-06-24",
            remarks: "Standard high polish finish.",
          },
          {
            id: "cust-14",
            name: "Sharma Jewelry Emporium",
            phone: "+91 89988 77665",
            chainVariety: "Curb Chain",
            weight: 70.0,
            length: "24 inches",
            hook: "Round Hook",
            seal: "916 Hallmark",
            sampleWeight: 2.2,
            melting: "91.6%",
            wastage: 1.4,
            orderDate: "2026-06-05",
            deliveryDate: "2026-06-22",
            remarks: "Extra broad links, requires robust finish.",
          },
          {
            id: "cust-15",
            name: "Zaveri Bazar Gold Hub",
            phone: "+91 88877 66554",
            chainVariety: "Byzantine Chain",
            weight: 85.0,
            length: "22 inches",
            hook: "S-Hook",
            seal: "916 Hallmark",
            sampleWeight: 3.0,
            melting: "91.6%",
            wastage: 2.0,
            orderDate: "2026-06-08",
            deliveryDate: "2026-06-29",
            remarks: "Complex weave, double loops, high skill.",
          },
        ];

        // Seeding 10 Workers (Karigars)
        const mockWorkers: Worker[] = [
          {
            id: "worker-1",
            name: "Ramesh Karigar",
            phone: "+91 98222 11100",
            address: "Zaveri Bazar, Block A, Mumbai",
            specialization: "Link Assembly & Soldering",
            experience: "12 Years",
            joiningDate: "2014-04-12",
            status: "Active",
            notes: "Lead Karigar for complex links. Specialized in Byzantine patterns.",
          },
          {
            id: "worker-2",
            name: "Suresh Soni",
            phone: "+91 98333 22211",
            address: "Dharavi Gold Line, Mumbai",
            specialization: "Polishing & Buffing",
            experience: "8 Years",
            joiningDate: "2018-05-20",
            status: "Active",
            notes: "Produces premium high-shine finish. Prompt worker.",
          },
          {
            id: "worker-3",
            name: "Dinesh Lohar",
            phone: "+91 98444 33322",
            address: "Goldsmith Lane, Mumbai",
            specialization: "Melting & Casting",
            experience: "15 Years",
            joiningDate: "2011-09-05",
            status: "Active",
            notes: "Expert in gold alloy refining and purity controls.",
          },
          {
            id: "worker-4",
            name: "Mahesh Patra",
            phone: "+91 98555 44433",
            address: "Sion Koliwada, Mumbai",
            specialization: "Hook & Clasp Making",
            experience: "6 Years",
            joiningDate: "2020-01-15",
            status: "Active",
            notes: "Fast at producing hooks and customized box clasps.",
          },
          {
            id: "worker-5",
            name: "Rajesh Verma",
            phone: "+91 98666 55544",
            address: "Borivali West, Mumbai",
            specialization: "Seal & Hallmark Engraving",
            experience: "10 Years",
            joiningDate: "2016-03-10",
            status: "Active",
            notes: "Highly skilled detailed engraving artist.",
          },
          {
            id: "worker-6",
            name: "Amit Soni",
            phone: "+91 98777 66655",
            address: "Ghatkopar East, Mumbai",
            specialization: "Filigree Work & Designing",
            experience: "9 Years",
            joiningDate: "2017-07-22",
            status: "Active",
            notes: "Specializes in lightweight hollow wire designs.",
          },
          {
            id: "worker-7",
            name: "Anil Karigar",
            phone: "+91 98888 77766",
            address: "Zaveri Bazar, Block B, Mumbai",
            specialization: "Rope Chain Twisting",
            experience: "7 Years",
            joiningDate: "2019-11-01",
            status: "Active",
            notes: "Outstanding execution of double-twisted rope chains.",
          },
          {
            id: "worker-8",
            name: "Sunil Patra",
            phone: "+91 98999 88877",
            address: "Andheri East, Mumbai",
            specialization: "Laser Welding",
            experience: "4 Years",
            joiningDate: "2022-02-18",
            status: "Active",
            notes: "Tech-focused artisan, works on fine wire welding.",
          },
          {
            id: "worker-9",
            name: "Vijay Kumar",
            phone: "+91 98000 99988",
            address: "Dadar West, Mumbai",
            specialization: "Hollow Chain Manufacturing",
            experience: "11 Years",
            joiningDate: "2015-10-01",
            status: "Inactive",
            notes: "Currently on extended medical leave.",
          },
          {
            id: "worker-10",
            name: "Sanjay Soni",
            phone: "+91 98111 00099",
            address: "Malad East, Mumbai",
            specialization: "Diamond Setting on Chains",
            experience: "5 Years",
            joiningDate: "2021-08-30",
            status: "Active",
            notes: "Takes care of custom gold links with diamond settings.",
          },
        ];

        // Seeding 25 Assignments
        const mockAssignments: Assignment[] = [
          {
            id: "assign-1",
            customerId: "cust-1",
            workerId: "worker-1",
            workName: "Link Assembly",
            weight: 45.0,
            melting: "91.6%",
            width: "3mm",
            size: "20 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-11",
            toDate: "2026-06-20",
            remarks: "Check pattern uniformity.",
            status: "In Progress",
          },
          {
            id: "assign-2",
            customerId: "cust-1",
            workerId: "worker-2",
            workName: "Polishing",
            weight: 45.0,
            melting: "91.6%",
            width: "3mm",
            size: "20 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-21",
            toDate: "2026-06-24",
            remarks: "High mirror polish.",
            status: "Assigned",
          },
          {
            id: "assign-3",
            customerId: "cust-2",
            workerId: "worker-7",
            workName: "Rope Twisting",
            weight: 30.5,
            melting: "91.6%",
            width: "2.5mm",
            size: "18 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-13",
            toDate: "2026-06-18",
            remarks: "Tight twists, no gaps.",
            status: "Completed",
          },
          {
            id: "assign-4",
            customerId: "cust-2",
            workerId: "worker-2",
            workName: "Chain Polishing",
            weight: 30.5,
            melting: "91.6%",
            width: "2.5mm",
            size: "18 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-19",
            toDate: "2026-06-21",
            remarks: "Polish loops thoroughly.",
            status: "Delivered",
          },
          {
            id: "assign-5",
            customerId: "cust-3",
            workerId: "worker-3",
            workName: "Alloy Melting",
            weight: 60.0,
            melting: "75.0%",
            width: "4mm",
            size: "22 inches",
            sealName: "750 Hallmark",
            fromDate: "2026-06-09",
            toDate: "2026-06-12",
            remarks: "Refine alloy to exactly 75% purity.",
            status: "Completed",
          },
          {
            id: "assign-6",
            customerId: "cust-3",
            workerId: "worker-1",
            workName: "Curb Link Linkage",
            weight: 60.0,
            melting: "75.0%",
            width: "4mm",
            size: "22 inches",
            sealName: "750 Hallmark",
            fromDate: "2026-06-13",
            toDate: "2026-06-24",
            remarks: "Check flattening precision.",
            status: "In Progress",
          },
          {
            id: "assign-7",
            customerId: "cust-4",
            workerId: "worker-8",
            workName: "Laser Link Soldering",
            weight: 15.2,
            melting: "91.6%",
            width: "1.5mm",
            size: "16 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-16",
            toDate: "2026-06-19",
            remarks: "Very delicate links, reduce heat.",
            status: "Completed",
          },
          {
            id: "assign-8",
            customerId: "cust-5",
            workerId: "worker-1",
            workName: "Figaro Link Assembly",
            weight: 25.0,
            melting: "91.6%",
            width: "2.8mm",
            size: "20 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-15",
            toDate: "2026-06-22",
            remarks: "3 short links + 1 long link pattern.",
            status: "In Progress",
          },
          {
            id: "assign-9",
            customerId: "cust-6",
            workerId: "worker-8",
            workName: "Snake Link Jointing",
            weight: 18.8,
            melting: "91.6%",
            width: "2mm",
            size: "18 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-12",
            toDate: "2026-06-18",
            remarks: "Ensure flexible bending movement.",
            status: "Completed",
          },
          {
            id: "assign-10",
            customerId: "cust-7",
            workerId: "worker-1",
            workName: "Cable Link Assembly",
            weight: 35.0,
            melting: "91.6%",
            width: "3mm",
            size: "24 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-10",
            toDate: "2026-06-22",
            remarks: "Standard cable round links.",
            status: "Completed",
          },
          {
            id: "assign-11",
            customerId: "cust-8",
            workerId: "worker-7",
            workName: "Braid Weaving",
            weight: 40.2,
            melting: "91.6%",
            width: "3.5mm",
            size: "20 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-14",
            toDate: "2026-06-24",
            remarks: "4-wire gold braid design.",
            status: "In Progress",
          },
          {
            id: "assign-12",
            customerId: "cust-9",
            workerId: "worker-3",
            workName: "Alloy Melting",
            weight: 28.0,
            melting: "75.0%",
            width: "2.8mm",
            size: "22 inches",
            sealName: "750 Hallmark",
            fromDate: "2026-06-08",
            toDate: "2026-06-11",
            remarks: "Prepare 18K gold block.",
            status: "Completed",
          },
          {
            id: "assign-13",
            customerId: "cust-9",
            workerId: "worker-6",
            workName: "Anchor Filigree Linkage",
            weight: 28.0,
            melting: "75.0%",
            width: "2.8mm",
            size: "22 inches",
            sealName: "750 Hallmark",
            fromDate: "2026-06-12",
            toDate: "2026-06-20",
            remarks: "Fine wiring inside main link anchors.",
            status: "In Progress",
          },
          {
            id: "assign-14",
            customerId: "cust-10",
            workerId: "worker-10",
            workName: "Prong Setting Work",
            weight: 55.5,
            melting: "91.6%",
            width: "4.5mm",
            size: "18 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-18",
            toDate: "2026-06-28",
            remarks: "Check every prong seat detail.",
            status: "In Progress",
          },
          {
            id: "assign-15",
            customerId: "cust-11",
            workerId: "worker-1",
            workName: "Square Spiga Assembly",
            weight: 22.0,
            melting: "91.6%",
            width: "2.2mm",
            size: "20 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-16",
            toDate: "2026-06-23",
            remarks: "Spiga braided structure.",
            status: "In Progress",
          },
          {
            id: "assign-16",
            customerId: "cust-12",
            workerId: "worker-7",
            workName: "Hollow Rope Weave",
            weight: 48.0,
            melting: "91.6%",
            width: "4mm",
            size: "22 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-13",
            toDate: "2026-06-24",
            remarks: "Maintain volume with minimal weight.",
            status: "In Progress",
          },
          {
            id: "assign-17",
            customerId: "cust-13",
            workerId: "worker-1",
            workName: "Box Link Soldering",
            weight: 32.5,
            melting: "91.6%",
            width: "2.8mm",
            size: "18 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-11",
            toDate: "2026-06-21",
            remarks: "Solid link corners.",
            status: "Completed",
          },
          {
            id: "assign-18",
            customerId: "cust-13",
            workerId: "worker-4",
            workName: "Clasp Soldering",
            weight: 32.5,
            melting: "91.6%",
            width: "2.8mm",
            size: "18 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-22",
            toDate: "2026-06-23",
            remarks: "Solder box clasp securely.",
            status: "Completed",
          },
          {
            id: "assign-19",
            customerId: "cust-14",
            workerId: "worker-1",
            workName: "Curb Heavy Assembly",
            weight: 70.0,
            melting: "91.6%",
            width: "5mm",
            size: "24 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-06",
            toDate: "2026-06-18",
            remarks: "Heavy alignment required.",
            status: "Completed",
          },
          {
            id: "assign-20",
            customerId: "cust-14",
            workerId: "worker-2",
            workName: "Heavy Buffing",
            weight: 70.0,
            melting: "91.6%",
            width: "5mm",
            size: "24 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-19",
            toDate: "2026-06-21",
            remarks: "Ensure brilliant shine on flats.",
            status: "Completed",
          },
          {
            id: "assign-21",
            customerId: "cust-15",
            workerId: "worker-1",
            workName: "Byzantine Weave Work",
            weight: 85.0,
            melting: "91.6%",
            width: "6mm",
            size: "22 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-09",
            toDate: "2026-06-25",
            remarks: "Check four-in-one loop patterns.",
            status: "In Progress",
          },
          {
            id: "assign-22",
            customerId: "cust-4",
            workerId: "worker-2",
            workName: "Polishing",
            weight: 15.2,
            melting: "91.6%",
            width: "1.5mm",
            size: "16 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-20",
            toDate: "2026-06-21",
            remarks: "Light polish.",
            status: "Delivered",
          },
          {
            id: "assign-23",
            customerId: "cust-7",
            workerId: "worker-5",
            workName: "Hallmark Stamping",
            weight: 35.0,
            melting: "91.6%",
            width: "3mm",
            size: "24 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-23",
            toDate: "2026-06-25",
            remarks: "Engrave 916 and hallmark logo.",
            status: "Assigned",
          },
          {
            id: "assign-24",
            customerId: "cust-14",
            workerId: "worker-5",
            workName: "Heavy Hallmarking",
            weight: 70.0,
            melting: "91.6%",
            width: "5mm",
            size: "24 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-21",
            toDate: "2026-06-22",
            remarks: "Engrave on flat terminal link.",
            status: "Delivered",
          },
          {
            id: "assign-25",
            customerId: "cust-10",
            workerId: "worker-3",
            workName: "Base Gold Melting",
            weight: 55.5,
            melting: "91.6%",
            width: "4.5mm",
            size: "18 inches",
            sealName: "916 Hallmark",
            fromDate: "2026-06-17",
            toDate: "2026-06-18",
            remarks: "Cast flat sheet wire.",
            status: "Completed",
          },
        ];

        set({
          customers: mockCustomers,
          workers: mockWorkers,
          assignments: mockAssignments,
        });
      },
    }),
    {
      name: "gold-chain-work-management-storage",
      storage: createJSONStorage(() =>
        typeof window !== "undefined"
          ? window.localStorage
          : {
              getItem: () => null,
              setItem: () => {},
              removeItem: () => {},
            }
      ),
    }
  )
);
