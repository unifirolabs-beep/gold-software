import * as React from "react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// PREMIUM BUTTON - LUXURY AURELIUS GOLD STYLE
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "gold" | "destructive"
  size?: "sm" | "md" | "lg"
}

export function Button({
  className,
  variant = "default",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-sans tracking-wider uppercase font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none rounded-xl active:scale-[0.98]",
        variant === "default" && "bg-zinc-950 text-white hover:bg-zinc-800 border border-transparent shadow-sm",
        variant === "gold" && "bg-gradient-to-r from-[#D4AF37] via-[#C9A646] to-[#AA8632] text-white border border-[#C9A646]/20 hover:brightness-105 shadow-[0_4px_14px_rgba(201,166,70,0.2)] hover:shadow-[0_6px_20px_rgba(201,166,70,0.35)]",
        variant === "outline" && "border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 hover:border-zinc-300 shadow-sm",
        variant === "ghost" && "bg-transparent text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50/80",
        variant === "destructive" && "bg-red-600 text-white hover:bg-red-700 border border-transparent shadow-sm",
        size === "sm" && "h-9 px-4 rounded-lg text-[10px]",
        size === "md" && "h-11 px-5 text-[11px]",
        size === "lg" && "h-13 px-6 text-xs sm:text-sm rounded-2xl",
        className
      )}
      {...props}
    />
  )
}

// PREMIUM ROUNDED WHITE CARDS - LUXURY SYSTEM
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[20px] border border-[#F4F4F6] bg-white p-6 shadow-premium transition-all duration-300",
        className
      )}
      {...props}
    />
  )
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-lg font-sans font-bold text-zinc-900 tracking-normal", className)}
      {...props}
    />
  )
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-xs text-zinc-500 mt-1 font-sans font-medium tracking-normal", className)}
      {...props}
    />
  )
}

// PREMIUM ROUNDED INPUT WITH THIN CRISP BORDERS & SOFT ACTIVE GLOW
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "flex h-11 w-full rounded-xl border border-zinc-200 bg-[#FCFCFD]/50 px-3.5 py-2 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A646]/30 focus-visible:border-[#C9A646] disabled:cursor-not-allowed disabled:opacity-50 transition-all font-sans shadow-sm",
        className
      )}
      {...props}
    />
  )
}

// PREMIUM ROUNDED TEXTAREA
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "flex min-h-[90px] w-full rounded-xl border border-zinc-200 bg-[#FCFCFD]/50 px-3.5 py-2.5 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A646]/30 focus-visible:border-[#C9A646] disabled:cursor-not-allowed disabled:opacity-50 transition-all font-sans shadow-sm",
        className
      )}
      {...props}
    />
  )
}

// PREMIUM ROUNDED SELECT WITH ELEGANT CUSTOM CHEVRON
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export function Select({ className, children, ...props }: SelectProps) {
  return (
    <div className="relative w-full">
      <select
        className={cn(
          "flex h-11 w-full rounded-xl border border-zinc-200 bg-[#FCFCFD]/50 px-3.5 py-2 text-xs sm:text-sm text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A646]/30 focus-visible:border-[#C9A646] disabled:cursor-not-allowed disabled:opacity-50 transition-all cursor-pointer font-sans font-medium appearance-none pr-10 shadow-sm",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-zinc-400">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </div>
  )
}

// PREMIUM MODAL/DIALOG
interface DialogProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  size?: "sm" | "md" | "lg" | "xl" | "5xl"
}

export function Dialog({ isOpen, onClose, title, children, size = "md" }: DialogProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-zinc-900/25 backdrop-blur-sm transition-opacity duration-300" onClick={onClose} />
      <div className={cn(
        "relative z-50 w-full rounded-[24px] border border-[#F4F4F6] bg-white p-6 shadow-2xl animate-in fade-in-0 zoom-in-95 duration-200 select-none max-h-[90vh] flex flex-col overflow-hidden",
        size === "sm" && "max-w-sm",
        size === "md" && "max-w-xl",
        size === "lg" && "max-w-3xl",
        size === "xl" && "max-w-4xl",
        size === "5xl" && "max-w-5xl"
      )}>
        <div className="flex items-center justify-between pb-4 border-b border-[#F4F4F6] mb-5 select-none flex-shrink-0">
          <h3 className="text-lg font-sans font-bold text-zinc-950 tracking-wide uppercase select-none">{title}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-zinc-600 transition-all select-none hover:bg-zinc-50 rounded-xl border border-zinc-100"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto pr-1">
          {children}
        </div>
      </div>
    </div>
  )
}
