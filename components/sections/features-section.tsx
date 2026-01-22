"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

function BudgetAnimation() {
  const [percentage, setPercentage] = useState(100)

  useEffect(() => {
    const interval = setInterval(() => {
      setPercentage((prev) => (prev <= 20 ? 100 : prev - 15))
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center h-full gap-3">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-secondary"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            className="text-emerald"
            initial={{ pathLength: 1 }}
            animate={{ pathLength: percentage / 100 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              strokeDasharray: "251.2",
              strokeDashoffset: 0,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-semibold text-foreground">{percentage}%</span>
        </div>
      </div>
      <span className="text-sm text-muted-foreground">Budget Left</span>
    </div>
  )
}

function CurrencyAnimation() {
  const [currency, setCurrency] = useState(0)
  const currencies = ["$", "€", "£", "¥"]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrency((prev) => (prev + 1) % currencies.length)
    }, 1000)
    return () => clearInterval(interval)
  }, [currencies.length])

  return (
    <div className="flex items-center justify-center h-full">
      <motion.span
        key={currency}
        className="font-serif text-6xl md:text-8xl text-foreground"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        {currencies[currency]}
      </motion.span>
    </div>
  )
}

function SpendingCategories() {
  const categories = [
    { name: "Food", percent: 35, color: "bg-emerald" },
    { name: "Transport", percent: 20, color: "bg-foreground" },
    { name: "Bills", percent: 30, color: "bg-slate" },
    { name: "Other", percent: 15, color: "bg-border" },
  ]

  return (
    <div className="flex flex-col gap-2 h-full justify-center px-4">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.name}
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <div className="w-16 text-xs text-muted-foreground">{cat.name}</div>
          <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${cat.color} rounded-full`}
              initial={{ width: 0 }}
              whileInView={{ width: `${cat.percent}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            />
          </div>
          <span className="text-xs text-foreground w-8">{cat.percent}%</span>
        </motion.div>
      ))}
    </div>
  )
}

export function FeaturesSection() {
  return (
    <section id="features" className="bg-background px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-muted-foreground text-sm uppercase tracking-widest mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Features
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Budget Tracking Card */}
          <motion.div
            className="bg-surface border border-border rounded-xl p-8 min-h-[280px] flex flex-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 0.98 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.2 }}
            data-clickable
          >
            <div className="flex-1">
              <BudgetAnimation />
            </div>
            <div className="mt-4">
              <h3 className="font-serif text-xl text-foreground">Budget Tracking</h3>
              <p className="text-muted-foreground text-sm mt-1">Set monthly budgets and track spending in real-time.</p>
            </div>
          </motion.div>

          {/* Multi-Currency Card */}
          <motion.div
            className="bg-surface border border-border rounded-xl p-8 min-h-[280px] flex flex-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 0.98 }}
            whileTap={{ scale: 0.96 }}
            data-clickable
          >
            <div className="flex-1">
              <CurrencyAnimation />
            </div>
            <div className="mt-4">
              <h3 className="font-serif text-xl text-foreground">Multi-Currency</h3>
              <p className="text-muted-foreground text-sm mt-1">Track expenses in any currency you prefer.</p>
            </div>
          </motion.div>

          {/* Spending Insights Card */}
          <motion.div
            className="bg-surface border border-border rounded-xl p-8 min-h-[280px] flex flex-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 0.98 }}
            whileTap={{ scale: 0.96 }}
            data-clickable
          >
            <div className="flex-1">
              <SpendingCategories />
            </div>
            <div className="mt-4">
              <h3 className="font-serif text-xl text-foreground">Smart Insights</h3>
              <p className="text-muted-foreground text-sm mt-1">See where your money goes with detailed breakdowns.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
