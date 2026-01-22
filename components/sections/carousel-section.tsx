"use client"

import { motion } from "framer-motion"

const testimonials = [
  {
    quote: "Finally, a finance app that doesn't overwhelm me. I know exactly how much I can spend each day.",
    author: "Sarah M.",
    role: "Freelance Designer",
  },
  {
    quote: "The multi-currency feature is perfect for my international business expenses.",
    author: "James K.",
    role: "Consultant",
  },
  {
    quote: "I've saved $2,000 more this year just by being aware of my spending patterns.",
    author: "Emily R.",
    role: "Marketing Manager",
  },
  {
    quote: "Simple, beautiful, and actually useful. This replaced three other apps for me.",
    author: "Michael T.",
    role: "Software Engineer",
  },
  {
    quote: "The budget tracking helped me pay off my student loans 6 months early.",
    author: "Lisa P.",
    role: "Teacher",
  },
  {
    quote: "Best financial decision I made was subscribing to this app.",
    author: "David W.",
    role: "Small Business Owner",
  },
]

export function CarouselSection() {
  // Duplicate for seamless loop
  const items = [...testimonials, ...testimonials]

  return (
    <section className="bg-foreground py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <motion.h2
          className="text-3xl md:text-4xl font-serif text-background"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Trusted by thousands of smart savers.
        </motion.h2>
      </div>

      <div className="relative">
        <motion.div
          className="flex gap-6"
          animate={{ x: [0, "-50%"] }}
          transition={{
            duration: 40,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[300px] md:w-[400px] bg-background/10 backdrop-blur-sm rounded-xl p-6"
              data-clickable
            >
              <p className="text-background/90 text-lg leading-relaxed mb-6">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div>
                <p className="text-background font-medium">{item.author}</p>
                <p className="text-background/60 text-sm">{item.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
