"use client"

import { motion } from "framer-motion"
import { ArrowRight, Shield, Zap, Globe, Bell } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Bank-Level Security",
    description: "Your data is encrypted and never shared with third parties.",
  },
  {
    icon: Zap,
    title: "Real-Time Sync",
    description: "Transactions update instantly across all your devices.",
  },
  {
    icon: Globe,
    title: "Works Everywhere",
    description: "Available on web, iOS, and Android with full feature parity.",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Get notified before you exceed your budget limits.",
  },
]

export function InsightsSection() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <motion.p
          className="text-muted-foreground text-sm uppercase tracking-widest mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Why Moneta
        </motion.p>

        <motion.h2
          className="text-3xl md:text-5xl font-serif text-foreground mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Built for peace of mind
        </motion.h2>

        <div className="divide-y divide-border">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              className="group flex items-start gap-6 py-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              data-clickable
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-foreground transition-colors">
                <benefit.icon className="w-6 h-6 text-foreground group-hover:text-background transition-colors" />
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-xl md:text-2xl text-foreground group-hover:text-emerald transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground mt-2">{benefit.description}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-emerald group-hover:translate-x-1 transition-all mt-3" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
