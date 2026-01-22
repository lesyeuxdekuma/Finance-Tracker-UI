"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { TrendingUp, TrendingDown, Wallet, PiggyBank, CreditCard, BarChart3 } from "lucide-react"

const stats = [
  {
    icon: Wallet,
    label: "Total Balance",
    value: "$12,847.50",
    change: "+2.4%",
    positive: true,
  },
  {
    icon: TrendingDown,
    label: "This Month Spent",
    value: "$2,252.50",
    change: "-18%",
    positive: true,
  },
  {
    icon: PiggyBank,
    label: "Savings Goal",
    value: "67%",
    change: "+12%",
    positive: true,
  },
]

const features = [
  {
    icon: CreditCard,
    title: "Connect Cards",
    description: "Link your bank accounts and cards for automatic tracking",
  },
  {
    icon: BarChart3,
    title: "Visual Reports",
    description: "Beautiful charts and graphs to visualize your spending",
  },
  {
    icon: TrendingUp,
    title: "Trend Analysis",
    description: "Understand your spending patterns over time",
  },
]

export function ShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50])
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -80])

  return (
    <section ref={containerRef} className="bg-secondary px-6 py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.p
          className="text-muted-foreground text-sm uppercase tracking-widest mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Dashboard Preview
        </motion.p>

        <motion.h2
          className="text-3xl md:text-5xl font-serif text-foreground mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Everything at a glance
        </motion.h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="bg-surface rounded-xl p-6 border border-border"
              style={{ y: i === 1 ? y1 : i === 2 ? y2 : 0 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              data-clickable
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-5 h-5 text-muted-foreground" />
                <span className={`text-sm font-medium ${stat.positive ? "text-emerald" : "text-destructive"}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl md:text-3xl font-serif text-foreground mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Feature List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg bg-foreground flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-6 h-6 text-background" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
