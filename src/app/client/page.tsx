"use client"

import * as React from "react"
import { useStore, generateOrderId, Order, Notification } from "@/lib/store"
import { useRouter } from "next/navigation"
import { Button, Input, Textarea, Select, Card, Dialog } from "@/components/ui"
import { motion, AnimatePresence } from "framer-motion"
import {
  LogOut,
  User,
  Package,
  PlusCircle,
  Bell,
  Menu,
  Phone,
  MapPin,
  CheckCircle2,
  Circle,
  ArrowRight,
  UploadCloud,
  Mic,
  Shield,
  Award,
  Headphones,
  FileText,
  Settings,
  BookOpen,
  Info,
  Calendar,
  Clock,
  CheckCircle,
  X,
  ChevronRight,
  Clipboard,
  Truck,
  Copy,
  Trash,
  CreditCard,
  Edit,
  Briefcase,
  Store,
  Home
} from "lucide-react"

export default function ClientDashboard() {
  const router = useRouter()
  const currentUser = useStore((s) => s.currentUser)
  const users = useStore((s) => s.users)
  const orders = useStore((s) => s.orders)
  const addOrder = useStore((s) => s.addOrder)
  const updateUser = useStore((s) => s.updateUser)
  const notifications = useStore((s) => s.notifications)
  const markNotificationRead = useStore((s) => s.markNotificationRead)
  const setCurrentUser = useStore((s) => s.setCurrentUser)
  const addNotification = useStore((s) => s.addNotification)

  const [activeTab, setActiveTab] = React.useState<"home" | "profile" | "custom_design" | "record_audio" | "my_orders" | "track_order" | "order_success" | "notifications" | "payment" | "address_book" | "help_support">("home")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  // PAGE 5 & 6 STATES
  const [trackOrderId, setTrackOrderId] = React.useState("782341")
  const [searchedOrder, setSearchedOrder] = React.useState<Order | null>(null)
  const [selectedOrdersTab, setSelectedOrdersTab] = React.useState<"All" | "Pending" | "In Production" | "Completed" | "Delivered">("All")
  const [selectedOrderDetails, setSelectedOrderDetails] = React.useState<Order | null>(null)
  
  // PAGE 7 & 8 STATES
  const [selectedNotifTab, setSelectedNotifTab] = React.useState<"All" | "Orders" | "Updates" | "Payments" | "Offers">("All")
  const [selectedNotif, setSelectedNotif] = React.useState<Notification | null>(null)
  const [paymentOrder, setPaymentOrder] = React.useState<Order | null>(null)
  const [paymentOption, setPaymentOption] = React.useState<"Invoice" | "Payment Details">("Invoice")

  // ADDRESS BOOK STATES
  const [addresses, setAddresses] = React.useState([
    {
      id: "addr-1",
      label: "Default",
      address: "123, Gold Street, Sarafa Bazaar",
      city: "Indore, Madhya Pradesh - 452001",
      country: "India",
      phone: "+91 98765 43210",
      isDefault: true
    },
    {
      id: "addr-2",
      label: "Home",
      address: "456, MG Road",
      city: "Indore, Madhya Pradesh - 452002",
      country: "India",
      phone: "+91 98765 43210",
      isDefault: false
    },
    {
      id: "addr-3",
      label: "Office",
      address: "789, Vijay Nagar",
      city: "Indore, Madhya Pradesh - 452010",
      country: "India",
      phone: "+91 98765 43210",
      isDefault: false
    },
    {
      id: "addr-4",
      label: "Shop",
      address: "12, Rajwada Road",
      city: "Indore, Madhya Pradesh - 452003",
      country: "India",
      phone: "+91 98765 43210",
      isDefault: false
    }
  ])
  const [isAddingAddress, setIsAddingAddress] = React.useState(false)
  const [isEditingAddress, setIsEditingAddress] = React.useState<string | null>(null)
  
  // New/Edit address fields
  const [addrLabel, setAddrLabel] = React.useState("Home")
  const [addrValue, setAddrValue] = React.useState("")
  const [addrCity, setAddrCity] = React.useState("")
  const [addrPhone, setAddrPhone] = React.useState("")

  // HELP SUPPORT STATES
  const [expandedFaq, setExpandedFaq] = React.useState<number | null>(null)
  const [supportName, setSupportName] = React.useState("")
  const [supportOrderId, setSupportOrderId] = React.useState("")
  const [supportMsg, setSupportMsg] = React.useState("")

  // AUTH GUARD
  React.useEffect(() => {
    if (!currentUser || currentUser.role !== "customer") {
      router.push("/")
    }
  }, [currentUser, router])

  // Profile Form States
  const [fullName, setFullName] = React.useState(currentUser?.full_name || "Neha Sharma")
  const [shopName, setShopName] = React.useState(currentUser?.shop_name || "Neha Jewellers")
  const [phone, setPhone] = React.useState(currentUser?.phone || "+91 98765 43210")
  const [alternatePhone, setAlternatePhone] = React.useState("+91 91234 56789")
  const [email, setEmail] = React.useState(currentUser?.email || "neha.jewellers@example.com")
  const [gstNumber, setGstNumber] = React.useState("27ABCDE1234F1Z5")
  const [addressLine1, setAddressLine1] = React.useState("123, Gold Market, Zaveri Bazaar")
  const [addressLine2, setAddressLine2] = React.useState("Shop No. 45, 2nd Floor")
  const [city, setCity] = React.useState("Mumbai")
  const [stateRegion, setStateRegion] = React.useState("Maharashtra")
  const [pinCode, setPinCode] = React.useState("400002")
  const [country, setCountry] = React.useState("India")
  const [photoUrl, setPhotoUrl] = React.useState(currentUser?.photo_url || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80")

  // Order Input Details Form States
  const [jewelleryType, setJewelleryType] = React.useState("Necklace")
  const [weight, setWeight] = React.useState("25.500")
  const [melting, setMelting] = React.useState("916")
  const [size, setSize] = React.useState("18 inch")
  const [description, setDescription] = React.useState("Please create this design with the attached images. Need same pattern with minor changes in pendant.")
  const [orderImages, setOrderImages] = React.useState<string[]>([
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=300&q=80"
  ])

  // Audio Recorder States
  const [audioUrl, setAudioUrl] = React.useState<string>("")
  const [isRecording, setIsRecording] = React.useState(false)
  const [recordingSeconds, setRecordingSeconds] = React.useState(0)
  const [recordedAudioFile, setRecordedAudioFile] = React.useState<{ name: string; duration: string; size: string } | null>(null)

  // Order Submission Success State
  const [placedOrder, setPlacedOrder] = React.useState<Order | null>(null)

  // Filtering for orders belonging to this customer
  const userOrders = React.useMemo(() => {
    return orders.filter((o) => o.customer_id === currentUser?.id)
  }, [orders, currentUser])

  const userNotifications = React.useMemo(() => {
    return notifications.filter((n) => n.user_id === currentUser?.id)
  }, [notifications, currentUser])

  // Seeding initial Order matching user's reference image
  React.useEffect(() => {
    if (currentUser && userOrders.length === 0) {
      const initialOrder: Order = {
        id: "ord-initial-782341",
        order_id: "782341",
        customer_id: currentUser.id,
        jewellery_type: "Necklace",
        weight: 25.500,
        melting: 916,
        size: "18 inch",
        description: "Traditional design with stone setting.",
        status: "In Production",
        total_amount: 161925,
        advance: 50000,
        balance: 111925,
        payment_status: "Partial",
        images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=350&q=80"],
        created_at: "2025-05-24T10:30:00.000Z",
      }
      addOrder(initialOrder)
    }
  }, [currentUser, userOrders, addOrder])

  // Seeding initial Notifications
  React.useEffect(() => {
    if (currentUser && userNotifications.length === 0) {
      const initialNotifs: Notification[] = [
        {
          id: "notif-seeded-1",
          user_id: currentUser.id,
          title: "Order Status Updated",
          message: "Your order #782341 is now In Production.",
          read: false,
          created_at: new Date(Date.now() - 120 * 1000).toISOString()
        },
        {
          id: "notif-seeded-2",
          user_id: currentUser.id,
          title: "Order Verified",
          message: "Your order #782341 has been verified by our team.",
          read: false,
          created_at: new Date(Date.now() - 3600 * 1000).toISOString()
        }
      ]
      initialNotifs.forEach(n => addNotification(n))
    }
  }, [currentUser, userNotifications, addNotification])

  // Syncing selected items
  React.useEffect(() => {
    if (userOrders.length > 0) {
      if (!searchedOrder) setSearchedOrder(userOrders[0])
      if (!selectedOrderDetails) setSelectedOrderDetails(userOrders[0])
      if (!paymentOrder) setPaymentOrder(userOrders[0])
    }
  }, [userOrders, searchedOrder, selectedOrderDetails, paymentOrder])

  React.useEffect(() => {
    if (userNotifications.length > 0 && !selectedNotif) {
      setSelectedNotif(userNotifications[0])
    }
  }, [userNotifications, selectedNotif])

  // Image deletion handler
  const removeUploadedImage = (index: number) => {
    setOrderImages(orderImages.filter((_, i) => i !== index))
  }

  // Recording Audio Effects Simulation
  React.useEffect(() => {
    let timer: NodeJS.Timeout
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1)
      }, 1000)
    } else {
      setRecordingSeconds(0)
    }
    return () => clearInterval(timer)
  }, [isRecording])

  const startSimulatedRecording = () => {
    setIsRecording(true)
  }

  const stopSimulatedRecording = () => {
    setIsRecording(false)
    setRecordedAudioFile({
      name: "Design_Explanation_250524.mp3",
      duration: "01:20",
      size: "2.4 MB"
    })
    setAudioUrl("/sample-memo.mp3")
  }

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0")
    const s = (sec % 60).toString().padStart(2, "0")
    return `${m}:${s}`
  }

  // Handle Create Order functionality
  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (!jewelleryType || !weight || !melting) {
      alert("Please complete mandatory form parameters.")
      return
    }

    const orderId = generateOrderId()
    const parsedWeight = parseFloat(weight)
    const parsedMelting = parseFloat(melting)

    const newOrder: Order = {
      id: "ord-" + Math.random().toString(36).substring(2, 11),
      order_id: orderId,
      customer_id: currentUser?.id || "anonymous-client",
      jewellery_type: jewelleryType,
      weight: parsedWeight,
      melting: parsedMelting,
      size,
      description,
      status: "Pending",
      total_amount: parsedWeight * 6350,
      advance: 0,
      balance: parsedWeight * 6350,
      payment_status: "Pending",
      images: orderImages.length > 0 ? orderImages : ["/placeholder-jewelry.jpg"],
      audio_url: audioUrl || undefined,
      created_at: new Date().toISOString(),
    }

    addOrder(newOrder)
    setPlacedOrder(newOrder)
    setActiveTab("order_success")
  }

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUser) return
    updateUser(currentUser.id, {
      full_name: fullName,
      shop_name: shopName,
      phone: phone,
      address: `${addressLine1}, ${addressLine2}, ${city}, ${stateRegion}, ${pinCode}, ${country}`,
      photo_url: photoUrl,
    })
    alert("Profile changes committed.")
  }

  // Global Featured Designs Collection
  const featuredDesigns = [
    {
      title: "Traditional Necklace",
      purity: "22K Gold",
      price: "₹1,25,600",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "Gold Bangles",
      purity: "22K Gold",
      price: "₹85,400",
      image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "Pendant Set",
      purity: "22K Gold",
      price: "₹42,300",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "Gold Ring",
      purity: "22K Gold",
      price: "₹18,750",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "Jhumka Earrings",
      purity: "22K Gold",
      price: "₹31,200",
      image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "Gold Chain",
      purity: "22K Gold",
      price: "₹56,800",
      image: "https://images.unsplash.com/photo-1611085797613-71515aa697f6?auto=format&fit=crop&w=400&q=80"
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#0B0B0B] antialiased select-none font-sans relative">
      
      {/* 🧭 GLOBAL TOP NAVBAR */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#F4F4F6] flex items-center justify-between h-[72px] px-4 md:px-8 select-none shadow-sm">
        {/* Left: Hamburger menu for mobile, hidden on desktop */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-zinc-700 hover:text-[#C9A646] transition-colors rounded-xl hover:bg-zinc-50"
        >
          <Menu className="w-5.5 h-5.5" />
        </button>

        {/* Center: Aurelius Logo */}
        <div 
          className="flex items-center gap-2 select-none cursor-pointer absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0" 
          onClick={() => { setActiveTab("home"); setIsMobileMenuOpen(false); }}
        >
          <div className="w-9 h-9 border border-[#C9A646]/30 bg-white flex items-center justify-center font-sans font-black text-[#C9A646] rounded-xl text-sm leading-none">
            A
          </div>
          <div className="leading-none">
            <h1 className="text-xs sm:text-sm font-sans font-black tracking-widest text-zinc-950 uppercase select-none flex items-center gap-1.5 leading-none">
              AURELIUS
            </h1>
            <span className="text-[8px] sm:text-[9px] font-sans font-bold text-[#C9A646] tracking-widest uppercase select-none block mt-0.5 leading-none">
              Gold Management
            </span>
          </div>
        </div>

        {/* Center: Desktop Navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-sans font-bold select-none h-full mx-auto">
          {[
            { id: "home", title: "Home" },
            { id: "custom_design", title: "Custom Design" },
            { id: "my_orders", title: "My Orders" },
            { id: "track_order", title: "Track Order" },
            { id: "profile", title: "Profile" }
          ].map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`relative py-5 transition-all select-none uppercase tracking-wider text-[11px] ${
                activeTab === item.id
                  ? "text-[#C9A646] font-black border-b-2 border-[#C9A646]"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              {item.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActiveTab("notifications")}
            className={`relative py-5 transition-all select-none uppercase tracking-wider text-[11px] flex items-center gap-1 ${
              activeTab === "notifications"
                ? "text-[#C9A646] font-black border-b-2 border-[#C9A646]"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            Notifications <Bell className="w-3.5 h-3.5" />
            {userNotifications.filter((n) => !n.read).length > 0 && (
              <span className="bg-[#C9A646] text-white text-[8px] font-sans px-1.5 py-0.5 rounded-full select-none leading-tight font-black ml-0.5">
                {userNotifications.filter((n) => !n.read).length}
              </span>
            )}
          </button>
        </nav>

        {/* Right side: Notifications Icon + Profile Avatar */}
        <div className="flex items-center gap-2 sm:gap-3 select-none">
          {/* Notifications link for mobile */}
          <button
            type="button"
            onClick={() => setActiveTab("notifications")}
            className="lg:hidden p-2 text-zinc-500 hover:text-[#C9A646] relative rounded-xl hover:bg-zinc-50 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {userNotifications.filter((n) => !n.read).length > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-[#C9A646] w-2 h-2 rounded-full ring-2 ring-white" />
            )}
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 overflow-hidden rounded-full border border-zinc-200 select-none bg-zinc-50 flex items-center justify-center font-sans text-zinc-700 font-bold text-xs cursor-pointer hover:border-[#C9A646] transition-colors" onClick={() => setActiveTab("profile")}>
              {photoUrl ? (
                <img src={photoUrl} alt="Avatar" className="w-full h-full object-cover select-none" />
              ) : (
                "N"
              )}
            </div>
            <div className="text-right leading-none hidden sm:block select-none cursor-pointer" onClick={() => setActiveTab("profile")}>
              <span className="text-[11px] font-sans font-black text-zinc-900 select-none block leading-none hover:text-[#C9A646] transition-colors">
                Hi, {fullName?.split(" ")[0] || "Neha"}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 🧭 MOBILE MENU SIDEBAR DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-45 bg-zinc-950/20 backdrop-blur-sm lg:hidden"
            />
            
            {/* Slide-out drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white p-6 shadow-2xl flex flex-col justify-between select-none lg:hidden"
            >
              <div className="space-y-6">
                {/* Logo and close button header */}
                <div className="flex items-center justify-between border-b border-[#F4F4F6] pb-4">
                  <div className="flex items-center gap-2 select-none">
                    <div className="w-8 h-8 border border-[#C9A646]/30 bg-white flex items-center justify-center font-sans font-black text-[#C9A646] rounded-xl text-xs">
                      A
                    </div>
                    <div className="leading-none">
                      <h1 className="text-xs font-sans font-black tracking-widest text-zinc-950 uppercase leading-none">
                        AURELIUS
                      </h1>
                      <span className="text-[7.5px] font-sans font-bold text-[#C9A646] tracking-widest uppercase block mt-0.5 leading-none">
                        Gold Management
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 hover:bg-zinc-50 rounded-lg text-zinc-400 hover:text-zinc-600 transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Sidebar Navigation inside drawer */}
                <div className="space-y-1">
                  {[
                    { id: "profile", title: "Profile", icon: User },
                    { id: "custom_design", title: "Custom Design", icon: PlusCircle },
                    { id: "my_orders", title: "My Orders", icon: Package },
                    { id: "track_order", title: "Track Order", icon: MapPin },
                    { id: "notifications", title: "Notifications", icon: Bell },
                    { id: "payment", title: "Payment & WhatsApp", icon: Phone },
                    { id: "address_book", title: "Address Book", icon: BookOpen },
                    { id: "help_support", title: "Help & Support", icon: Headphones },
                  ].map((link) => {
                    const Icon = link.icon
                    const isActive = activeTab === link.id
                    return (
                      <button
                        type="button"
                        key={link.id}
                        onClick={() => {
                          setActiveTab(link.id as any)
                          setIsMobileMenuOpen(false)
                        }}
                        className={`w-full flex items-center gap-3.5 px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider transition-all select-none rounded-xl ${
                          isActive
                            ? "bg-[#C9A646]/10 text-[#C9A646] border-l-4 border-[#C9A646] font-black"
                            : "text-zinc-500 hover:text-zinc-950 hover:bg-zinc-50/60"
                        }`}
                      >
                        <Icon className="w-4 h-4 select-none" />
                        {link.title}
                      </button>
                    )
                  })}
                  
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentUser(null)
                      router.push("/")
                    }}
                    className="w-full flex items-center gap-3.5 px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider text-zinc-500 hover:text-red-600 hover:bg-red-50/40 transition-all select-none rounded-xl mt-2"
                  >
                    <LogOut className="w-4 h-4 select-none" /> Logout
                  </button>
                </div>
              </div>

              {/* Bottom security lock */}
              <div className="p-4 bg-zinc-50/60 border border-[#F4F4F6] rounded-xl flex items-center gap-3 select-none">
                <Shield className="w-5 h-5 text-[#C9A646] select-none" />
                <div>
                  <h5 className="text-[10px] font-sans font-black text-zinc-800 uppercase tracking-wider select-none leading-none">
                    100% Secure
                  </h5>
                  <p className="text-[9px] font-sans font-bold text-zinc-400 select-none mt-0.5 leading-none">
                    Your data is safe with us
                  </p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Page Layout Wrapper */}
      <div className="flex-1 flex flex-col lg:flex-row relative overflow-hidden select-none">
        
        {/* 🧭 GLOBAL LEFT SIDEBAR - Only on non-home pages */}
        {activeTab !== "home" && (
          <aside className="hidden lg:flex lg:flex-col lg:w-72 bg-white border-r border-[#EAEAEA] p-6 justify-between select-none">
            <div className="space-y-1.5 select-none">
              {[
                { id: "profile", title: "Profile", icon: User },
                { id: "custom_design", title: "Custom Design", icon: PlusCircle },
                { id: "my_orders", title: "My Orders", icon: Package },
                { id: "track_order", title: "Track Order", icon: MapPin },
                { id: "notifications", title: "Notifications", icon: Bell },
                { id: "payment", title: "Payment & WhatsApp", icon: Phone },
                { id: "address_book", title: "Address Book", icon: BookOpen },
                { id: "help_support", title: "Help & Support", icon: Headphones },
              ].map((link) => {
                const Icon = link.icon
                const isActive = activeTab === link.id
                return (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => setActiveTab(link.id as any)}
                    className={`w-full flex items-center gap-3.5 px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider transition-all select-none rounded-xl ${
                      isActive
                        ? "bg-[#C9A646]/10 text-[#C9A646] border-l-4 border-[#C9A646] font-black"
                        : "text-zinc-500 hover:text-zinc-950 hover:bg-zinc-50/60"
                    }`}
                  >
                    <Icon className="w-4 h-4 select-none" />
                    {link.title}
                  </button>
                )
              })}
              <button
                type="button"
                onClick={() => {
                  setCurrentUser(null)
                  router.push("/")
                }}
                className="w-full flex items-center gap-3.5 px-4 py-3 text-xs font-sans font-bold uppercase tracking-wider text-zinc-500 hover:text-red-600 hover:bg-red-50/40 transition-all select-none rounded-xl mt-2"
              >
                <LogOut className="w-4 h-4 select-none" /> Logout
              </button>
            </div>

            {/* Flat Sidebar Bottom Information Banner */}
            <div className="p-4 bg-zinc-50/50 border border-[#EAEAEA] rounded-xl flex items-center gap-3 select-none mt-6">
              <Shield className="w-5 h-5 text-[#C9A646] select-none" />
              <div>
                <h5 className="text-[10px] font-sans font-black text-zinc-800 uppercase tracking-wider select-none leading-none">
                  100% Secure
                </h5>
                <p className="text-[9px] font-sans font-bold text-zinc-400 select-none mt-0.5 leading-none">
                  Your data is safe with us
                </p>
              </div>
            </div>
          </aside>
        )}

        {/* 📄 PAGE CONTENT: Main Area */}
        <main className={`flex-1 overflow-y-auto max-h-[calc(100vh-120px)] select-none bg-white ${activeTab === "home" ? "" : "p-8 md:p-10"}`}>
          
          {/* ======================= PAGE 1: HOME ======================= */}
          {activeTab === "home" && (
            <div className="select-none flex flex-col">
              
              {/* 1. Hero Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center p-8 md:p-14 bg-gradient-to-br from-zinc-50/60 via-white to-zinc-50/30 border-b border-[#EAEAEA] select-none min-h-[460px]">
                <div className="space-y-6 max-w-xl select-none">
                  <div>
                    <span className="text-[10px] font-sans font-bold tracking-widest text-[#C9A646] uppercase select-none block mb-1">
                      Bespoke Gold Manufacturing
                    </span>
                    <h1 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-zinc-950 select-none leading-[1.12]">
                      Bring Your <br />
                      <span className="text-[#C9A646]">Gold Design to Life</span>
                    </h1>
                  </div>
                  <p className="text-xs font-sans font-medium text-zinc-500 select-none max-w-md leading-relaxed">
                    Upload your design, share your requirements and we'll craft it with perfection.
                  </p>
                  <div className="flex flex-wrap gap-3.5 select-none pt-2">
                    <button
                      onClick={() => setActiveTab("custom_design")}
                      className="px-6 py-3.5 bg-[#C9A646] hover:bg-[#B3933C] text-white rounded-xl font-sans font-black uppercase tracking-wider text-xs transition-all select-none flex items-center gap-2.5 shadow-[0_4px_14px_rgba(201,166,70,0.2)]"
                    >
                      <UploadCloud className="w-4 h-4 select-none" /> Upload Custom Design
                    </button>
                    <button
                      onClick={() => setActiveTab("track_order")}
                      className="px-6 py-3.5 border border-[#EAEAEA] bg-white text-zinc-800 hover:bg-zinc-50 hover:border-zinc-300 rounded-xl font-sans font-black uppercase tracking-wider text-xs transition-all select-none flex items-center gap-2.5"
                    >
                      <Clipboard className="w-4 h-4 select-none" /> Track Your Order
                    </button>
                  </div>

                  {/* 3 feature icons */}
                  <div className="flex flex-wrap items-center gap-6 select-none pt-4">
                    <div className="flex items-center gap-3 select-none">
                      <div className="w-10 h-10 bg-[#C9A646]/10 text-[#C9A646] flex items-center justify-center rounded-xl">
                        <Shield className="w-4.5 h-4.5 select-none" />
                      </div>
                      <div className="leading-none">
                        <h4 className="text-[10px] font-sans font-black text-zinc-900 uppercase tracking-wider select-none">
                          100% Secure
                        </h4>
                        <span className="text-[9px] font-sans text-zinc-400 font-bold select-none leading-none block mt-0.5">
                          Your data is safe with us
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 select-none">
                      <div className="w-10 h-10 bg-[#C9A646]/10 text-[#C9A646] flex items-center justify-center rounded-xl">
                        <Award className="w-4.5 h-4.5 select-none" />
                      </div>
                      <div className="leading-none">
                        <h4 className="text-[10px] font-sans font-black text-zinc-900 uppercase tracking-wider select-none">
                          Premium Quality
                        </h4>
                        <span className="text-[9px] font-sans text-zinc-400 font-bold select-none leading-none block mt-0.5">
                          Best purity gold guaranteed
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 select-none">
                      <div className="w-10 h-10 bg-[#C9A646]/10 text-[#C9A646] flex items-center justify-center rounded-xl">
                        <Headphones className="w-4.5 h-4.5 select-none" />
                      </div>
                      <div className="leading-none">
                        <h4 className="text-[10px] font-sans font-black text-zinc-900 uppercase tracking-wider select-none">
                          24/7 Support
                        </h4>
                        <span className="text-[9px] font-sans text-zinc-400 font-bold select-none leading-none block mt-0.5">
                          We're here to help you
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side Luxury Gold Necklace */}
                <div className="relative select-none h-[350px] lg:h-[400px] border border-[#C9A646]/20 overflow-hidden bg-white/40 backdrop-blur rounded-2xl flex items-center justify-center group shadow-[0_12px_40px_rgba(0,0,0,0.03)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent z-10 pointer-events-none" />
                  <img
                    src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=650&q=80"
                    alt="Aurelius Gold Necklace"
                    className="w-full h-full object-cover transform hover:scale-105 transition duration-1000 ease-out select-none"
                  />
                </div>
              </div>

              {/* 2. Featured Designs cards */}
              <div className="p-8 md:p-14 select-none space-y-7 bg-white">
                <div className="flex justify-between items-center select-none">
                  <div>
                    <h3 className="text-xl font-sans font-black text-zinc-950 tracking-tight select-none">
                      Featured Designs
                    </h3>
                    <p className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider select-none mt-1">
                      Exquisite high-value artisanal collections
                    </p>
                  </div>
                  <button className="text-[11px] font-sans font-black uppercase text-[#C9A646] hover:text-[#B3933C] flex items-center gap-1.5 transition-all select-none tracking-widest">
                    View All <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Grid of exact 6 cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5 select-none">
                  {featuredDesigns.map((card, i) => (
                    <div key={i} className="bg-white border border-[#EAEAEA] rounded-2xl overflow-hidden hover:border-[#C9A646]/30 transition-all select-none flex flex-col justify-between group cursor-pointer h-72 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
                      <div className="w-full h-40 bg-zinc-50 border-b border-[#EAEAEA] overflow-hidden select-none relative">
                        <img src={card.image} alt={card.title} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-out select-none" />
                      </div>
                      <div className="p-4 flex flex-col justify-between flex-1 select-none">
                        <div>
                          <h4 className="text-xs font-sans font-bold text-zinc-950 truncate select-none leading-none">
                            {card.title}
                          </h4>
                          <span className="text-[9px] font-sans text-zinc-400 font-bold uppercase tracking-wider select-none leading-none block mt-1.5">
                            {card.purity}
                          </span>
                        </div>
                        <div className="flex items-center justify-between border-t border-[#EAEAEA]/80 pt-2.5 mt-auto select-none">
                          <span className="text-xs font-sans font-black text-zinc-950 select-none">
                            {card.price}
                          </span>
                          <button className="w-7 h-7 bg-zinc-50 hover:bg-[#C9A646]/10 border border-[#EAEAEA] hover:border-[#C9A646]/30 rounded-xl flex items-center justify-center text-[#C9A646] transition-all select-none">
                            <ChevronRight className="w-3.5 h-3.5 select-none" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. How It Works Row Section */}
              <div className="p-8 md:p-14 bg-zinc-50/30 border-t border-[#EAEAEA] select-none space-y-10">
                <div className="text-center select-none">
                  <h3 className="text-xl font-sans font-black text-zinc-950 tracking-tight select-none">
                    How It Works
                  </h3>
                  <p className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider select-none mt-1">
                    Simplified high-end operational flow
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 select-none max-w-5xl mx-auto items-center">
                  {[
                    { num: "1", title: "Upload Design", icon: UploadCloud, desc: "Upload your design images and details" },
                    { num: "2", title: "Submit Order", icon: Clipboard, desc: "Provide requirements and submit your order" },
                    { num: "3", title: "We Craft It", icon: Settings, desc: "Our team will craft your design with perfection" },
                    { num: "4", title: "Delivered to You", icon: Truck, desc: "Get your order delivered safely to your doorstep" }
                  ].map((step, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center select-none relative group">
                      <div className="w-16 h-16 bg-white border border-[#EAEAEA] group-hover:border-[#C9A646]/30 rounded-full flex items-center justify-center shadow-sm text-zinc-800 group-hover:text-[#C9A646] transition-all relative z-10">
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#C9A646] text-white text-[9px] font-black rounded-full flex items-center justify-center font-sans border-2 border-white select-none">
                          {step.num}
                        </span>
                        <step.icon className="w-6 h-6 select-none" />
                      </div>
                      <h4 className="text-xs font-sans font-bold text-zinc-950 uppercase tracking-wide mt-4 select-none leading-none">
                        {step.title}
                      </h4>
                      <p className="text-[9px] font-sans font-medium text-zinc-500 mt-1.5 select-none leading-relaxed max-w-[150px]">
                        {step.desc}
                      </p>
                      {idx < 3 && (
                        <div className="hidden md:block absolute top-8 left-[calc(50%+45px)] w-full border-t border-dashed border-[#EAEAEA] select-none" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ======================= PAGE 2: PROFILE ======================= */}
          {activeTab === "profile" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 select-none">
              
              {/* Profile Main Header Row */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#F4F4F6] pb-6 select-none">
                <div>
                  <h1 className="text-2xl font-sans font-black text-zinc-950 tracking-tight select-none">
                    My Profile
                  </h1>
                  <p className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider select-none mt-1">
                    Manage your personal information and preferences.
                  </p>
                </div>
                {/* Informative info box */}
                <div className="p-3.5 bg-[#C9A646]/5 border border-[#C9A646]/20 rounded-xl text-[#C9A646] flex items-center gap-3 text-xs max-w-sm select-none">
                  <Info className="w-5 h-5 flex-shrink-0 select-none text-[#C9A646]" />
                  <span className="text-[10px] font-sans font-bold select-none leading-normal">
                    Your information will be auto-filled in order forms for a faster experience.
                  </span>
                </div>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-7">
                {/* Personal Profile Row Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 select-none items-start">
                  
                  {/* Left Column Profile Photo Card */}
                  <Card className="flex flex-col items-center justify-center space-y-6 select-none shadow-premium min-h-[350px]">
                    <div className="w-full">
                      <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none mb-1 select-none text-left">
                        Profile Photo
                      </h3>
                      <p className="text-[10px] text-zinc-400 font-sans mt-1">Your avatar for order communications.</p>
                    </div>

                    <div className="relative w-36 h-36 border border-zinc-100 rounded-full overflow-hidden flex items-center justify-center bg-zinc-50/50 group select-none shadow-inner">
                      {photoUrl ? (
                        <img src={photoUrl} alt="User Avatar" className="w-full h-full object-cover select-none" />
                      ) : (
                        <span className="font-sans font-black text-2xl text-zinc-400 uppercase select-none">AD</span>
                      )}
                      <button type="button" className="absolute bottom-1 right-1 bg-gradient-to-r from-[#D4AF37] to-[#AA8632] hover:brightness-105 text-white p-2.5 rounded-full border border-white flex items-center justify-center transition-all select-none shadow">
                        <PlusCircle className="w-4 h-4 select-none" />
                      </button>
                    </div>

                    <div className="text-center select-none space-y-2.5 w-full flex flex-col items-center">
                      <Button type="button" variant="outline" size="sm" className="h-9 gap-2">
                        <UploadCloud className="w-3.5 h-3.5 select-none" /> Upload New Photo
                      </Button>
                      <p className="text-[9px] font-sans font-bold text-zinc-400 select-none uppercase tracking-wider">
                        JPG, PNG or WebP. Max size 5MB.
                      </p>
                    </div>
                  </Card>

                  {/* Right Column Form Fields */}
                  <Card className="lg:col-span-2 space-y-6 select-none shadow-premium">
                    <div>
                      <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none mb-1 select-none">
                        Personal Information
                      </h3>
                      <p className="text-[10px] text-zinc-400 font-sans mt-1">Provide your verified business credentials.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Full Name *
                        </label>
                        <Input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Phone Number *
                        </label>
                        <Input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Shop Name *
                        </label>
                        <Input type="text" value={shopName} onChange={(e) => setShopName(e.target.value)} />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none flex items-center justify-between">
                          Alternate Phone <span className="text-[8px] font-sans font-medium lowercase italic text-zinc-300">(Optional)</span>
                        </label>
                        <Input type="text" value={alternatePhone} onChange={(e) => setAlternatePhone(e.target.value)} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Email Address *
                        </label>
                        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none flex items-center justify-between">
                          GST Number <span className="text-[8px] font-sans font-medium lowercase italic text-zinc-300">(Optional)</span>
                        </label>
                        <Input type="text" value={gstNumber} onChange={(e) => setGstNumber(e.target.value)} />
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Address Management Card */}
                <Card className="space-y-6 select-none shadow-premium">
                  <div>
                    <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none mb-1 select-none">
                      Address Information
                    </h3>
                    <p className="text-[10px] text-zinc-400 font-sans mt-1">Configure your default shipping and dispatch warehouse.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                        Address Line 1 *
                      </label>
                      <Input type="text" value={addressLine1} onChange={(e) => setAddressLine1(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none flex items-center justify-between">
                        Address Line 2 <span className="text-[8px] font-sans font-medium lowercase italic text-zinc-300">(Optional)</span>
                      </label>
                      <Input type="text" value={addressLine2} onChange={(e) => setAddressLine2(e.target.value)} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                        City *
                      </label>
                      <Input type="text" value={city} onChange={(e) => setCity(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                        State *
                      </label>
                      <Select value={stateRegion} onChange={(e) => setStateRegion(e.target.value)}>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Gujarat">Gujarat</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                        PIN Code *
                      </label>
                      <Input type="text" value={pinCode} onChange={(e) => setPinCode(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                        Country *
                      </label>
                      <Select value={country} onChange={(e) => setCountry(e.target.value)}>
                        <option value="India">India</option>
                        <option value="United Arab Emirates">UAE</option>
                        <option value="Singapore">Singapore</option>
                      </Select>
                    </div>
                  </div>
                </Card>

                {/* Submit Actions Row */}
                <div className="flex justify-end gap-4.5 select-none pt-2">
                  <Button type="button" variant="outline" size="lg" onClick={() => setActiveTab("home")}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="gold" size="lg" className="gap-2 select-none shadow-[0_4px_14px_rgba(201,166,70,0.2)]">
                    <CheckCircle className="w-4 h-4 select-none" /> Save Changes
                  </Button>
                </div>
              </form>
            </motion.div>
          )}

          {/* ======================= PAGE 3: CUSTOM DESIGN PAGE ======================= */}
          {activeTab === "custom_design" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 select-none max-w-7xl mx-auto">
              
              {/* Compact Onboarding Hero / Intro Section */}
              <div className="border-b border-[#F4F4F6] pb-5 select-none">
                <span className="text-[10px] font-sans font-black tracking-widest text-[#C9A646] uppercase select-none block mb-1">
                  Bespoke Commissions
                </span>
                <h1 className="text-xl sm:text-2xl font-sans font-black text-zinc-950 tracking-tight select-none leading-none">
                  Create Custom Design Order
                </h1>
                <p className="text-[10px] sm:text-xs font-sans text-zinc-400 font-medium select-none mt-1.5 leading-none">
                  Upload your custom drawings, specify gold purity metrics, and submit your requirements.
                </p>
              </div>

              <form onSubmit={handleCreateOrder} className="space-y-6">
                
                {/* Responsive 2-column grid: on mobile stacks sequentially in DOM order (1 -> 2 -> 3 -> 4) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
                  
                  {/* Card 1: Upload Design Images */}
                  <div className="order-1 lg:order-1 select-none">
                    <Card className="p-6 md:p-8 flex flex-col justify-between min-h-[380px] shadow-premium bg-white border border-[#F4F4F6] rounded-[20px] transition-all hover:shadow-[0_16px_36px_rgba(0,0,0,0.05)]">
                      <div>
                        <div className="flex items-center gap-3 mb-5">
                          <div className="w-8 h-8 rounded-xl bg-gold-50 border border-[#C9A646]/20 flex items-center justify-center text-[#C9A646] font-bold text-xs select-none">
                            1
                          </div>
                          <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none select-none">
                            UPLOAD DESIGN IMAGES
                          </h3>
                        </div>
                        
                        <div className="relative border-2 border-dashed border-[#C9A646]/30 hover:border-[#C9A646]/60 rounded-2xl bg-gold-50/5 p-8 flex flex-col items-center justify-center text-center space-y-4 cursor-pointer transition-all duration-300 min-h-[180px] group">
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            className="absolute inset-0 opacity-0 cursor-pointer select-none z-10"
                            onChange={(e) => {
                              if (e.target.files && e.target.files.length > 0) {
                                const urls: string[] = []
                                for (let i = 0; i < e.target.files.length; i++) {
                                  urls.push(URL.createObjectURL(e.target.files[i]))
                                }
                                setOrderImages([...orderImages, ...urls])
                              }
                            }}
                          />
                          <div className="w-14 h-14 bg-gold-50 border border-[#C9A646]/10 text-[#C9A646] flex items-center justify-center rounded-2xl group-hover:scale-105 transition-transform duration-300 shadow-sm">
                            <UploadCloud className="w-6.5 h-6.5 select-none" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs sm:text-sm font-sans font-black text-zinc-900 select-none">
                              Drag & drop your images here <span className="text-zinc-400 font-sans font-medium">or</span> <span className="text-[#C9A646] hover:underline">Choose Files</span>
                            </p>
                            <p className="text-[9.5px] font-sans font-bold text-zinc-400 uppercase tracking-wider select-none leading-relaxed max-w-[320px] mx-auto">
                              JPG, PNG or WEBP. Max size 10MB per file. Up to 10 images.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Horizontal scrollbar preview row for mobile/desktop layout compatibility */}
                      {orderImages.length > 0 && (
                        <div className="space-y-2.5 mt-5">
                          <h4 className="text-[9.5px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none block leading-none">
                            Uploaded Images ({orderImages.length}/10)
                          </h4>
                          <div className="flex gap-3 overflow-x-auto pb-1.5 scrollbar-thin select-none snap-x">
                            {orderImages.map((src, idx) => (
                              <div key={idx} className="w-18 h-18 sm:w-20 sm:h-20 border border-zinc-100 rounded-[14px] overflow-hidden bg-zinc-50 relative group flex-shrink-0 snap-start flex items-center justify-center shadow-sm">
                                <img src={src} alt="Reference Preview" className="w-full h-full object-cover select-none" />
                                <button
                                  type="button"
                                  onClick={() => removeUploadedImage(idx)}
                                  className="absolute top-1 right-1 bg-zinc-950/70 hover:bg-red-600 text-white p-1 rounded-full transition-colors duration-200 flex items-center justify-center h-5 w-5 select-none shadow"
                                >
                                  <X className="w-2.5 h-2.5 select-none" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </Card>
                  </div>

                  {/* Card 2: Product Details Specs */}
                  <div className="order-2 lg:order-2 select-none">
                    <Card className="p-6 md:p-8 flex flex-col justify-between min-h-[380px] shadow-premium bg-white border border-[#F4F4F6] rounded-[20px] transition-all hover:shadow-[0_16px_36px_rgba(0,0,0,0.05)]">
                      <div className="space-y-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-gold-50 border border-[#C9A646]/20 flex items-center justify-center text-[#C9A646] font-bold text-xs select-none">
                            2
                          </div>
                          <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none select-none">
                            PRODUCT DETAILS
                          </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                              Jewellery Type *
                            </label>
                            <Select value={jewelleryType} onChange={(e) => setJewelleryType(e.target.value)}>
                              <option value="Necklace">Necklace</option>
                              <option value="Bangles">Bangles</option>
                              <option value="Pendant">Pendant</option>
                              <option value="Ring">Ring</option>
                              <option value="Earrings">Earrings</option>
                              <option value="Chain">Chain</option>
                            </Select>
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                              Weight (Approx) *
                            </label>
                            <div className="relative">
                              <Input type="text" value={weight} onChange={(e) => setWeight(e.target.value)} className="pr-14" />
                              <span className="absolute top-1/2 -translate-y-1/2 right-3.5 text-[10px] font-sans font-bold text-zinc-400 uppercase select-none">grams</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                              Melting *
                            </label>
                            <Select value={melting} onChange={(e) => setMelting(e.target.value)}>
                              <option value="916">916</option>
                              <option value="750">750</option>
                              <option value="585">585</option>
                              <option value="999">999</option>
                            </Select>
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                              Size (if applicable)
                            </label>
                            <Input type="text" value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g. 18 inch, 2.4" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                            Description / Special Instructions
                          </label>
                          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide gold specs, gemstone settings, or design modifications..." className="min-h-[96px] resize-none" maxLength={500} />
                          <div className="flex justify-between items-center text-[9px] font-sans font-bold text-zinc-400 uppercase tracking-wider leading-none">
                            <span>Be descriptive for best results</span>
                            <span>{description.length}/500</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Card 3: Record Audio Voice Memos */}
                  <div className="order-3 lg:order-3 select-none">
                    <Card className="p-6 md:p-8 flex flex-col justify-between shadow-premium bg-white border border-[#F4F4F6] rounded-[20px] transition-all hover:shadow-[0_16px_36px_rgba(0,0,0,0.05)] h-full">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center select-none">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-xl bg-gold-50 border border-[#C9A646]/20 flex items-center justify-center text-[#C9A646] font-bold text-xs select-none">
                              3
                            </div>
                            <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none select-none">
                              RECORD AUDIO <span className="text-[9px] font-sans font-bold lowercase italic text-zinc-400">(optional)</span>
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveTab("record_audio")}
                            className="text-[9.5px] font-sans font-black text-[#C9A646] uppercase hover:text-[#B3933C] transition-all select-none tracking-widest bg-gold-50/50 border border-[#C9A646]/20 px-3 py-1.5 rounded-xl hover:bg-gold-50"
                          >
                            Advanced Recorder &gt;
                          </button>
                        </div>
                        <p className="text-[10px] font-sans font-medium text-zinc-400 select-none leading-normal">
                          Explain your bespoke jewelry instructions or gold purity requirements. Only operational managers have access.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                          <button
                            type="button"
                            onClick={isRecording ? stopSimulatedRecording : startSimulatedRecording}
                            className={`w-14 h-14 border transition-all duration-300 rounded-full flex items-center justify-center select-none flex-shrink-0 cursor-pointer shadow-sm ${
                              isRecording
                                ? "bg-red-500 border-red-400 hover:bg-red-600 animate-pulse text-white scale-105"
                                : "bg-gold-50 border border-[#C9A646]/30 text-[#C9A646] hover:bg-gold-100/50"
                            }`}
                          >
                            <Mic className="w-6 h-6 select-none" />
                          </button>
                          
                          <div className="w-full bg-[#FCFCFD] border border-zinc-200 rounded-xl px-4 h-14 flex items-center justify-between font-sans text-xs select-none shadow-inner">
                            {isRecording ? (
                              <div className="flex items-center gap-2 select-none text-red-500 font-bold">
                                <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse select-none animate-duration-500" />
                                <span className="text-[10px] sm:text-xs">Recording... {formatSeconds(recordingSeconds)}</span>
                                
                                {/* Audio Waveform visualization block */}
                                <div className="flex items-end gap-0.5 h-5 ml-1">
                                  {[3, 7, 5, 8, 4, 9, 6, 2, 7, 5, 8, 3].map((h, i) => (
                                    <span key={i} className="w-[1.5px] bg-red-400 rounded-full animate-pulse" style={{ height: `${h * 1.8}px` }} />
                                  ))}
                                </div>
                              </div>
                            ) : recordedAudioFile ? (
                              <div className="flex items-center justify-between w-full select-none">
                                <div className="flex items-center gap-2 select-none truncate">
                                  <FileText className="w-4 h-4 text-[#C9A646] select-none" />
                                  <span className="text-zinc-800 font-sans font-bold text-xs truncate max-w-[120px]">
                                    {recordedAudioFile.name}
                                  </span>
                                  <span className="text-[9px] text-zinc-400 font-sans font-bold uppercase select-none">
                                    {recordedAudioFile.duration} • {recordedAudioFile.size}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRecordedAudioFile(null)
                                    setAudioUrl("")
                                  }}
                                  className="text-zinc-400 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded-lg"
                                >
                                  <Trash className="w-4 h-4 select-none" />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-3 select-none text-zinc-400 w-full justify-between">
                                <span className="font-medium text-[10px] sm:text-xs">00:00 / 01:20</span>
                                
                                {/* Visual Waveform (static when not recording/playing) */}
                                <div className="hidden sm:flex items-center gap-[3px] h-3 mx-2">
                                  {[3, 4, 3, 5, 2, 4, 3, 4, 3, 2, 4, 3, 4, 3, 5, 2, 3].map((h, i) => (
                                    <span key={i} className="w-[1.5px] bg-zinc-200 rounded-full" style={{ height: `${h * 2}px` }} />
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            <div className="flex items-center gap-2 select-none flex-shrink-0">
                              <button type="button" className="text-[9.5px] font-sans font-black uppercase text-zinc-400 hover:text-zinc-700 transition-all select-none">Reset</button>
                              <span className="text-zinc-200 select-none">|</span>
                              <button type="button" className="text-[9.5px] font-sans font-black uppercase text-zinc-400 hover:text-zinc-700 transition-all select-none">Preview</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Card 4: Customer Information */}
                  <div className="order-4 lg:order-4 select-none">
                    <Card className="p-6 md:p-8 flex flex-col justify-between shadow-premium bg-white border border-[#F4F4F6] rounded-[20px] transition-all hover:shadow-[0_16px_36px_rgba(0,0,0,0.05)]">
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-xl bg-gold-50 border border-[#C9A646]/20 flex items-center justify-center text-[#C9A646] font-bold text-xs select-none">
                              4
                            </div>
                            <div className="leading-none">
                              <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none select-none">
                                CUSTOMER INFORMATION
                              </h3>
                              <span className="text-[8.5px] font-sans font-bold text-[#C9A646] uppercase block mt-1.5 select-none tracking-wider">
                                Auto-filled from Profile
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[9.5px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">Full Name</label>
                            <Input type="text" value={fullName} disabled className="bg-zinc-50 border-[#EAEAEA] text-zinc-500 cursor-not-allowed font-medium shadow-none" />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[9.5px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">Phone Number</label>
                            <Input type="text" value={phone} disabled className="bg-zinc-50 border-[#EAEAEA] text-zinc-500 cursor-not-allowed font-medium shadow-none" />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[9.5px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">Shop Name</label>
                            <Input type="text" value={shopName} disabled className="bg-zinc-50 border-[#EAEAEA] text-zinc-500 cursor-not-allowed font-medium shadow-none" />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[9.5px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">Email Address</label>
                            <Input type="email" value={email} disabled className="bg-zinc-50 border-[#EAEAEA] text-zinc-500 cursor-not-allowed font-medium shadow-none" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[9.5px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">Address</label>
                          <Input type="text" value={`${addressLine1}, ${city}, ${stateRegion}`} disabled className="bg-zinc-50 border-[#EAEAEA] text-zinc-500 cursor-not-allowed font-medium shadow-none" />
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Card 5: Order Summary Card (New Addition) */}
                  <div className="order-5 lg:col-span-2 select-none">
                    <Card className="p-6 md:p-8 shadow-premium bg-white border border-[#F4F4F6] rounded-[20px] transition-all hover:shadow-[0_16px_36px_rgba(0,0,0,0.05)]">
                      <div className="space-y-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-gold-50 border border-[#C9A646]/20 flex items-center justify-center text-[#C9A646] font-bold text-xs select-none">
                            <Clipboard className="w-4 h-4" />
                          </div>
                          <div className="leading-none">
                            <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none select-none">
                              ORDER SUMMARY & REVIEW
                            </h3>
                            <span className="text-[9px] font-sans font-bold text-zinc-400 uppercase block mt-1.5 select-none tracking-wider">
                              Please double-check all gold specifications and designs before submitting.
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 select-none pt-1">
                          <div className="p-3.5 bg-[#FCFCFD] border border-zinc-100 rounded-xl leading-none flex flex-col justify-between h-14 shadow-sm">
                            <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 block leading-none">
                              Jewellery Type
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800 block leading-none mt-1">
                              {jewelleryType || "Necklace"}
                            </span>
                          </div>
                          <div className="p-3.5 bg-[#FCFCFD] border border-zinc-100 rounded-xl leading-none flex flex-col justify-between h-14 shadow-sm">
                            <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 block leading-none">
                              Weight (Approx)
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800 block leading-none mt-1">
                              {weight ? `${weight} grams` : "0.000 grams"}
                            </span>
                          </div>
                          <div className="p-3.5 bg-[#FCFCFD] border border-zinc-100 rounded-xl leading-none flex flex-col justify-between h-14 shadow-sm">
                            <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 block leading-none">
                              Melting / Purity
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800 block leading-none mt-1">
                              {melting || "916"} K Purity
                            </span>
                          </div>
                          <div className="p-3.5 bg-[#FCFCFD] border border-zinc-100 rounded-xl leading-none flex flex-col justify-between h-14 shadow-sm">
                            <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 block leading-none">
                              Size
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800 block leading-none mt-1">
                              {size || "Standard"}
                            </span>
                          </div>
                          <div className="p-3.5 bg-[#FCFCFD] border border-zinc-100 rounded-xl leading-none flex flex-col justify-between h-14 shadow-sm">
                            <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 block leading-none">
                              Uploaded Images
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800 block leading-none mt-1">
                              {orderImages.length} of 10
                            </span>
                          </div>
                          <div className="p-3.5 bg-[#FCFCFD] border border-zinc-100 rounded-xl leading-none flex flex-col justify-between h-14 shadow-sm">
                            <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 block leading-none">
                              Audio Memo
                            </span>
                            <span className={`text-[10px] font-sans font-bold uppercase tracking-wider block mt-1 leading-none ${recordedAudioFile ? "text-[#C9A646]" : "text-zinc-400"}`}>
                              {recordedAudioFile ? "Attached" : "No Audio"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Card 6: Security & Trust Cards (Hallmarked, Insured, etc.) */}
                  <div className="order-6 lg:col-span-2 select-none">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 select-none">
                      <div className="p-4 bg-white border border-[#F4F4F6] rounded-[18px] shadow-sm flex items-center gap-3.5 hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 bg-gold-50 text-[#C9A646] rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-[#C9A646]/10">
                          <Shield className="w-5 h-5" />
                        </div>
                        <div className="leading-none">
                          <h4 className="text-[10px] font-sans font-black text-zinc-800 uppercase tracking-widest">
                            100% SECURE
                          </h4>
                          <span className="text-[8.5px] font-sans font-bold text-zinc-400 block mt-1 leading-none">
                            Encrypted pipeline
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-white border border-[#F4F4F6] rounded-[18px] shadow-sm flex items-center gap-3.5 hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 bg-gold-50 text-[#C9A646] rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-[#C9A646]/10">
                          <Award className="w-5 h-5" />
                        </div>
                        <div className="leading-none">
                          <h4 className="text-[10px] font-sans font-black text-zinc-800 uppercase tracking-widest">
                            HALLMARKED GOLD
                          </h4>
                          <span className="text-[8.5px] font-sans font-bold text-zinc-400 block mt-1 leading-none">
                            Certified authentic
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-[#F4F4F6] rounded-[18px] shadow-sm flex items-center gap-3.5 hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 bg-gold-50 text-[#C9A646] rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-[#C9A646]/10">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div className="leading-none">
                          <h4 className="text-[10px] font-sans font-black text-zinc-800 uppercase tracking-widest">
                            SECURE PAYMENTS
                          </h4>
                          <span className="text-[8.5px] font-sans font-bold text-zinc-400 block mt-1 leading-none">
                            Safe transaction
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-[#F4F4F6] rounded-[18px] shadow-sm flex items-center gap-3.5 hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 bg-gold-50 text-[#C9A646] rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-[#C9A646]/10">
                          <Truck className="w-5 h-5" />
                        </div>
                        <div className="leading-none">
                          <h4 className="text-[10px] font-sans font-black text-zinc-800 uppercase tracking-widest">
                            INSURED DELIVERY
                          </h4>
                          <span className="text-[8.5px] font-sans font-bold text-zinc-400 block mt-1 leading-none">
                            Fully trackable
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Submitting Actions Row: Sticky Bottom action bar on mobile, standard layout on desktop */}
                <div className="flex justify-between items-center bg-white border-t border-[#F4F4F6] lg:border-t-0 p-4 lg:p-0 fixed lg:static bottom-0 left-0 right-0 z-30 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] lg:shadow-none flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("home")}
                    className="flex-1 lg:flex-none px-5 py-3 border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 font-sans font-black uppercase text-[10px] tracking-wider rounded-xl transition-all h-12 leading-none flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    Cancel Order
                  </button>
                  <div className="flex-1 lg:flex-none flex flex-col items-stretch lg:items-end gap-1.5 select-none">
                    <button
                      type="submit"
                      className="w-full lg:w-fit px-8 py-3 bg-gradient-to-r from-[#D4AF37] via-[#C9A646] to-[#AA8632] hover:brightness-105 text-white font-sans font-black uppercase text-[10px] sm:text-[11px] tracking-wider rounded-xl transition-all h-12 select-none shadow-[0_4px_14px_rgba(201,166,70,0.25)] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Submit Commission</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="hidden lg:flex text-[8.5px] font-sans font-bold text-zinc-400 items-center gap-1 uppercase select-none leading-none">
                      <Shield className="w-3.5 h-3.5 text-[#C9A646]" /> Your order is secured and encrypted
                    </span>
                  </div>
                </div>
                
                {/* Spacer so the mobile sticky bottom doesn't cover elements */}
                <div className="h-20 lg:hidden" />

              </form>
            </motion.div>
          )}

          {/* ======================= PAGE 3 (SUBPAGE): ADVANCED RECORD AUDIO ======================= */}
          {activeTab === "record_audio" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 select-none max-w-4xl">
              
              {/* Back breadcrumb */}
              <button
                onClick={() => setActiveTab("custom_design")}
                className="px-4 py-2 border border-[#EAEAEA] bg-white hover:bg-zinc-50 text-zinc-700 rounded-xl font-sans font-black uppercase tracking-wider text-[10px] transition-all select-none flex items-center gap-2 mb-2 leading-none w-fit"
              >
                &lt; Back to Custom Design
              </button>

              <div className="border-b border-[#EAEAEA] pb-4 flex items-center gap-3.5 select-none leading-none">
                <div className="w-10 h-10 bg-[#C9A646]/10 text-[#C9A646] flex items-center justify-center rounded-xl">
                  <Mic className="w-5.5 h-5.5 select-none" />
                </div>
                <div>
                  <h1 className="text-xl font-sans font-black text-zinc-950 tracking-tight select-none">
                    Record Audio
                  </h1>
                  <p className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider select-none mt-1">
                    Record a voice note to explain your design in detail. Only admin will be able to access this audio.
                  </p>
                </div>
              </div>

              {/* Advanced audio recorder widget setup */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 select-none items-start">
                
                {/* Left Column interactive controls */}
                <div className="lg:col-span-2 bg-white border border-[#EAEAEA] rounded-2xl p-8 flex flex-col items-center justify-center space-y-7 select-none shadow-[0_1px_3px_0_rgba(0,0,0,0.01)] min-h-[340px]">
                  <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none self-start select-none">
                    Audio Recorder
                  </h3>
                  
                  {/* Visual Golden Microphone setup */}
                  <div className="relative select-none flex flex-col items-center">
                    <button
                      onClick={isRecording ? stopSimulatedRecording : startSimulatedRecording}
                      className={`w-28 h-28 border rounded-full flex items-center justify-center select-none shadow-md transition duration-500 ease-out ${
                        isRecording
                          ? "bg-red-500 border-red-400 hover:bg-red-600 animate-pulse text-white scale-110"
                          : "bg-[#C9A646]/10 text-[#C9A646] border-[#C9A646]/20 hover:bg-[#C9A646]/20 scale-100 hover:scale-105"
                      }`}
                    >
                      <Mic className="w-10 h-10 select-none" />
                    </button>
                  </div>
                  <div className="text-center select-none">
                    <h5 className="text-lg font-sans font-black text-zinc-800 leading-none select-none">
                      {isRecording ? formatSeconds(recordingSeconds) : recordedAudioFile ? recordedAudioFile.duration : "00:00"}
                    </h5>
                    <p className="text-[9px] font-sans font-bold text-zinc-400 uppercase tracking-widest mt-1.5 select-none">
                      {isRecording ? "Transcribing voice notes..." : "Click the microphone button to start recording"}
                    </p>
                  </div>

                  {/* Audio recorder actions row */}
                  <div className="flex items-center gap-3 select-none w-full max-w-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setRecordedAudioFile(null)
                        setAudioUrl("")
                      }}
                      className="flex-1 px-4 py-2 bg-white border border-[#EAEAEA] hover:border-[#C9A646]/40 hover:bg-zinc-50/30 text-zinc-800 rounded-xl font-sans font-black uppercase text-[10px] tracking-wider transition-all h-10 select-none flex items-center justify-center gap-2"
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      onClick={isRecording ? stopSimulatedRecording : startSimulatedRecording}
                      className={`flex-1 px-4 py-2 text-white rounded-xl font-sans font-black uppercase text-[10px] tracking-wider transition-all h-10 select-none flex items-center justify-center gap-2 shadow-sm ${
                        isRecording ? "bg-red-600 hover:bg-red-700" : "bg-[#C9A646] hover:bg-[#B3933C]"
                      }`}
                    >
                      <Mic className="w-3.5 h-3.5 select-none" />
                      {isRecording ? "Stop Recording" : "Start Recording"}
                    </button>
                    <button
                      type="button"
                      disabled={!recordedAudioFile}
                      className="flex-1 px-4 py-2 bg-white border border-[#EAEAEA] hover:border-[#C9A646]/40 hover:bg-zinc-50/30 text-zinc-800 disabled:text-zinc-300 disabled:border-[#EAEAEA] rounded-xl font-sans font-black uppercase text-[10px] tracking-wider transition-all h-10 select-none flex items-center justify-center gap-2"
                    >
                      Preview
                    </button>
                  </div>
                </div>

                {/* Right Column: Information, Audio Tips */}
                <div className="space-y-6 select-none">
                  
                  {/* Tip alert box */}
                  <div className="bg-yellow-50/50 border border-yellow-100 rounded-2xl p-5 space-y-3.5 select-none shadow-sm">
                    <h5 className="text-[10px] font-sans font-black text-yellow-800 uppercase tracking-widest flex items-center gap-2 select-none">
                      <Info className="w-4 h-4 select-none" /> Tips for better explanation
                    </h5>
                    <ul className="text-[10px] font-sans font-bold text-zinc-600 space-y-2 select-none ml-1.5">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-yellow-600 flex-shrink-0 mt-0.5 select-none" />
                        <span>Describe the design clearly</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-yellow-600 flex-shrink-0 mt-0.5 select-none" />
                        <span>Mention sizes, weight or any specific requirements</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-yellow-600 flex-shrink-0 mt-0.5 select-none" />
                        <span>Mention any changes you want from the reference</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-yellow-600 flex-shrink-0 mt-0.5 select-none" />
                        <span>Speak clearly for better understanding</span>
                      </li>
                    </ul>
                  </div>

                  {/* Uploaded Audio info card */}
                  <div className="bg-white border border-[#EAEAEA] rounded-2xl p-5 space-y-3.5 select-none shadow-[0_1px_3px_0_rgba(0,0,0,0.01)] min-h-[140px] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest select-none">
                          Uploaded Audio
                        </h4>
                        <span className="text-[9px] font-sans font-black bg-emerald-50 text-emerald-600 border border-emerald-200/60 px-2.5 py-1 uppercase tracking-wider select-none leading-none rounded-xl">
                          Uploaded
                        </span>
                      </div>
                      
                      {recordedAudioFile ? (
                        <div className="flex items-center justify-between border border-[#EAEAEA] rounded-xl p-3 bg-zinc-50/40 select-none mt-3">
                          <div className="flex items-center gap-2 select-none truncate">
                            <div className="w-8 h-8 bg-[#C9A646]/10 text-[#C9A646] flex items-center justify-center rounded-xl">
                              <FileText className="w-4 h-4 select-none" />
                            </div>
                            <div className="leading-none select-none">
                              <h5 className="text-[10px] font-sans font-black text-zinc-800 leading-tight truncate max-w-[140px] select-none">
                                {recordedAudioFile.name}
                              </h5>
                              <span className="text-[8px] font-sans font-bold text-zinc-400 uppercase tracking-wider select-none mt-0.5 block">
                                {recordedAudioFile.duration} • {recordedAudioFile.size}
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setRecordedAudioFile(null)
                              setAudioUrl("")
                            }}
                            className="w-7 h-7 bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 rounded-xl flex items-center justify-center select-none"
                          >
                            <Trash className="w-3.5 h-3.5 select-none" />
                          </button>
                        </div>
                      ) : (
                        <p className="text-[10px] font-sans font-bold text-zinc-400 uppercase tracking-wider select-none mt-3.5">No audio uploaded</p>
                      )}
                    </div>

                    {/* Informative footer for right sidebar */}
                    <div className="p-3 bg-blue-50/50 border border-blue-100/60 rounded-xl flex items-center gap-3 text-xs select-none">
                      <Info className="w-4 h-4 text-blue-600 flex-shrink-0 select-none" />
                      <span className="text-[9px] font-sans font-medium text-blue-800 select-none">
                        You can re-record your audio if you want to make any changes.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Continue Section */}
              <div className="bg-yellow-50/50 border border-yellow-100/60 p-4 rounded-xl flex items-center justify-between select-none">
                <span className="text-[9px] font-sans font-bold text-yellow-800 uppercase tracking-wider select-none flex items-center gap-2">
                  <Shield className="w-4 h-4" /> Important: This audio will be securely uploaded and only our admin team can access it.
                </span>
                <button onClick={() => setActiveTab("custom_design")} className="px-6 py-2.5 bg-[#C9A646] hover:bg-[#B3933C] text-white rounded-xl font-sans font-black uppercase tracking-wider text-[11px] h-10 select-none shadow-[0_4px_14px_rgba(201,166,70,0.2)] flex items-center gap-1.5 transition duration-200">
                  Save & Continue &gt;
                </button>
              </div>
            </motion.div>
          )}

          {/* ======================= PAGE 4: ORDER SUCCESS ======================= */}
          {activeTab === "order_success" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 select-none">
              
              {/* Green checkmark success banner */}
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none shadow-[0_1px_4px_rgba(0,0,0,0.01)]">
                <div className="flex items-center gap-4 select-none">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 flex items-center justify-center rounded-2xl">
                    <CheckCircle2 className="w-6.5 h-6.5 select-none" />
                  </div>
                  <div>
                    <h1 className="text-xl font-sans font-black text-zinc-950 tracking-tight leading-none select-none">
                      Order Created Successfully!
                    </h1>
                    <p className="text-[10px] font-sans text-emerald-600 font-bold uppercase tracking-wider select-none mt-1 leading-none">
                      Your high-value custom artisanal order has been recorded.
                    </p>
                  </div>
                </div>
                <button onClick={() => setActiveTab("my_orders")} className="px-5 py-2.5 bg-white border border-[#EAEAEA] hover:bg-zinc-50 text-zinc-700 hover:text-zinc-900 rounded-xl font-sans font-black uppercase tracking-wider text-[10px] transition-all h-10 select-none shadow-sm flex items-center gap-2">
                  <Package className="w-4 h-4" /> View My Orders
                </button>
              </div>

              {/* Placed order breakdown columns layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start select-none">
                
                {/* Left Side order specifications summary */}
                <div className="lg:col-span-2 space-y-6 select-none">
                  
                  {/* Order ID Box */}
                  <div className="bg-white border border-[#EAEAEA] rounded-2xl p-6 flex items-center justify-between select-none shadow-[0_1px_3px_0_rgba(0,0,0,0.01)]">
                    <div>
                      <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none mb-1 select-none">
                        Order ID
                      </h3>
                      <span className="text-2xl font-sans font-black text-[#C9A646] uppercase tracking-wide select-none block mt-1.5">
                        #{placedOrder ? placedOrder.order_id : "ORD652410"}
                      </span>
                    </div>
                    <button className="p-3.5 bg-[#C9A646]/10 hover:bg-[#C9A646]/20 border border-[#C9A646]/20 hover:border-[#C9A646]/40 text-[#C9A646] rounded-xl flex items-center justify-center select-none cursor-pointer transition-all">
                      <Copy className="w-4 h-4 select-none" />
                    </button>
                  </div>

                  {/* Order Specifications Info details */}
                  <div className="bg-white border border-[#EAEAEA] rounded-2xl p-6 space-y-4 select-none shadow-[0_1px_3px_0_rgba(0,0,0,0.01)]">
                    <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none mb-1 select-none">
                      Order Summary Information
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3.5 bg-zinc-50/50 border border-[#EAEAEA] rounded-xl select-none leading-none flex flex-col justify-between h-14">
                        <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Order Date
                        </span>
                        <span className="text-xs font-sans font-bold text-zinc-800 select-none block mt-1 leading-none">
                          {placedOrder ? new Date(placedOrder.created_at).toLocaleDateString() : new Date().toLocaleDateString()}
                        </span>
                      </div>
                      <div className="p-3.5 bg-zinc-50/50 border border-[#EAEAEA] rounded-xl select-none leading-none flex flex-col justify-between h-14">
                        <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Expected Completion
                        </span>
                        <span className="text-xs font-sans font-bold text-zinc-800 select-none block mt-1 leading-none">
                          {new Date(Date.now() + 14 * 86400 * 1000).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-3.5 bg-zinc-50/50 border border-[#EAEAEA] rounded-xl select-none leading-none flex flex-col justify-between h-14">
                        <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Jewellery Type
                        </span>
                        <span className="text-xs font-sans font-bold text-zinc-800 select-none block mt-1 leading-none">
                          {placedOrder ? placedOrder.jewellery_type : "Necklace"}
                        </span>
                      </div>
                      <div className="p-3.5 bg-zinc-50/50 border border-[#EAEAEA] rounded-xl select-none leading-none flex flex-col justify-between h-14">
                        <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Weight (g)
                        </span>
                        <span className="text-xs font-sans font-bold text-zinc-800 select-none block mt-1 leading-none">
                          {placedOrder ? placedOrder.weight : "25.500"}
                        </span>
                      </div>
                      <div className="p-3.5 bg-zinc-50/50 border border-[#EAEAEA] rounded-xl select-none leading-none flex flex-col justify-between h-14">
                        <span className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Melting
                        </span>
                        <span className="text-xs font-sans font-bold text-zinc-800 select-none block mt-1 leading-none">
                          {placedOrder ? placedOrder.melting : "916"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Operational Stages Tracking Timeline */}
                  <div className="bg-white border border-[#EAEAEA] rounded-2xl p-6 space-y-4 select-none shadow-[0_1px_3px_0_rgba(0,0,0,0.01)]">
                    <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none select-none">
                      Operational Workflow Pipeline
                    </h3>
                    <div className="grid grid-cols-5 gap-1.5 pt-1.5 select-none text-center">
                      {(["Pending", "Verified", "In Production", "Completed", "Delivered"] as const).map(
                        (step, idx) => (
                          <div key={step} className="flex flex-col items-center select-none relative">
                            <div className="flex items-center w-full mb-1 select-none">
                              <div className={`w-full h-0.5 select-none ${idx === 0 ? "invisible" : idx <= 0 ? "bg-[#C9A646]" : "bg-zinc-100"}`} />
                              <div className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center select-none transition duration-500 ease-out ${
                                idx === 0
                                  ? "bg-[#C9A646]/10 border-[#C9A646] text-[#C9A646] scale-110 shadow-sm"
                                  : "bg-white border-[#EAEAEA] text-zinc-300"
                              }`}>
                                {idx === 0 ? <CheckCircle className="w-4.5 h-4.5 select-none" /> : <Circle className="w-3.5 h-3.5 select-none" />}
                              </div>
                              <div className={`w-full h-0.5 select-none ${idx === 4 ? "invisible" : idx < 0 ? "bg-[#C9A646]" : "bg-zinc-100"}`} />
                            </div>
                            <span className={`text-[10px] font-sans font-black tracking-wider uppercase mt-1.5 block ${
                              idx === 0 ? "text-[#C9A646]" : "text-zinc-400"
                            }`}>
                              {step}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Redirectional actions row */}
                  <div className="flex flex-wrap items-center gap-3 select-none">
                    <button
                      onClick={() => setActiveTab("my_orders")}
                      className="px-5 py-3 border border-[#EAEAEA] hover:bg-zinc-50 text-zinc-700 hover:text-zinc-950 font-sans font-black uppercase text-[10px] tracking-wider rounded-xl transition-all h-11 select-none flex items-center gap-2"
                    >
                      <Package className="w-4 h-4 select-none" /> View My Orders
                    </button>
                    <button
                      onClick={() => setActiveTab("track_order")}
                      className="px-6 py-3 bg-[#C9A646] hover:bg-[#B3933C] text-white font-sans font-black uppercase text-[10px] tracking-wider rounded-xl transition-all h-11 select-none shadow-[0_4px_14px_rgba(201,166,70,0.2)] flex items-center gap-2"
                    >
                      <MapPin className="w-4 h-4 select-none" /> Track My Order
                    </button>
                  </div>
                </div>

                {/* Right Side uploaded reference images and details */}
                <div className="bg-white border border-[#EAEAEA] rounded-2xl p-6 space-y-6 select-none shadow-[0_1px_3px_0_rgba(0,0,0,0.01)] min-h-[300px]">
                  <h3 className="text-xs font-sans font-black text-zinc-900 uppercase tracking-widest leading-none mb-1 select-none">
                    Uploaded Reference Design
                  </h3>

                  {/* Thumbnail gallery preview */}
                  <div className="grid grid-cols-2 gap-3 select-none">
                    {orderImages.map((src, i) => (
                      <div key={i} className="w-full h-24 border border-[#EAEAEA] rounded-xl overflow-hidden bg-zinc-50 select-none">
                        <img src={src} alt="Order Spec Thumbnail" className="w-full h-full object-cover select-none" />
                      </div>
                    ))}
                  </div>

                  {/* Placed memo audio information */}
                  {recordedAudioFile && (
                    <div className="border border-[#C9A646]/20 bg-[#C9A646]/5 rounded-xl p-4 select-none space-y-3">
                      <h4 className="text-[10px] font-sans font-black text-zinc-800 uppercase tracking-widest leading-none select-none flex items-center gap-1.5">
                        <Mic className="w-4 h-4 text-[#C9A646] select-none" /> Voice Audio Memo
                      </h4>
                      <p className="text-[9px] font-sans font-medium text-zinc-500 leading-normal select-none">
                        Direct operational requirements given as recorded instruction.
                      </p>
                      <div className="flex items-center gap-2.5 bg-white border border-[#EAEAEA] rounded-xl p-2.5 h-10 font-sans text-xs select-none">
                        <FileText className="w-4 h-4 text-[#C9A646]" />
                        <span className="text-[10px] font-bold text-zinc-700 truncate max-w-[130px] select-none leading-none block">
                          {recordedAudioFile.name}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* ======================= PAGE 6: MY ORDERS ======================= */}
          {activeTab === "my_orders" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 select-none">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#F4F4F6] pb-5 select-none">
                <div>
                  <h1 className="text-2xl font-sans font-black text-zinc-950 tracking-tight leading-none select-none">
                    My Orders
                  </h1>
                  <p className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider select-none mt-1 leading-none">
                    Review status progress of your artisanal gold manufacturing pipeline.
                  </p>
                </div>
                <Button
                  onClick={() => setActiveTab("custom_design")}
                  variant="gold"
                  className="shadow-[0_4px_14px_rgba(201,166,70,0.18)] flex items-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4 select-none" /> Create Commission
                </Button>
              </div>

              {/* Filtering Tabs Row */}
              <div className="flex flex-wrap items-center gap-2 select-none">
                {(["All", "Pending", "In Production", "Completed", "Delivered"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedOrdersTab(tab)}
                    className={`px-4.5 py-2.5 rounded-xl text-[10px] font-sans font-bold uppercase tracking-wider transition-all duration-200 select-none border cursor-pointer ${
                      selectedOrdersTab === tab
                        ? "bg-[#C9A646]/10 text-[#C9A646] border-[#C9A646]/30 font-black shadow-sm"
                        : "bg-white border-[#F4F4F6] text-zinc-500 hover:bg-zinc-50 hover:border-zinc-300"
                    }`}
                  >
                    {tab === "All" ? "All Orders" : tab}
                  </button>
                ))}
              </div>

              {userOrders.length === 0 ? (
                <Card className="border-dashed p-14 text-center select-none shadow-none border-2 border-zinc-200">
                  <Package className="w-11 h-11 mx-auto text-zinc-300 mb-4 select-none" />
                  <h3 className="text-sm font-sans font-black text-zinc-900 select-none uppercase tracking-wide leading-none">
                    No high-value orders found
                  </h3>
                  <p className="text-[9px] font-sans font-bold text-zinc-400 select-none uppercase tracking-widest mt-2">
                    Create your first custom design to get started.
                  </p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 select-none items-start">
                  {/* Table Column Panel */}
                  <div className="xl:col-span-2 space-y-5">
                    <Card className="p-0 overflow-hidden shadow-premium bg-white border border-[#F4F4F6] rounded-[20px]">
                      <div className="overflow-x-auto select-none">
                        <table className="w-full border-collapse text-left text-xs font-sans select-none">
                          <thead>
                            <tr className="bg-zinc-50/60 border-b border-[#F4F4F6] select-none text-[9.5px] font-sans font-black uppercase tracking-wider text-zinc-400 select-none">
                              <th className="p-4.5 pl-6">Order ID</th>
                              <th className="p-4.5">Product Details</th>
                              <th className="p-4.5">Status</th>
                              <th className="p-4.5">Order Date</th>
                              <th className="p-4.5">Est. Delivery</th>
                              <th className="p-4.5 text-right pr-6">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#F4F4F6]">
                            {(selectedOrdersTab === "All"
                              ? userOrders
                              : userOrders.filter((o) => o.status === selectedOrdersTab)
                            ).map((order) => (
                              <tr
                                key={order.id}
                                onClick={() => setSelectedOrderDetails(order)}
                                className={`hover:bg-zinc-50/40 cursor-pointer transition-all select-none ${
                                  selectedOrderDetails?.id === order.id ? "bg-[#C9A646]/5" : ""
                                }`}
                              >
                                <td className="p-4.5 pl-6 font-sans font-bold text-zinc-950 text-sm select-none">
                                  #{order.order_id}
                                </td>
                                <td className="p-4.5 select-none">
                                  <div className="flex items-center gap-3 select-none">
                                    <div className="w-10 h-10 border border-zinc-100 bg-zinc-50 flex items-center justify-center rounded-xl overflow-hidden select-none shadow-sm">
                                      <img
                                        src={
                                          order.images?.[0] ||
                                          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=80&q=80"
                                        }
                                        alt="Thumbnail"
                                        className="w-full h-full object-cover select-none"
                                      />
                                    </div>
                                    <div className="leading-none select-none">
                                      <span className="text-xs font-sans font-bold text-zinc-900 block leading-none select-none">
                                        {order.jewellery_type}
                                      </span>
                                      <span className="text-[9px] font-sans font-bold text-zinc-400 mt-1 block select-none uppercase tracking-wider">
                                        {order.weight} g • {order.melting} Purity
                                      </span>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-4.5 select-none">
                                  <span
                                    className={`px-2.5 py-1 text-[9px] font-sans font-black tracking-wider uppercase rounded-xl border select-none leading-none inline-block ${
                                      order.status === "Pending"
                                        ? "bg-blue-50 border-blue-200 text-blue-600"
                                        : order.status === "In Production"
                                        ? "bg-yellow-50 border-yellow-200 text-yellow-700"
                                        : order.status === "Verified"
                                        ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                                        : "bg-zinc-50 border-zinc-200 text-zinc-500"
                                    }`}
                                  >
                                    {order.status}
                                  </span>
                                </td>
                                <td className="p-4.5 text-[10px] font-sans text-zinc-500 font-bold select-none uppercase tracking-wider">
                                  {new Date(order.created_at).toLocaleDateString("en-US", { day: '2-digit', month: 'short', year: 'numeric' })}
                                </td>
                                <td className="p-4.5 text-[10px] font-sans text-zinc-500 font-bold select-none uppercase tracking-wider">
                                  {order.status === "Delivered"
                                    ? "Delivered"
                                    : "7 - 10 Days"}
                                </td>
                                <td className="p-4.5 text-right pr-6 select-none">
                                  <Button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedOrderDetails(order);
                                    }}
                                    variant="outline"
                                    size="sm"
                                    className="h-8 py-0 rounded-lg text-[9px]"
                                  >
                                    Details
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>

                    {/* Pagination Row */}
                    <div className="flex items-center justify-between select-none pt-2">
                      <p className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none">
                        Showing 1 to {userOrders.length} of {userOrders.length} entries
                      </p>
                      <div className="flex items-center gap-1.5">
                        <button className="w-8 h-8 rounded-xl border border-[#F4F4F6] flex items-center justify-center font-sans font-black text-zinc-400 hover:bg-zinc-50 hover:border-zinc-300 transition select-none text-[10px] cursor-pointer">
                          &lt;
                        </button>
                        <button className="w-8 h-8 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C9A646] border border-[#C9A646]/20 flex items-center justify-center font-sans font-black text-white select-none text-[10px] shadow-sm">
                          1
                        </button>
                        <button className="w-8 h-8 rounded-xl border border-[#F4F4F6] flex items-center justify-center font-sans font-black text-zinc-500 hover:bg-zinc-50 hover:border-zinc-300 transition select-none text-[10px] cursor-pointer">
                          &gt;
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Detail Panel/Drawer Column */}
                  {selectedOrderDetails ? (
                    <Card className="space-y-6 select-none shadow-premium flex flex-col justify-between h-full min-h-[460px] border border-[#F4F4F6]">
                      <div className="space-y-5 select-none">
                        <div className="flex justify-between items-center border-b border-[#F4F4F6] pb-4 select-none leading-none">
                          <div>
                            <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest leading-none select-none block">
                              Detailed Metrics
                            </span>
                            <h3 className="text-xl font-sans font-black text-[#C9A646] uppercase tracking-wide mt-1 leading-none select-none flex items-center gap-2">
                              #{selectedOrderDetails.order_id}
                              <button 
                                onClick={() => {
                                  navigator.clipboard.writeText(selectedOrderDetails.order_id);
                                  alert("Order ID copied to clipboard!");
                                }}
                                className="text-zinc-400 hover:text-zinc-600 transition cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>
                            </h3>
                          </div>
                          <span
                            className={`px-3 py-1.5 text-[9px] font-sans font-black tracking-wider uppercase rounded-xl border select-none leading-none ${
                              selectedOrderDetails.status === "Pending"
                                ? "bg-blue-50 border-blue-200 text-blue-600"
                                : selectedOrderDetails.status === "In Production"
                                ? "bg-yellow-50 border-yellow-200 text-yellow-700"
                                : selectedOrderDetails.status === "Verified"
                                ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                                : "bg-zinc-50 border-zinc-200 text-zinc-500"
                            }`}
                          >
                            {selectedOrderDetails.status}
                          </span>
                        </div>

                        <div className="space-y-3 select-none text-xs">
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Order Date
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {new Date(selectedOrderDetails.created_at).toLocaleDateString("en-US", { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Jewellery Type
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {selectedOrderDetails.jewellery_type}
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Weight (g)
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {selectedOrderDetails.weight} grams
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Melting
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {selectedOrderDetails.melting} Purity
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Size
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {selectedOrderDetails.size || "Standard"}
                            </span>
                          </div>
                          
                          {/* Invoice breakdowns */}
                          <div className="p-3.5 bg-zinc-50/50 border border-[#F4F4F6] rounded-2xl select-none space-y-2 mt-4 shadow-inner">
                            <div className="flex justify-between select-none leading-none items-center text-[10px]">
                              <span className="font-sans font-bold text-zinc-400 uppercase tracking-wider">Total Amount</span>
                              <span className="font-sans font-black text-zinc-900 text-sm">₹{selectedOrderDetails.total_amount?.toLocaleString() || "1,61,925"}</span>
                            </div>
                            <div className="flex justify-between select-none leading-none items-center text-[10px]">
                              <span className="font-sans font-bold text-zinc-400 uppercase tracking-wider">Advance Paid</span>
                              <span className="font-sans font-bold text-emerald-600">₹{selectedOrderDetails.advance?.toLocaleString() || "50,000"}</span>
                            </div>
                            <div className="h-px bg-zinc-200/50 my-1.5" />
                            <div className="flex justify-between select-none leading-none items-center text-[10px] pt-0.5">
                              <span className="font-sans font-black text-zinc-800 uppercase tracking-wider">Balance Due</span>
                              <span className="font-sans font-black text-[#C9A646] text-sm">₹{selectedOrderDetails.balance?.toLocaleString() || "1,11,925"}</span>
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5 mt-2.5">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider select-none leading-none">
                              Description
                            </span>
                            <p className="text-[10px] font-sans font-medium text-zinc-500 select-none leading-normal">
                              {selectedOrderDetails.description ||
                                "High-end bespoke artisanal creation matching references."}
                            </p>
                          </div>
                        </div>

                        {/* Uploaded Files thumbnails inside panel */}
                        <div className="space-y-3 pt-4 select-none border-t border-[#F4F4F6]">
                          <h4 className="text-[9px] font-sans font-black tracking-widest uppercase text-zinc-400 select-none leading-none">
                            Uploaded Reference Images
                          </h4>
                          <div className="grid grid-cols-4 gap-2 select-none">
                            {selectedOrderDetails.images?.map((src, i) => (
                              <div
                                key={i}
                                className="w-full h-12 border border-zinc-100 rounded-xl overflow-hidden bg-zinc-50 select-none shadow-sm"
                              >
                                <img src={src} alt="Drawing preview" className="w-full h-full object-cover select-none" />
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Audio file inside panel */}
                        <div className="border border-[#C9A646]/20 bg-[#C9A646]/5 rounded-xl p-3.5 flex items-center justify-between select-none leading-none h-14">
                          <div className="flex items-center gap-3 select-none">
                            <div className="w-8 h-8 bg-[#C9A646]/10 text-[#C9A646] flex items-center justify-center rounded-xl">
                              <Mic className="w-4 h-4 select-none" />
                            </div>
                            <div>
                              <span className="text-[10px] font-sans font-bold text-zinc-800 block leading-tight select-none">
                                Design_Explanation_250524.mp3
                              </span>
                              <span className="text-[8px] font-sans font-black text-zinc-400 uppercase tracking-widest mt-1 block select-none">
                                01:20 • Audio Instructions
                              </span>
                            </div>
                          </div>
                          <button className="w-7 h-7 bg-white hover:bg-[#C9A646]/5 border border-[#C9A646]/20 text-[#C9A646] flex items-center justify-center rounded-lg select-none transition cursor-pointer shadow-sm">
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Explicit Drawer CTA Actions Row */}
                      <div className="space-y-2 select-none pt-4 border-t border-[#F4F4F6] mt-auto">
                        <Button 
                          variant="gold"
                          className="w-full h-11 uppercase text-[10px] tracking-wider select-none transition gap-2"
                        >
                          <Clipboard className="w-4 h-4" /> Download Order Summary
                        </Button>
                        <a
                          href="https://wa.me/919876543210"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full h-11 bg-white border border-emerald-500/20 hover:bg-emerald-50 hover:border-emerald-500/50 text-emerald-600 rounded-xl font-sans font-black uppercase text-[10px] tracking-wider select-none transition flex items-center justify-center gap-2 shadow-sm"
                        >
                          <Phone className="w-4 h-4" /> Chat on WhatsApp
                        </a>
                      </div>
                    </Card>
                  ) : (
                    <Card className="border-dashed p-10 text-center select-none shadow-none flex flex-col items-center justify-center h-full min-h-[460px] border-2 border-zinc-200">
                      <Package className="w-11 h-11 mx-auto text-zinc-300 mb-3 select-none" />
                      <h4 className="text-xs font-sans font-black text-zinc-500 uppercase tracking-wide select-none leading-none">
                        No order selected
                      </h4>
                      <p className="text-[9px] font-sans font-bold text-zinc-400 uppercase tracking-widest mt-2 max-w-[200px]">
                        Select a row from the ledger to view detailed metrics.
                      </p>
                    </Card>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* ======================= PAGE 5: TRACK ORDER ======================= */}
          {activeTab === "track_order" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 select-none">
              <div className="border-b border-[#F4F4F6] pb-5 select-none">
                <h1 className="text-2xl font-sans font-black text-zinc-950 tracking-tight leading-none select-none">
                  Track Your Order
                </h1>
                <p className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider select-none mt-1 leading-none">
                  Enter your Order ID to track the current status of your order in real-time.
                </p>
              </div>

              {/* Top Search Parameter Input Form */}
              <Card className="flex flex-col sm:flex-row gap-3.5 select-none items-center max-w-2xl shadow-premium border border-[#F4F4F6]">
                <div className="w-full relative">
                  <Input
                    type="text"
                    value={trackOrderId}
                    onChange={(e) => setTrackOrderId(e.target.value)}
                    placeholder="Enter Order ID (e.g. 782341)"
                    className="pl-4 pr-10"
                  />
                  <Package className="absolute right-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-400" />
                </div>
                <Button
                  onClick={() => {
                    const found = userOrders.find((o) => o.order_id === trackOrderId) || orders.find((o) => o.order_id === trackOrderId)
                    if (found) {
                      setSearchedOrder(found)
                    } else {
                      alert("Order ID not found.")
                    }
                  }}
                  variant="gold"
                  className="w-full sm:w-auto h-11 px-8 flex-shrink-0"
                >
                  Track Order
                </Button>
              </Card>

              {searchedOrder ? (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 select-none items-start">
                  {/* Left Column details + progress visual timeline */}
                  <div className="xl:col-span-2 space-y-6 select-none">
                    
                    {/* Visual Card showing order parameters */}
                    <Card className="p-6 md:p-8 select-none shadow-premium border border-[#F4F4F6]">
                      <div className="flex justify-between items-center mb-6 select-none border-b border-[#F4F4F6] pb-4">
                        <div>
                          <span className="text-[9px] font-sans font-black text-zinc-400 uppercase tracking-widest select-none block leading-none">
                            Searched Reference
                          </span>
                          <h3 className="text-xl font-sans font-black text-[#C9A646] uppercase tracking-wide mt-1.5 leading-none select-none">
                            Order ID: #{searchedOrder.order_id}
                          </h3>
                        </div>
                        <span
                          className={`px-3 py-1.5 text-[9px] font-sans font-black tracking-wider uppercase rounded-xl border select-none leading-none ${
                            searchedOrder.status === "Pending"
                              ? "bg-blue-50 border-blue-200 text-blue-600"
                              : searchedOrder.status === "In Production"
                              ? "bg-yellow-50 border-yellow-200 text-yellow-700"
                              : searchedOrder.status === "Verified"
                              ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                              : "bg-zinc-50 border-zinc-200 text-zinc-500"
                          }`}
                        >
                          {searchedOrder.status}
                        </span>
                      </div>

                      {/* Operational Flat Timeline stages inside card */}
                      <div className="grid grid-cols-5 gap-1.5 pt-1 mb-6 select-none text-center">
                        {(["Pending", "Verified", "In Production", "Completed", "Delivered"] as const).map(
                          (step, idx) => {
                            const stages = ["Pending", "Verified", "In Production", "Completed", "Delivered"]
                            const currIdx = stages.indexOf(searchedOrder.status)
                            const isPastOrCurrent = idx <= currIdx
                            const isActive = idx === currIdx
                            return (
                              <div key={step} className="flex flex-col items-center select-none relative">
                                <div className="flex items-center w-full mb-1 select-none">
                                  <div
                                    className={`w-full h-0.5 select-none ${
                                      idx === 0
                                        ? "invisible"
                                        : isPastOrCurrent
                                        ? "bg-gradient-to-r from-[#D4AF37] to-[#C9A646]"
                                        : "bg-zinc-100"
                                    }`}
                                  />
                                  <div
                                    className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center select-none transition-all duration-500 ${
                                      isActive
                                        ? "bg-white border-[#C9A646] text-[#C9A646] ring-4 ring-[#C9A646]/10 scale-110 shadow-sm"
                                        : isPastOrCurrent
                                        ? "bg-[#C9A646]/10 border-[#C9A646] text-[#C9A646]"
                                        : "bg-zinc-50 border-zinc-200 text-zinc-300"
                                    }`}
                                  >
                                    {isActive ? (
                                      <Settings className="w-4 h-4 animate-spin select-none" />
                                    ) : isPastOrCurrent ? (
                                      <CheckCircle className="w-4.5 h-4.5 select-none" />
                                    ) : (
                                      <Circle className="w-3.5 h-3.5 select-none" />
                                    )}
                                  </div>
                                  <div
                                    className={`w-full h-0.5 select-none ${
                                      idx === 4
                                        ? "invisible"
                                        : idx < currIdx
                                        ? "bg-gradient-to-r from-[#D4AF37] to-[#C9A646]"
                                        : "bg-zinc-100"
                                    }`}
                                  />
                                </div>
                                <span
                                  className={`text-[9px] font-sans font-black tracking-wider uppercase mt-2.5 select-none leading-none ${
                                    isPastOrCurrent ? "text-[#C9A646] font-black" : "text-zinc-400"
                                  }`}
                                >
                                  {step}
                                </span>
                              </div>
                            )
                          }
                        )}
                      </div>

                      {/* Contextual notice banner */}
                      <div className="p-4 bg-emerald-50/50 border border-emerald-200/50 text-emerald-700 rounded-2xl flex items-center gap-3 text-xs select-none shadow-sm">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 select-none text-emerald-600" />
                        <span className="text-[10px] font-sans font-black uppercase select-none tracking-wider">
                          Good news! Your design is now in production. Our team is crafting it with care.
                        </span>
                      </div>
                    </Card>

                    {/* Order Details card column */}
                    <Card className="p-6 md:p-8 space-y-6 select-none shadow-premium border border-[#F4F4F6]">
                      <h3 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-widest leading-none select-none">
                        Order Specifications Summary
                      </h3>
                      <div className="flex flex-col md:flex-row gap-6 select-none">
                        <div className="w-full md:w-44 h-36 border border-zinc-100 rounded-2xl bg-zinc-50 overflow-hidden flex items-center justify-center select-none flex-shrink-0 shadow-sm">
                          <img
                            src={
                              searchedOrder.images?.[0] ||
                              "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=250&q=80"
                            }
                            alt="Reference"
                            className="w-full h-full object-cover select-none"
                          />
                        </div>

                        <div className="flex-1 grid grid-cols-2 gap-y-4 gap-x-6 select-none leading-none">
                          <div className="flex flex-col justify-between h-11 border-b border-zinc-100 pb-2">
                            <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                              Jewellery Type
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-850 select-none block mt-1">
                              {searchedOrder.jewellery_type}
                            </span>
                          </div>
                          <div className="flex flex-col justify-between h-11 border-b border-zinc-100 pb-2">
                            <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                              Order Date
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-850 select-none block mt-1">
                              {new Date(searchedOrder.created_at).toLocaleDateString("en-US", { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                          </div>
                          <div className="flex flex-col justify-between h-11 border-b border-zinc-100 pb-2">
                            <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                              Weight (Approx)
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-850 select-none block mt-1">
                              {searchedOrder.weight} grams
                            </span>
                          </div>
                          <div className="flex flex-col justify-between h-11 border-b border-zinc-100 pb-2">
                            <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                              Estimated Completion
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-850 select-none block mt-1">
                              7 - 10 Working Days
                            </span>
                          </div>
                          <div className="flex flex-col justify-between h-11 border-b border-zinc-100 pb-2">
                            <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                              Melting
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-850 select-none block mt-1">
                              {searchedOrder.melting} Purity
                            </span>
                          </div>
                          <div className="flex flex-col justify-between h-11 border-b border-zinc-100 pb-2">
                            <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                              Customer Name
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-855 select-none block mt-1">
                              {fullName || "Neha Sharma"}
                            </span>
                          </div>
                          <div className="flex flex-col justify-between h-11 border-b border-zinc-100 pb-2">
                            <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                              Size
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-850 select-none block mt-1">
                              {searchedOrder.size || "18 inch"}
                            </span>
                          </div>
                          <div className="flex flex-col justify-between h-11 border-b border-zinc-100 pb-2">
                            <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                              Shop Name
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-850 select-none block mt-1">
                              {shopName || "Neha Jewellers"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Download PDF button below summary */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#F4F4F6] mt-auto select-none">
                        <Button
                          onClick={() => {
                            setSelectedOrderDetails(searchedOrder)
                            setActiveTab("my_orders")
                          }}
                          variant="outline"
                          className="w-full gap-2 h-11"
                        >
                          <BookOpen className="w-3.5 h-3.5" /> View Order Details
                        </Button>
                        <Button variant="gold" className="w-full gap-2 h-11">
                          <Clipboard className="w-3.5 h-3.5" /> Download Order Summary
                        </Button>
                      </div>
                    </Card>
                  </div>

                  {/* Right Timeline details Drawer Column */}
                  <div className="space-y-6 select-none">
                    {/* Order Timeline Checklist */}
                    <Card className="p-6 space-y-5 select-none shadow-premium h-full flex flex-col border border-[#F4F4F6]">
                      <h4 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-widest leading-none select-none border-b border-[#F4F4F6] pb-4">
                        Order Timeline
                      </h4>

                      <div className="space-y-5 pt-1 relative before:absolute before:inset-y-0 before:left-3.5 before:w-0.5 before:bg-zinc-100 select-none flex-1">
                        {[
                          {
                            title: "Order Placed",
                            date: "24 May 2025, 10:30 AM",
                            desc: "Your order has been placed successfully.",
                            completed: true,
                            active: false,
                            icon: CheckCircle2,
                          },
                          {
                            title: "Order Verified",
                            date: "24 May 2025, 06:15 PM",
                            desc: "Your design and details have been verified by our team.",
                            completed: true,
                            active: false,
                            icon: Shield,
                          },
                          {
                            title: "In Production",
                            date: "25 May 2025, 09:20 AM",
                            desc: "Your order is now in production.",
                            completed: false,
                            active: true,
                            icon: Settings,
                          },
                          {
                            title: "Completed",
                            date: "---",
                            desc: "Quality check will be completed before delivery.",
                            completed: false,
                            active: false,
                            icon: Award,
                          },
                          {
                            title: "Delivered",
                            date: "---",
                            desc: "Your order will be delivered to you.",
                            completed: false,
                            active: false,
                            icon: Truck,
                          },
                        ].map((evt, eIdx) => {
                          const Icon = evt.icon
                          return (
                            <div key={eIdx} className="flex items-start gap-4 relative select-none">
                              <div
                                className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 z-10 select-none transition duration-500 ease-out ${
                                  evt.active
                                    ? "bg-white border-[#C9A646] text-[#C9A646] ring-4 ring-[#C9A646]/10 scale-105"
                                    : evt.completed
                                    ? "bg-[#C9A646]/10 border-[#C9A646] text-[#C9A646]"
                                    : "bg-white border-zinc-200 text-zinc-300"
                                }`}
                              >
                                <Icon className="w-3.5 h-3.5" />
                              </div>
                              <div
                                className={`flex-1 p-3.5 border rounded-2xl transition duration-300 shadow-sm ${
                                  evt.active ? "bg-[#C9A646]/5 border-[#C9A646]/20" : "bg-[#FCFCFD]/50 border-[#F4F4F6]"
                                }`}
                              >
                                <div className="flex justify-between select-none items-center">
                                  <h4 className="text-xs font-sans font-bold text-zinc-900 leading-tight select-none">
                                    {evt.title}
                                  </h4>
                                  <span className="text-[8px] font-sans font-bold uppercase tracking-wider text-zinc-400 select-none leading-none block">
                                    {evt.date}
                                  </span>
                                </div>
                                <p className="text-[9.5px] font-sans font-medium text-zinc-500 mt-1.5 select-none leading-normal">
                                  {evt.desc}
                                </p>
                              </div>
                            </div>
                          )
                        })}
                      </div>

                      {/* WhatsApp Help Support Card */}
                      <div className="p-4 bg-[#C9A646]/5 border border-[#C9A646]/20 rounded-[18px] flex flex-col sm:flex-row items-center justify-between gap-3 mt-8 select-none shadow-sm">
                        <div className="text-center sm:text-left">
                          <h5 className="text-[10px] font-sans font-black text-zinc-950 uppercase tracking-widest select-none leading-none mb-1">
                            Need Help?
                          </h5>
                          <span className="text-[9px] font-sans font-bold text-zinc-400 select-none leading-none">
                            Our high-end team is here to assist you.
                          </span>
                        </div>
                        <a
                          href="https://wa.me/919876543210"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 border border-emerald-500/20 hover:bg-emerald-50 text-emerald-600 rounded-xl font-sans font-black uppercase tracking-wider text-[9.5px] select-none transition flex items-center gap-1.5 h-9 bg-white shadow-sm"
                        >
                          <Phone className="w-3.5 h-3.5" /> Chat on WhatsApp
                        </a>
                      </div>
                    </Card>
                  </div>
                </div>
              ) : (
                <Card className="border-dashed p-14 text-center select-none shadow-none border-2 border-zinc-200 max-w-2xl mx-auto mt-6">
                  <MapPin className="w-11 h-11 mx-auto text-zinc-300 mb-4 select-none" />
                  <h3 className="text-sm font-sans font-black text-zinc-900 select-none uppercase tracking-wide leading-none">
                    No active tracking found
                  </h3>
                  <p className="text-[9px] font-sans font-bold text-zinc-400 select-none uppercase tracking-widest mt-2">
                    Enter your Order ID above to begin tracking.
                  </p>
                </Card>
              )}
            </motion.div>
          )}

          {/* ======================= PAGE 7: NOTIFICATIONS ======================= */}
          {activeTab === "notifications" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 select-none">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#F4F4F6] pb-5 select-none">
                <div>
                  <h1 className="text-2xl font-sans font-black text-zinc-950 tracking-tight leading-none select-none">
                    Notifications
                  </h1>
                  <p className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider select-none mt-1 leading-none">
                    Stay updated with the latest updates about your orders and account.
                  </p>
                </div>
                <Button
                  onClick={() => {
                    userNotifications.forEach((n) => markNotificationRead(n.id))
                    alert("All notifications marked as read.")
                  }}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 transition"
                >
                  <CheckCircle2 className="w-4 h-4" /> Mark all as read
                </Button>
              </div>

              {/* Filtering tabs */}
              <div className="flex flex-wrap items-center gap-2 select-none">
                {(["All", "Orders", "Updates", "Payments", "Offers"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedNotifTab(tab)}
                    className={`px-4.5 py-2.5 rounded-xl text-[10px] font-sans font-bold uppercase tracking-wider transition duration-200 select-none border cursor-pointer ${
                      selectedNotifTab === tab
                        ? "bg-[#C9A646]/10 text-[#C9A646] border-[#C9A646]/30 font-black shadow-sm"
                        : "bg-white border-[#F4F4F6] text-zinc-500 hover:bg-zinc-50 hover:border-zinc-300"
                    }`}
                  >
                    {tab} ({tab === "All" ? userNotifications.length : 0})
                  </button>
                ))}
              </div>

              {userNotifications.length === 0 ? (
                <Card className="border-dashed p-14 text-center select-none shadow-none border-2 border-zinc-200 max-w-xl mx-auto">
                  <Bell className="w-11 h-11 mx-auto text-zinc-300 mb-4 select-none" />
                  <h3 className="text-sm font-sans font-black text-zinc-900 select-none uppercase tracking-wide leading-none">
                    No active notifications found
                  </h3>
                  <p className="text-[9px] font-sans font-bold text-zinc-400 select-none uppercase tracking-widest mt-2">
                    Check back later for any messages.
                  </p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 select-none items-start">
                  {/* Left Column notifications list */}
                  <div className="xl:col-span-2 space-y-4">
                    {userNotifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => setSelectedNotif(notif)}
                        className={`p-4 border rounded-[20px] flex items-start justify-between cursor-pointer transition-all select-none shadow-sm ${
                          selectedNotif?.id === notif.id
                            ? "bg-[#C9A646]/5 border-[#C9A646]/30"
                            : "bg-white border-[#F4F4F6] hover:bg-zinc-50/40"
                        }`}
                      >
                        <div className="flex items-start gap-4 select-none w-full">
                          <div className="w-10 h-10 border border-[#C9A646]/20 bg-[#C9A646]/5 rounded-xl flex items-center justify-center text-[#C9A646] select-none flex-shrink-0">
                            <PlusCircle className="w-4.5 h-4.5 select-none" />
                          </div>
                          <div className="flex-1 select-none">
                            <div className="flex justify-between items-start select-none leading-none">
                              <h4 className="text-xs font-sans font-bold text-zinc-950 uppercase tracking-wide leading-none select-none">
                                {notif.title}
                              </h4>
                              <span className="text-[9px] font-sans font-bold text-zinc-400 uppercase tracking-widest select-none leading-none">
                                2 min ago
                              </span>
                            </div>
                            <p className="text-[10.5px] font-sans font-medium text-zinc-500 mt-2 select-none leading-normal">
                              {notif.message}
                            </p>
                          </div>
                        </div>
                        {!notif.read && (
                          <span className="w-2.5 h-2.5 bg-[#C9A646] rounded-full mt-1.5 flex-shrink-0 ml-3 shadow-[0_0_8px_rgba(201,166,70,0.6)]" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Right Detail Panel Column */}
                  {selectedNotif ? (
                    <Card className="space-y-6 select-none shadow-premium flex flex-col justify-between h-full min-h-[460px] border border-[#F4F4F6]">
                      <div className="space-y-5">
                        <div className="border-b border-[#F4F4F6] pb-4 select-none leading-none">
                          <span className="text-[8px] font-sans font-black text-[#C9A646] uppercase tracking-widest select-none leading-none px-2.5 py-1 bg-[#C9A646]/10 border border-[#C9A646]/20 rounded-xl inline-block mb-2">
                            Order Update
                          </span>
                          <h3 className="text-lg font-sans font-black text-zinc-900 uppercase tracking-wide select-none">
                            {selectedNotif.title}
                          </h3>
                        </div>

                        <div className="space-y-3.5 select-none">
                          <p className="text-[11px] font-sans font-medium text-zinc-650 select-none leading-relaxed">
                            Hi {fullName || "Neha"}, <br /><br />
                            Great news! Your order #782341 is now in production. Our team is crafting your design with care and precision. We will notify you when there is another update.
                          </p>
                        </div>

                        {/* Order info details widget inside notification */}
                        <div className="border border-[#F4F4F6] bg-zinc-50/40 rounded-2xl p-4 space-y-4 select-none shadow-inner">
                          <h5 className="text-[9px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none leading-none">
                            Order Details
                          </h5>
                          <div className="flex items-center gap-3.5 select-none">
                            <div className="w-14 h-14 border border-zinc-100 bg-white flex items-center justify-center overflow-hidden rounded-xl select-none shadow-sm">
                              <img
                                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=150&q=80"
                                alt="Necklace"
                                className="w-full h-full object-cover select-none"
                              />
                            </div>
                            <div className="leading-none flex-1 grid grid-cols-2 gap-y-2 select-none">
                              <div>
                                <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                                  Order ID
                                </span>
                                <span className="text-xs font-sans font-bold text-zinc-800 select-none block mt-0.5 leading-none">
                                  782341
                                </span>
                              </div>
                              <div>
                                <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                                  Jewellery Type
                                </span>
                                <span className="text-xs font-sans font-bold text-zinc-800 select-none block mt-0.5 leading-none">
                                  Necklace
                                </span>
                              </div>
                              <div>
                                <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                                  Order Date
                                </span>
                                <span className="text-xs font-sans font-bold text-zinc-800 select-none block mt-0.5 leading-none">
                                  24 May 2025
                                </span>
                              </div>
                              <div>
                                <span className="text-[8.5px] font-sans font-black tracking-widest text-zinc-400 uppercase leading-none select-none">
                                  Status
                                </span>
                                <span className="text-xs font-sans font-bold text-[#C9A646] select-none block mt-0.5 leading-none">
                                  In Production
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Note Alert message */}
                        <div className="p-3 bg-[#C9A646]/5 border border-[#C9A646]/20 text-[#C9A646] rounded-xl flex items-center gap-3 text-xs select-none shadow-sm">
                          <Info className="w-4 h-4 flex-shrink-0 select-none text-[#C9A646]" />
                          <span className="text-[9.5px] font-sans font-bold select-none leading-normal">
                            You will receive a notification for the next update.
                          </span>
                        </div>
                      </div>

                      {/* Explicit actions row */}
                      <div className="grid grid-cols-2 gap-3.5 select-none pt-4 border-t border-[#F4F4F6] mt-auto">
                        <Button
                          onClick={() => setSelectedNotif(null)}
                          variant="outline"
                          className="w-full text-[10px] tracking-wider select-none transition flex items-center justify-center gap-2 h-11"
                        >
                          Back
                        </Button>
                        <a
                          href="https://wa.me/919876543210"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full h-11 bg-[#25D366] hover:bg-[#20ba59] border border-emerald-500/20 text-white rounded-xl font-sans font-black uppercase text-[10px] tracking-wider select-none transition flex items-center justify-center gap-2 shadow-sm"
                        >
                          <Phone className="w-4 h-4" /> WhatsApp
                        </a>
                      </div>
                    </Card>
                  ) : (
                    <Card className="border-dashed p-10 text-center select-none shadow-none flex flex-col items-center justify-center h-full min-h-[460px] border-2 border-zinc-200">
                      <Bell className="w-11 h-11 mx-auto text-zinc-300 mb-3 select-none" />
                      <h4 className="text-xs font-sans font-bold text-zinc-500 uppercase tracking-wide select-none leading-none">
                        No notification selected
                      </h4>
                      <p className="text-[9px] font-sans font-bold text-zinc-400 uppercase tracking-widest mt-2 max-w-[200px]">
                        Select a message from the feed to view detailed specs.
                      </p>
                    </Card>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* ======================= PAGE 8: PAYMENT & WHATSAPP PAGE ======================= */}
          {activeTab === "payment" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 select-none">
              <div className="border-b border-[#F4F4F6] pb-5 select-none">
                <h1 className="text-2xl font-sans font-black text-zinc-950 tracking-tight leading-none select-none">
                  Payment & WhatsApp
                </h1>
                <p className="text-[10px] font-sans text-zinc-400 font-bold uppercase tracking-wider select-none mt-1 leading-none">
                  Send invoice and payment details securely via WhatsApp.
                </p>
              </div>

              {/* Info banner row alert */}
              <div className="bg-[#C9A646]/5 border border-[#C9A646]/20 rounded-2xl p-4.5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 select-none shadow-sm">
                <div className="flex items-center gap-3.5 select-none">
                  <div className="w-10 h-10 bg-[#C9A646]/10 text-[#C9A646] flex items-center justify-center rounded-xl border border-[#C9A646]/20">
                    <Info className="w-5.5 h-5.5 select-none" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-sans font-black text-zinc-950 uppercase tracking-widest leading-none select-none">
                      We do not store any payment information.
                    </h5>
                    <p className="text-[10px] font-sans font-bold text-zinc-400 select-none leading-tight mt-1 uppercase tracking-wider">
                      All payments are handled securely via WhatsApp.
                    </p>
                  </div>
                </div>
                <div className="p-2 px-3 border border-[#C9A646]/20 bg-white rounded-xl flex items-center gap-2 select-none shadow-sm">
                  <Shield className="w-4 h-4 text-[#C9A646]" />
                  <span className="text-[9px] font-sans font-black uppercase text-zinc-800 select-none tracking-wider">
                    Secure & Trusted
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 select-none items-start">
                {/* Form parameters Column */}
                <div className="xl:col-span-2 space-y-6">
                  {/* Option cards Form panel */}
                  <Card className="space-y-6 select-none shadow-premium flex flex-col justify-between h-full border border-[#F4F4F6]">
                    <div className="space-y-5">
                      <h3 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-widest leading-none select-none mb-1">
                        Send Invoice / Payment Details
                      </h3>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block leading-none">
                          Select Order
                        </label>
                        <Select
                          value={paymentOrder?.id || ""}
                          onChange={(e) => {
                            const found = userOrders.find((o) => o.id === e.target.value)
                            if (found) setPaymentOrder(found)
                          }}
                        >
                          {userOrders.map((o) => (
                            <option key={o.id} value={o.id}>
                              Order ID: {o.order_id} ({o.jewellery_type} • {o.weight} g • {o.status})
                            </option>
                          ))}
                        </Select>
                      </div>

                      <div className="space-y-3 pt-1.5 select-none">
                        <label className="text-[10px] font-sans font-black uppercase tracking-widest text-zinc-400 select-none block mb-1.5 leading-none">
                          Select What You Want to Send
                        </label>

                        {/* Custom Card Style Checklist option selections */}
                        <div className="grid grid-cols-1 gap-3.5 select-none">
                          {[
                            {
                              id: "Invoice",
                              title: "Invoice",
                              desc: "Send order invoice and amount details",
                              icon: FileText,
                            },
                            {
                              id: "Payment Details",
                              title: "Payment Details",
                              desc: "Send payment instructions and details",
                              icon: Clipboard,
                            },
                          ].map((opt) => {
                            const Icon = opt.icon
                            const isSel = paymentOption === opt.id
                            return (
                              <div
                                key={opt.id}
                                onClick={() => setPaymentOption(opt.id as any)}
                                className={`p-4 border rounded-[20px] flex items-center justify-between cursor-pointer transition duration-305 select-none ${
                                  isSel
                                    ? "bg-[#C9A646]/5 border-[#C9A646] ring-2 ring-[#C9A646]/5 select-none shadow-sm"
                                    : "bg-white border-[#F4F4F6] hover:bg-zinc-50/40"
                                }`}
                              >
                                <div className="flex items-center gap-4 select-none">
                                  <div
                                    className={`w-5 h-5 rounded-full border flex items-center justify-center select-none transition ${
                                      isSel
                                        ? "bg-[#C9A646] border-[#C9A646] text-white"
                                        : "border-zinc-300 text-transparent"
                                    }`}
                                  >
                                    <CheckCircle className="w-3.5 h-3.5 select-none" />
                                  </div>
                                  <div className="w-10 h-10 border border-[#F4F4F6] bg-zinc-50 rounded-xl flex items-center justify-center text-[#C9A646] select-none shadow-sm">
                                    <Icon className="w-4.5 h-4.5 select-none" />
                                  </div>
                                  <div className="leading-none select-none">
                                    <h4 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-wide leading-none select-none">
                                      {opt.title}
                                    </h4>
                                    <span className="text-[9.5px] font-sans font-bold text-zinc-400 block mt-1.5 select-none leading-none">
                                      {opt.desc}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* Attention grabber callout */}
                      <div className="p-4 bg-[#C9A646]/5 border border-[#C9A646]/20 rounded-2xl flex items-start gap-3 select-none mt-2 shadow-sm">
                        <Shield className="w-5 h-5 flex-shrink-0 select-none text-[#C9A646] mt-0.5" />
                        <div className="select-none leading-normal">
                          <h6 className="text-[10px] font-sans font-black text-zinc-950 uppercase tracking-widest leading-none select-none mb-1">
                            Important Security Note
                          </h6>
                          <p className="text-[9.5px] font-sans font-bold text-zinc-500 select-none leading-relaxed">
                            You will be redirected to WhatsApp. Please do not share sensitive billing or card details on any unencrypted platforms.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Primary Submit actions button */}
                    <div className="flex justify-end pt-5 select-none mt-auto border-t border-[#F4F4F6]">
                      <a
                        href={`https://wa.me/919876543210?text=I'd like to get the ${paymentOption} for my order #${paymentOrder?.order_id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto"
                      >
                        <Button variant="gold" className="w-full h-11 px-8 gap-2">
                          <Phone className="w-4 h-4" /> Send on WhatsApp
                        </Button>
                      </a>
                    </div>
                  </Card>
                </div>

                {/* Right Column drawer panel */}
                <div className="space-y-6 select-none">
                  {/* Order Summary details card inside right column */}
                  {paymentOrder ? (
                    <Card className="space-y-5 select-none shadow-premium h-full flex flex-col justify-between border border-[#F4F4F6] min-h-[460px]">
                      <div className="space-y-4 select-none">
                        <div className="flex justify-between items-center border-b border-[#F4F4F6] pb-4 select-none leading-none">
                          <h4 className="text-xs font-sans font-black text-zinc-950 uppercase tracking-widest leading-none select-none">
                            Order Summary
                          </h4>
                          <button
                            onClick={() => setActiveTab("my_orders")}
                            className="text-[9.5px] font-sans font-black text-[#C9A646] hover:text-[#B3933C] uppercase tracking-wider select-none leading-none flex items-center gap-1 transition cursor-pointer"
                          >
                            View Ledger &gt;
                          </button>
                        </div>

                        <div className="flex items-center gap-4 select-none">
                          <div className="w-16 h-16 border border-zinc-100 rounded-xl overflow-hidden bg-zinc-50 select-none flex-shrink-0 shadow-sm">
                            <img
                              src={
                                paymentOrder.images?.[0] ||
                                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=150&q=80"
                              }
                              alt="Summary"
                              className="w-full h-full object-cover select-none"
                            />
                          </div>
                          <div className="leading-none select-none">
                            <h4 className="text-xs font-sans font-bold text-zinc-900 select-none block leading-tight">
                              {paymentOrder.jewellery_type}
                            </h4>
                            <span className="text-[9px] font-sans font-black text-[#C9A646] uppercase tracking-wider select-none block mt-1.5 leading-none">
                              #{paymentOrder.order_id}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3 pt-1 select-none text-xs">
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Order ID
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {paymentOrder.order_id}
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Jewellery Type
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {paymentOrder.jewellery_type}
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Weight (g)
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {paymentOrder.weight} g
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Melting
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {paymentOrder.melting} Purity
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-100 pb-2 select-none leading-none items-center">
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider">
                              Order Date
                            </span>
                            <span className="text-xs font-sans font-bold text-zinc-800">
                              {new Date(paymentOrder.created_at).toLocaleDateString("en-US", { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                          </div>
                        </div>

                        {/* High-end instructions checklist layout timeline */}
                        <div className="space-y-3.5 pt-4 border-t border-[#F4F4F6] select-none">
                          <h4 className="text-[9px] font-sans font-black tracking-widest uppercase text-zinc-400 select-none leading-none mb-1">
                            How It Works
                          </h4>
                          <div className="space-y-2 select-none">
                            {[
                              { step: "1", text: "Select payment option." },
                              { step: "2", text: "Redirect to WhatsApp secure support." },
                              { step: "3", text: "Receive and process digital invoice." }
                            ].map((f, i) => (
                              <div key={i} className="flex items-center gap-2.5 select-none">
                                <span className="w-5 h-5 bg-gold-50 border border-[#C9A646]/20 text-[#C9A646] text-[8.5px] font-black rounded-full flex items-center justify-center select-none shadow-sm">
                                  {f.step}
                                </span>
                                <span className="text-[9.5px] font-sans font-bold text-zinc-650 select-none">
                                  {f.text}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ) : (
                    <Card className="border-dashed p-10 text-center select-none shadow-none flex flex-col items-center justify-center h-full min-h-[460px] border-2 border-zinc-200">
                      <CreditCard className="w-11 h-11 mx-auto text-zinc-300 mb-2 select-none" />
                      <h4 className="text-xs font-sans font-bold text-zinc-500 uppercase tracking-wide select-none leading-none">
                        No order selected
                      </h4>
                    </Card>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* 📖 ADDRESS BOOK VIEW */}
          {activeTab === "address_book" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 p-6 lg:p-8 overflow-y-auto select-none"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6 select-none">
                <div className="select-none leading-none">
                  <h1 className="text-2xl font-sans font-bold text-zinc-950 select-none">
                    Saved Gold Hubs
                  </h1>
                  <p className="text-[12px] font-sans font-medium text-zinc-500 select-none mt-1.5 leading-none">
                    Manage your verified delivery hubs and retail showrooms for secured gold transits.
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setAddrLabel("Home")
                    setAddrValue("")
                    setAddrCity("")
                    setAddrPhone("")
                    setIsAddingAddress(true)
                    setIsEditingAddress(null)
                  }}
                  className="h-10 px-4 border-[#C9A646] hover:bg-[#C9A646]/5 text-[#C9A646] rounded-xl font-sans font-black uppercase tracking-wider text-[10.5px] select-none flex items-center gap-1.5 transition-all shadow-[0_2px_8px_rgba(201,166,70,0.08)] leading-none"
                >
                  <PlusCircle className="w-3.5 h-3.5 select-none" /> Add New Address
                </Button>
              </div>

              {/* Grid with side panel */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 select-none">
                <div className="xl:col-span-2 space-y-6 select-none">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 select-none">
                    {addresses.map((addr) => (
                      <Card
                        key={addr.id}
                        className={`transition-all duration-300 flex flex-col justify-between relative h-full p-5 ${
                          addr.isDefault
                            ? "border border-[#C9A646] bg-[#C9A646]/[0.015] shadow-premium"
                            : "border border-zinc-100 hover:border-[#C9A646]/40 hover:shadow-premium"
                        }`}
                      >
                        {/* Header */}
                        <div className="flex justify-between items-center select-none mb-4">
                          <span
                            className={`px-2.5 py-1 text-[9px] font-sans font-black uppercase tracking-wider rounded-lg select-none leading-none ${
                              addr.isDefault
                                ? "bg-gradient-to-r from-[#D4AF37] to-[#C9A646] text-white shadow-sm"
                                : "bg-zinc-100 text-zinc-650"
                            }`}
                          >
                            {addr.label}
                          </span>
                          <div className="flex items-center gap-2 select-none">
                            <button
                              onClick={() => {
                                setAddrLabel(addr.label)
                                setAddrValue(addr.address)
                                setAddrCity(addr.city)
                                setAddrPhone(addr.phone)
                                setIsEditingAddress(addr.id)
                                setIsAddingAddress(false)
                              }}
                              className="text-zinc-400 hover:text-[#C9A646] select-none transition duration-200"
                              title="Edit Address"
                            >
                              <Edit className="w-4 h-4 select-none" />
                            </button>
                            <button
                              onClick={() => {
                                if (addresses.length > 1) {
                                  setAddresses(addresses.filter((a) => a.id !== addr.id))
                                }
                              }}
                              className="text-zinc-400 hover:text-red-650 select-none transition duration-200"
                              title="Delete Address"
                            >
                              <Trash className="w-4 h-4 select-none" />
                            </button>
                          </div>
                        </div>

                        {/* Middle info */}
                        <div className="flex items-start gap-3.5 flex-1 mb-4 select-none">
                          <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100/85 flex items-center justify-center flex-shrink-0 select-none text-zinc-650">
                            {addr.label === "Office" ? (
                              <Briefcase className="w-4.5 h-4.5 select-none" />
                            ) : addr.label === "Shop" ? (
                              <Store className="w-4.5 h-4.5 select-none" />
                            ) : (
                              <Home className="w-4.5 h-4.5 select-none" />
                            )}
                          </div>
                          <div className="select-none leading-snug">
                            <p className="text-[11px] font-sans font-bold text-zinc-800 select-none">
                              {addr.address},
                            </p>
                            <p className="text-[11px] font-sans font-bold text-zinc-800 select-none">
                              {addr.city}
                            </p>
                            <p className="text-[9px] font-sans font-black uppercase text-zinc-400 tracking-wider select-none mt-1">
                              {addr.country}
                            </p>
                            <p className="text-[9.5px] font-sans font-bold text-zinc-700 select-none mt-2 leading-none">
                              Phone: <span className="text-zinc-950 font-sans font-semibold">{addr.phone}</span>
                            </p>
                          </div>
                        </div>

                        {/* Footer - Set As Default Toggle */}
                        <div className="border-t border-zinc-100/80 pt-3 flex items-center justify-center select-none">
                          {addr.isDefault ? (
                            <span className="text-[10px] font-sans font-black text-[#C9A646] flex items-center gap-1.5 select-none leading-none uppercase tracking-wider">
                              ★ Default Hub
                            </span>
                          ) : (
                            <button
                              onClick={() => {
                                setAddresses(
                                  addresses.map((a) => ({
                                    ...a,
                                    isDefault: a.id === addr.id,
                                  }))
                                )
                              }}
                              className="text-[10px] font-sans font-black text-zinc-400 hover:text-[#C9A646] uppercase tracking-wider select-none transition flex items-center gap-1.5 leading-none"
                            >
                              ☆ Set as Default
                            </button>
                          )}
                        </div>
                      </Card>
                    ))}
                  </div>

                  {/* Encryption Banner */}
                  <div className="p-3.5 bg-emerald-50/40 border border-emerald-100/60 rounded-xl flex items-center gap-3 mt-5 select-none">
                    <Shield className="w-4 h-4 text-emerald-600 select-none" />
                    <span className="text-[10px] font-sans font-bold text-emerald-800 select-none leading-none uppercase tracking-wider">
                      SSL-secured & encrypted transit address mapping.
                    </span>
                  </div>
                </div>

                {/* Right side guidelines card */}
                <Card className="h-fit space-y-4">
                  <div className="w-10 h-10 rounded-full bg-gold-50 border border-[#C9A646]/20 flex items-center justify-center select-none text-[#C9A646] mb-1">
                    <MapPin className="w-4.5 h-4.5 select-none" />
                  </div>
                  <div>
                    <h3 className="text-xs font-sans font-black uppercase text-zinc-950 tracking-wider select-none leading-none">
                      Address Guidelines
                    </h3>
                    <p className="text-[10.5px] font-sans font-medium text-zinc-500 select-none mt-1.5 leading-relaxed">
                      These verified addresses are linked to your logistics portal to ensure secured, fully insured gold transit and quick checkout.
                    </p>
                  </div>
                  <hr className="my-1 border-zinc-100" />
                  <div className="space-y-3.5 select-none">
                    {[
                      { icon: Shield, text: "High-security encrypted address logs." },
                      { icon: CheckCircle, text: "Instant sync with multi-carrier delivery lines." },
                      { icon: Award, text: "Toggle your primary gold collection hub instantly." }
                    ].map((feat, fIdx) => {
                      const FeatIcon = feat.icon
                      return (
                        <div key={fIdx} className="flex items-start gap-2.5 select-none">
                          <FeatIcon className="w-3.5 h-3.5 text-[#C9A646] select-none mt-0.5" />
                          <p className="text-[10px] font-sans font-bold text-zinc-650 select-none leading-normal">
                            {feat.text}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </Card>
              </div>

              {/* Create/Edit Modal Overlay Inside Container */}
              <Dialog
                isOpen={isAddingAddress || isEditingAddress !== null}
                onClose={() => {
                  setIsAddingAddress(false)
                  setIsEditingAddress(null)
                }}
                title={isAddingAddress ? "Add New Gold Hub" : "Edit Gold Hub"}
              >
                <div className="space-y-4 select-none">
                  <div>
                    <label className="block text-[9.5px] font-sans font-black uppercase tracking-widest text-zinc-405 mb-1.5 leading-none">
                      Address Type/Label
                    </label>
                    <Select
                      value={addrLabel}
                      onChange={(e) => setAddrLabel(e.target.value)}
                    >
                      <option>Home</option>
                      <option>Office</option>
                      <option>Shop</option>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-[9.5px] font-sans font-black uppercase tracking-widest text-zinc-405 mb-1.5 leading-none">
                      Street Address
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. 123, Gold Street, Sarafa Bazaar"
                      value={addrValue}
                      onChange={(e) => setAddrValue(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[9.5px] font-sans font-black uppercase tracking-widest text-zinc-405 mb-1.5 leading-none">
                      City, State & Pincode
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. Indore, Madhya Pradesh - 452001"
                      value={addrCity}
                      onChange={(e) => setAddrCity(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[9.5px] font-sans font-black uppercase tracking-widest text-zinc-405 mb-1.5 leading-none">
                      Phone Number
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. +91 98765 43210"
                      value={addrPhone}
                      onChange={(e) => setAddrPhone(e.target.value)}
                    />
                  </div>

                  <div className="pt-3 select-none">
                    <Button
                      variant="gold"
                      className="w-full h-11"
                      onClick={() => {
                        if (!addrValue || !addrCity) return
                        if (isAddingAddress) {
                          const newAddr = {
                            id: "addr-" + Date.now(),
                            label: addrLabel,
                            address: addrValue,
                            city: addrCity,
                            country: "India",
                            phone: addrPhone || "+91 98765 43210",
                            isDefault: false,
                          }
                          setAddresses([...addresses, newAddr])
                        } else if (isEditingAddress) {
                          setAddresses(
                            addresses.map((a) =>
                              a.id === isEditingAddress
                                ? {
                                    ...a,
                                    label: addrLabel,
                                    address: addrValue,
                                    city: addrCity,
                                    phone: addrPhone,
                                  }
                                : a
                            )
                          )
                        }
                        setIsAddingAddress(false)
                        setIsEditingAddress(null)
                      }}
                    >
                      {isAddingAddress ? "Save New Gold Hub" : "Update Hub Details"}
                    </Button>
                  </div>
                </div>
              </Dialog>
            </motion.div>
          )}

          {/* 📞 HELP & SUPPORT VIEW */}
          {activeTab === "help_support" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 p-6 lg:p-8 overflow-y-auto select-none"
            >
              <div className="mb-6 select-none leading-none">
                <h1 className="text-2xl font-sans font-bold text-zinc-950 select-none">
                  Help & Support
                </h1>
                <p className="text-[12px] font-sans font-medium text-zinc-500 select-none mt-1.5 leading-none">
                  Connect with our bespoke designers and logistics desk.
                </p>
              </div>

              {/* 3 cards at top */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 select-none">
                {[
                  {
                    id: "track_order",
                    title: "Track Your Order",
                    desc: "Check order status and live updates",
                    icon: Package,
                  },
                  {
                    id: "payment",
                    title: "Payment Help",
                    desc: "Payment methods, invoices and transactions",
                    icon: CreditCard,
                  },
                  {
                    id: "custom_design",
                    title: "Custom Design Help",
                    desc: "Get help with your custom gold pieces",
                    icon: PlusCircle,
                  },
                ].map((hlp) => {
                  const Icon = hlp.icon
                  return (
                    <Card
                      key={hlp.id}
                      onClick={() => setActiveTab(hlp.id as any)}
                      className="p-5 hover:border-[#C9A646]/40 flex items-start gap-4 text-left select-none transition-all duration-300 cursor-pointer active:scale-98 shadow-sm hover:shadow-premium group"
                    >
                      <div className="w-11 h-11 bg-gold-50 border border-[#C9A646]/10 text-[#C9A646] rounded-full flex items-center justify-center flex-shrink-0 select-none group-hover:scale-110 transition duration-300">
                        <Icon className="w-5 h-5 select-none" />
                      </div>
                      <div className="select-none leading-tight">
                        <h4 className="text-[11px] font-sans font-black uppercase tracking-wider text-zinc-950 select-none leading-none mb-1.5">
                          {hlp.title}
                        </h4>
                        <p className="text-[10px] font-sans font-medium text-zinc-500 select-none mt-1 leading-normal">
                          {hlp.desc}
                        </p>
                      </div>
                    </Card>
                  )
                })}
              </div>

              {/* Two columns for FAQs and Form */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 select-none">
                {/* FAQ Column */}
                <div className="select-none space-y-4">
                  <h3 className="text-xs font-sans font-black text-zinc-955 select-none uppercase tracking-widest leading-none">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-3.5 select-none">
                    {[
                      {
                        q: "How do I place a custom gold order?",
                        a: "Go to the Custom Design tab, upload design images, describe details (weight, melting purity), and add advance via WhatsApp.",
                      },
                      {
                        q: "How can I track my order?",
                        a: "Enter the gold reference ID in the Track Order section to view live workflow production updates.",
                      },
                      {
                        q: "What is the payment process?",
                        a: "We support partial advance and balance payments. Secure ledger invoices can be generated anytime.",
                      },
                      {
                        q: "How long does custom delivery take?",
                        a: "Standard bespoke jewelry production and insured delivery usually take 7-10 business days.",
                      },
                      {
                        q: "Can I make changes to my order?",
                        a: "Specifications can only be updated before the production line reaches the 'In Production' state.",
                      },
                      {
                        q: "What is your return and refund policy?",
                        a: "As gold pieces are custom fabricated, returns are managed strictly based on verified weight & purity tolerances.",
                      },
                    ].map((faq, fIdx) => {
                      const isOpen = expandedFaq === fIdx
                      return (
                        <div
                          key={fIdx}
                          className={`border rounded-xl bg-white select-none overflow-hidden transition-all duration-300 ${
                            isOpen ? "border-[#C9A646]/30 shadow-premium" : "border-zinc-105/90 hover:border-zinc-200"
                          }`}
                        >
                          <button
                            onClick={() => setExpandedFaq(isOpen ? null : fIdx)}
                            className="w-full p-4 flex justify-between items-center text-left select-none hover:bg-zinc-50/20 transition-all duration-200"
                          >
                            <span className="text-[11.5px] font-sans font-bold text-zinc-900 leading-none">
                              {faq.q}
                            </span>
                            <span className={`text-[#C9A646] font-bold text-xs select-none transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}>
                              {isOpen ? "−" : "+"}
                            </span>
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="bg-[#FCFCFD]/50 border-t border-zinc-50 select-none overflow-hidden"
                              >
                                <div className="p-4">
                                  <p className="text-[10px] font-sans font-medium text-zinc-500 leading-relaxed select-none">
                                    {faq.a}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    })}
                  </div>

                  <div className="pt-2 select-none">
                    <button
                      onClick={() => setExpandedFaq(0)}
                      className="text-[10.5px] font-sans font-black text-[#C9A646] hover:text-[#B3933C] select-none transition flex items-center gap-1 leading-none uppercase tracking-wider"
                    >
                      View All FAQs <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Contact Support Column */}
                <Card className="space-y-6">
                  <div>
                    <h3 className="text-xs font-sans font-black text-zinc-950 select-none uppercase tracking-widest leading-none">
                      Contact Support Hub
                    </h3>
                    <p className="text-[10.5px] font-sans font-medium text-zinc-500 select-none mt-1.5 leading-none">
                      Have questions about your pieces? Message our master concierge.
                    </p>
                  </div>

                  <div className="space-y-5 select-none">
                    {/* Send Message Form */}
                    <div className="space-y-4.5 select-none">
                      <p className="text-[9.5px] font-sans font-black uppercase text-zinc-400 tracking-widest leading-none select-none">
                        Send Concierge Message
                      </p>
                      <div className="space-y-3.5 select-none">
                        <div className="relative select-none">
                          <User className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400 select-none" />
                          <Input
                            type="text"
                            placeholder="Your Full Name"
                            value={supportName}
                            onChange={(e) => setSupportName(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                        <div className="relative select-none">
                          <Clipboard className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400 select-none" />
                          <Input
                            type="text"
                            placeholder="Order ID (Optional)"
                            value={supportOrderId}
                            onChange={(e) => setSupportOrderId(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                        <div className="relative select-none">
                          <Textarea
                            placeholder="Type your message here... Our designers will review."
                            rows={3}
                            value={supportMsg}
                            onChange={(e) => setSupportMsg(e.target.value)}
                          />
                        </div>
                        <Button
                          variant="gold"
                          onClick={() => {
                            setSupportName("")
                            setSupportOrderId("")
                            setSupportMsg("")
                            alert("Message sent successfully! Our concierge team will get back to you shortly.")
                          }}
                          className="w-full h-11"
                        >
                          Send Message
                        </Button>
                      </div>
                    </div>

                    <hr className="my-2 border-zinc-100" />

                    {/* Chat on WhatsApp */}
                    <div className="space-y-3.5 select-none">
                      <p className="text-[9.5px] font-sans font-black uppercase text-zinc-400 tracking-widest leading-none select-none">
                        Instant WhatsApp Chat
                      </p>
                      <div className="p-4 bg-emerald-50/40 border border-emerald-100/60 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
                        <div className="flex items-center gap-3.5 select-none text-left">
                          <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center select-none flex-shrink-0">
                            <Phone className="w-4.5 h-4.5 select-none" />
                          </div>
                          <div className="select-none leading-normal">
                            <h5 className="text-[10.5px] font-sans font-black text-zinc-900 uppercase tracking-wide leading-none select-none mb-1">
                              Instant Concierge Chat
                            </h5>
                            <span className="text-[9.5px] font-sans font-medium text-zinc-500 leading-none select-none block">
                              Connect directly with our workshop managers.
                            </span>
                          </div>
                        </div>
                        <a
                          href="https://wa.me/919876543210"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto"
                        >
                          <Button
                            variant="default"
                            className="bg-emerald-600 hover:bg-emerald-700 hover:brightness-105 active:scale-98 w-full sm:w-auto h-10 rounded-xl px-4 text-[9.5px] font-sans font-black uppercase tracking-wider text-white"
                          >
                            Chat Now
                          </Button>
                        </a>
                      </div>
                    </div>

                    <hr className="my-2 border-zinc-100" />

                    {/* Other ways to reach us */}
                    <div className="space-y-3.5 select-none">
                      <p className="text-[9.5px] font-sans font-black uppercase text-zinc-400 tracking-widest leading-none select-none">
                        Direct Channels
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 select-none">
                        <div className="p-3 bg-zinc-50/50 border border-zinc-200/60 rounded-xl text-left select-none h-full flex flex-col justify-between">
                          <div className="flex items-center gap-2 select-none mb-1.5">
                            <Phone className="w-3.5 h-3.5 text-[#C9A646] select-none" />
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-800 tracking-wider leading-none">
                              Call Us
                            </span>
                          </div>
                          <p className="text-[10.5px] font-sans font-black text-zinc-950 select-none leading-none mb-1">
                            +91 98765 43210
                          </p>
                          <p className="text-[8.5px] font-sans font-semibold text-zinc-400 select-none leading-none">
                            10 AM - 7 PM
                          </p>
                        </div>
                        <div className="p-3 bg-zinc-50/50 border border-zinc-200/60 rounded-xl text-left select-none h-full flex flex-col justify-between">
                          <div className="flex items-center gap-2 select-none mb-1.5">
                            <FileText className="w-3.5 h-3.5 text-[#C9A646] select-none" />
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-800 tracking-wider leading-none">
                              Email Us
                            </span>
                          </div>
                          <p className="text-[10.5px] font-sans font-black text-zinc-950 select-none leading-none mb-1 truncate">
                            support@aurelius.com
                          </p>
                          <p className="text-[8.5px] font-sans font-semibold text-zinc-400 select-none leading-none">
                            24h Response
                          </p>
                        </div>
                        <div className="p-3 bg-zinc-50/50 border border-zinc-200/60 rounded-xl text-left select-none h-full flex flex-col justify-between">
                          <div className="flex items-center gap-2 select-none mb-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#C9A646] select-none" />
                            <span className="text-[9px] font-sans font-black uppercase text-zinc-800 tracking-wider leading-none">
                              Working Hours
                            </span>
                          </div>
                          <p className="text-[10.5px] font-sans font-black text-zinc-950 select-none leading-none mb-1">
                            Mon - Sat
                          </p>
                          <p className="text-[8.5px] font-sans font-semibold text-zinc-400 select-none leading-none">
                            Sun: Closed
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}
          
        </main>
      </div>

      {/* 🧭 GLOBAL BOTTOM FOOTER */}
      <footer className="bg-[#08080A] border-t border-zinc-900/80 py-3.5 px-6 select-none relative z-30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-400 text-[9px] font-sans font-black uppercase tracking-widest select-none">
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2 select-none">
            <div className="flex items-center gap-2.5 select-none hover:text-[#C9A646] transition-colors duration-200">
              <Shield className="w-3.5 h-3.5 text-[#C9A646]" />
              <span className="font-semibold tracking-wider text-zinc-300">100% Hallmarked Gold</span>
            </div>
            <div className="flex items-center gap-2.5 select-none hover:text-[#C9A646] transition-colors duration-200">
              <Clipboard className="w-3.5 h-3.5 text-[#C9A646]" />
              <span className="font-semibold tracking-wider text-zinc-300">Secure Payments</span>
            </div>
            <div className="flex items-center gap-2.5 select-none hover:text-[#C9A646] transition-colors duration-200">
              <Truck className="w-3.5 h-3.5 text-[#C9A646]" />
              <span className="font-semibold tracking-wider text-zinc-300">Insured Delivery</span>
            </div>
            <div className="flex items-center gap-2.5 select-none hover:text-[#C9A646] transition-colors duration-200">
              <Headphones className="w-3.5 h-3.5 text-[#C9A646]" />
              <span className="font-semibold tracking-wider text-zinc-300">24/7 Support</span>
            </div>
          </div>
          <div className="text-zinc-500 text-[8px] font-sans font-bold tracking-widest select-none uppercase">
            &copy; 2026 AURELIUS GOLD MANAGEMENT
          </div>
        </div>
      </footer>

      {/* 🟢 FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-14 right-6 w-12 h-12 bg-[#25D366] hover:bg-[#20ba59] border-2 border-white text-white rounded-full flex items-center justify-center select-none shadow-[0_8px_24px_rgba(37,211,102,0.35)] transition-all transform hover:scale-110 z-50 animate-bounce"
        title="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6.5 h-6.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.158 5.278 5.435 0 11.942 0c3.151 0 6.115 1.23 8.344 3.463 2.228 2.233 3.454 5.2 3.453 8.353-.001 6.661-5.278 11.936-11.785 11.936-1.996-.001-3.957-.507-5.694-1.468L0 .057zM6.551 4.71c-.244-.543-.5-.552-.731-.563-.19-.009-.408-.008-.625-.008-.217 0-.57.081-.868.408-.299.326-1.141 1.114-1.141 2.717 0 1.603 1.168 3.151 1.331 3.369.163.217 2.243 3.593 5.511 4.882.779.307 1.385.49 1.859.641.782.247 1.494.212 2.056.128.627-.094 1.927-.788 2.199-1.549.271-.76.271-1.413.19-1.549-.082-.136-.299-.217-.625-.381-.326-.163-1.928-.951-2.226-1.06-.299-.108-.516-.163-.734.163-.217.326-.842 1.06-.1.217h-.569c-.082-.136-.312-.239-.625-.393-.312-.153-1.282-.524-2.443-1.56-.902-.804-1.512-1.796-1.689-2.099-.177-.302-.019-.465.134-.617.137-.137.311-.354.466-.531.155-.177.207-.302.311-.504.103-.201.052-.381-.026-.543z" />
        </svg>
      </a>
    </div>
  )
}

