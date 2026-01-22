"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, DollarSign, Euro, PoundSterling, Banknote } from "lucide-react"

const currencies = [
  { code: "USD", symbol: "$", icon: DollarSign, name: "US Dollar" },
  { code: "EUR", symbol: "€", icon: Euro, name: "Euro" },
  { code: "GBP", symbol: "£", icon: PoundSterling, name: "British Pound" },
  { code: "JPY", symbol: "¥", icon: Banknote, name: "Japanese Yen" },
]

export function HeroSection() {
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[0])
  const [showCurrencies, setShowCurrencies] = useState(false)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background px-6 py-24">
      {/* Navigation */}
      <motion.nav
        className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto w-full"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center">
            <span className="text-background font-bold text-sm">M</span>
          </div>
          <span className="font-semibold text-foreground">Moneta</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
            Features
          </a>
          <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
            Pricing
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
            About
          </a>
        </div>
        <button className="bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors">
          Get Started
        </button>
      </motion.nav>

      {/* Hero Content */}
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          className="inline-flex items-center gap-2 bg-emerald-light text-foreground px-4 py-2 rounded-full text-sm mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="w-2 h-2 bg-emerald rounded-full" />
          Track your finances with ease
        </motion.div>

        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight text-balance"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Know exactly where
          <br />
          your money goes
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Set your monthly budget, track expenses in your preferred currency, and always know how much you have left.
          Simple, secure, stress-free.
        </motion.p>

        {/* Currency Selector */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <p className="text-sm text-muted-foreground">Select your currency to get started</p>
          <div className="relative">
            <button
              onClick={() => setShowCurrencies(!showCurrencies)}
              className="flex items-center gap-3 bg-surface border border-border px-6 py-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              data-clickable
            >
              <selectedCurrency.icon className="w-5 h-5 text-foreground" />
              <span className="font-medium text-foreground">{selectedCurrency.name}</span>
              <span className="text-muted-foreground">({selectedCurrency.code})</span>
            </button>

            {showCurrencies && (
              <motion.div
                className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl shadow-lg overflow-hidden z-10"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {currencies.map((currency) => (
                  <button
                    key={currency.code}
                    onClick={() => {
                      setSelectedCurrency(currency)
                      setShowCurrencies(false)
                    }}
                    className={`w-full flex items-center gap-3 px-6 py-3 hover:bg-secondary transition-colors ${
                      selectedCurrency.code === currency.code ? "bg-secondary" : ""
                    }`}
                    data-clickable
                  >
                    <currency.icon className="w-5 h-5 text-foreground" />
                    <span className="font-medium text-foreground">{currency.name}</span>
                    <span className="text-muted-foreground text-sm">{currency.symbol}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          className="mt-8 inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-full text-lg font-medium hover:bg-foreground/90 transition-colors"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          data-clickable
        >
          Start Tracking Free
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>

      {/* App Preview Card */}
      <motion.div
        className="mt-16 w-full max-w-md mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
      >
        <div className="bg-surface rounded-2xl shadow-xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-muted-foreground">Monthly Budget</p>
              <p className="text-3xl font-serif text-foreground">
                {selectedCurrency.symbol}3,500.00
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Remaining</p>
              <p className="text-3xl font-serif text-emerald">
                {selectedCurrency.symbol}1,247.50
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-3 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-emerald rounded-full"
              initial={{ width: 0 }}
              animate={{ width: "35.6%" }}
              transition={{ duration: 1, delay: 1.5 }}
            />
          </div>
          <p className="text-sm text-muted-foreground mt-2">35.6% of budget remaining</p>

          {/* Recent Transactions */}
          <div className="mt-6 space-y-3">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Recent</p>
            {[
              { name: "Grocery Store", amount: -85.20, category: "Food" },
              { name: "Netflix", amount: -15.99, category: "Entertainment" },
              { name: "Salary", amount: 3500.00, category: "Income" },
            ].map((tx, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-foreground">{tx.name}</p>
                  <p className="text-xs text-muted-foreground">{tx.category}</p>
                </div>
                <p className={`font-medium ${tx.amount > 0 ? "text-emerald" : "text-foreground"}`}>
                  {tx.amount > 0 ? "+" : ""}{selectedCurrency.symbol}{Math.abs(tx.amount).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-foreground/30 flex items-start justify-center p-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        >
          <div className="w-1 h-2 rounded-full bg-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  )
}
