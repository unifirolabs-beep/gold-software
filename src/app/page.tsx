"use client"

import * as React from "react"
import { useStore, generateCustomerId } from "@/lib/store"
import { useRouter } from "next/navigation"
import { Button, Input, Card, Select } from "@/components/ui"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Layout, UserCircle, Briefcase, KeyRound } from "lucide-react"

export default function AuthPage() {
  const router = useRouter()
  const users = useStore((s) => s.users)
  const addUser = useStore((s) => s.addUser)
  const setCurrentUser = useStore((s) => s.setCurrentUser)

  const [mode, setMode] = React.useState<"login" | "register">("login")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [fullName, setFullName] = React.useState("")
  const [shopName, setShopName] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [address, setAddress] = React.useState("")
  const [role, setRole] = React.useState<"customer" | "admin">("customer")
  const [error, setError] = React.useState("")

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (mode === "login") {
      const found = users.find((u) => u.email === email)
      if (!found) {
        setError("Invalid credentials. Try using one of our demo accounts below.")
        return
      }
      setCurrentUser(found)
      if (found.role === "admin") {
        router.push("/admin")
      } else {
        router.push("/client")
      }
    } else {
      if (!email || !password || !fullName) {
        setError("Please complete all mandatory registration fields.")
        return
      }

      if (users.find((u) => u.email === email)) {
        setError("A user with this email address already exists.")
        return
      }

      const newUser = {
        id: "user-" + Math.random().toString(36).substring(2, 11),
        email,
        role,
        full_name: fullName,
        shop_name: role === "customer" ? shopName : undefined,
        phone: role === "customer" ? phone : undefined,
        address: role === "customer" ? address : undefined,
        customer_id: role === "customer" ? generateCustomerId(fullName) : undefined,
      }

      addUser(newUser)
      setCurrentUser(newUser)
      if (newUser.role === "admin") {
        router.push("/admin")
      } else {
        router.push("/client")
      }
    }
  }

  const loginDemoUser = (role: "admin" | "customer") => {
    const demoEmail = role === "admin" ? "admin@gold.com" : "client@gold.com"
    const user = users.find((u) => u.email === demoEmail)
    if (user) {
      setCurrentUser(user)
      router.push(role === "admin" ? "/admin" : "/client")
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6 bg-[#FCFCFD] overflow-hidden relative select-none antialiased">
      
      {/* 🔮 FLOATING GOLD AMBIENCE BACKDROP */}
      <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none opacity-45">
        <motion.div
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.15, 0.9, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-[#C9A646]/10 to-[#AA8632]/5 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -40, 50, 0],
            y: [0, 50, -60, 0],
            scale: [1, 0.9, 1.2, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-gradient-to-bl from-[#C9A646]/10 to-[#AA8632]/5 blur-[120px]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10 select-none"
      >
        {/* Brand logo header */}
        <div className="text-center mb-8 select-none leading-none">
          <div className="inline-flex items-center justify-center w-12 h-12 border border-[#C9A646]/20 bg-white mb-4 select-none rounded-2xl shadow-premium group cursor-pointer hover:border-[#C9A646]/50 transition-all duration-300">
            <span className="text-[#C9A646] font-sans font-black text-base tracking-widest select-none uppercase">A</span>
          </div>
          <h1 className="text-3xl font-sans font-black text-zinc-950 tracking-widest uppercase select-none leading-none">
            AURELIUS
          </h1>
          <p className="text-[9px] font-sans text-zinc-400 mt-2.5 uppercase font-black tracking-widest select-none leading-none">
            Gold Management Portal
          </p>
        </div>

        {/* Glassmorphic Portal Container Card */}
        <Card className="border border-zinc-100 bg-white/80 backdrop-blur-md p-7 shadow-premium select-none rounded-[24px]">
          
          {/* Animated active sliding background pill selector */}
          <div className="flex bg-zinc-50 border border-zinc-100 rounded-xl p-1 mb-6 select-none relative h-11 items-center">
            {([
              { id: "login", label: "Sign In" },
              { id: "register", label: "Enrollment" }
            ] as const).map((tab) => {
              const isActive = mode === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`flex-1 py-2 text-[10px] font-sans uppercase tracking-widest transition-all select-none relative z-10 font-black h-full flex items-center justify-center ${
                    isActive ? "text-[#C9A646]" : "text-zinc-400 hover:text-zinc-700"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeAuthTab"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      className="absolute inset-0 bg-white border border-zinc-100 shadow-sm rounded-lg z-[-1]"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <form onSubmit={handleAuth} className="space-y-4 select-none">
            <AnimatePresence mode="wait">
              {mode === "register" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4 select-none overflow-hidden"
                >
                  <div>
                    <label className="text-[9px] font-sans font-black text-zinc-400 tracking-widest uppercase mb-1.5 flex items-center gap-2 select-none leading-none">
                      <UserCircle className="w-3.5 h-3.5 select-none text-zinc-400" /> Full Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter your name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-sans font-black text-zinc-400 tracking-widest uppercase mb-1.5 flex items-center gap-2 select-none leading-none">
                      <Briefcase className="w-3.5 h-3.5 select-none text-zinc-400" /> Tier Level
                    </label>
                    <Select
                      value={role}
                      onChange={(e) => setRole(e.target.value as any)}
                    >
                      <option value="customer">Client (Customer)</option>
                      <option value="admin">Operational Admin</option>
                    </Select>
                  </div>

                  {role === "customer" && (
                    <div className="space-y-4 select-none">
                      <div>
                        <label className="text-[9.5px] font-sans font-black text-zinc-400 tracking-widest uppercase mb-1.5 block select-none leading-none">
                          Company Name
                        </label>
                        <Input
                          type="text"
                          placeholder="e.g. Aurelius Gold Studio"
                          value={shopName}
                          onChange={(e) => setShopName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-[9.5px] font-sans font-black text-zinc-400 tracking-widest uppercase mb-1.5 block select-none leading-none">
                          Business Phone Number
                        </label>
                        <Input
                          type="tel"
                          placeholder="e.g. +91 9876543210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-[9.5px] font-sans font-black text-zinc-400 tracking-widest uppercase mb-1.5 block select-none leading-none">
                          Mailing Address
                        </label>
                        <Input
                          type="text"
                          placeholder="e.g. 101 Aurelius Street"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="text-[9px] font-sans font-black text-zinc-400 tracking-widest uppercase mb-1.5 flex items-center gap-2 select-none leading-none">
                <Layout className="w-3.5 h-3.5 select-none text-zinc-400" /> Email Address
              </label>
              <Input
                type="email"
                placeholder="e.g. admin@gold.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[9px] font-sans font-black text-zinc-400 tracking-widest uppercase mb-1.5 flex items-center gap-2 select-none leading-none">
                <KeyRound className="w-3.5 h-3.5 select-none text-zinc-400" /> Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-[11px] text-red-500 font-bold p-3 border border-red-100 bg-red-50/50 select-none rounded-xl leading-normal">
                {error}
              </p>
            )}

            <Button type="submit" variant="gold" className="w-full h-11 text-[10px] font-sans uppercase tracking-widest font-black select-none mt-2 shadow-sm">
              {mode === "login" ? "Confirm Authority" : "Enroll Member"}
            </Button>
          </form>

          {/* Luxury White & Gold Operational portal triggers */}
          <div className="mt-6 border-t border-zinc-100 pt-5 space-y-4 select-none">
            <p className="text-[8.5px] font-sans font-black text-zinc-400 tracking-widest uppercase text-center select-none leading-none">
              Operational Portals Access
            </p>
            <div className="grid grid-cols-2 gap-3 select-none">
              <Button
                onClick={() => loginDemoUser("admin")}
                variant="outline"
                size="md"
                className="font-black h-10 text-[9.5px] uppercase tracking-wider select-none border-[#C9A646]/20 text-[#C9A646] hover:bg-[#C9A646]/5 hover:border-[#C9A646] hover:scale-105 active:scale-95 transition-all shadow-sm rounded-xl"
              >
                Admin Panel
              </Button>
              <Button
                onClick={() => loginDemoUser("customer")}
                variant="outline"
                size="md"
                className="font-black h-10 text-[9.5px] uppercase tracking-wider select-none border-[#C9A646]/20 text-[#C9A646] hover:bg-[#C9A646]/5 hover:border-[#C9A646] hover:scale-105 active:scale-95 transition-all shadow-sm rounded-xl"
              >
                Client Panel
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
