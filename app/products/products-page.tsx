"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AnimatedText } from "@/components/eternity/animated-text"
import { PortfolioCard3D } from "@/components/ui/3d-card"
import { GlowButton } from "@/components/ui/glow-button"
import Link from "next/link"
import { products } from "@/lib/products-data"

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState("All")

  const filters = ["All", "SaaS"]

  const filteredProducts =
    activeFilter === "All" ? products : products.filter((product) => product.category === activeFilter)

  return (
    <div className="bg-black pt-32">
      {/* Products Hero Section */}
      <section className="py-12 md:py-20 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-black to-slate-900">
        <div className="max-w-7xl mx-auto text-center">
            <AnimatedText>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                Our <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent">Products</span>
                </h1>
            </AnimatedText>
            <AnimatedText delay={0.2}>
                <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
                Explore our successful in-house software products, SaaS platforms, and AI ventures designed to scale businesses.
                </p>
            </AnimatedText>
        </div>
      </section>

      {/* Cyan Theme Filter Buttons */}
     

      {/* Cyan Theme Products Grid */}
      <section className="py-16 md:py-20 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-black to-slate-900">
        {/* Cyan Background Elements */}
        <motion.div className="absolute inset-0" aria-hidden="true">
          <motion.div
            className="absolute top-20 right-20 w-80 h-80 bg-cyan-500/10 backdrop-blur-3xl rounded-full border border-cyan-500/20"
            animate={{
              x: [0, 80, 0],
              y: [0, -50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 25,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 left-20 w-64 h-64 bg-cyan-500/10 backdrop-blur-3xl rounded-full border border-cyan-500/20"
            animate={{
              x: [0, -60, 0],
              y: [0, 40, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{
              duration: 28,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 7
            }}
          />
        </motion.div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" layout>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={product.link}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <PortfolioCard3D
                    title={product.title}
                    category={product.category}
                    description={product.description}
                    image={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="h-full"
                  />
                </Link>

              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cyan Theme CTA Section */}
      <section className="py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-slate-900 to-black">
        {/* Cyan Background Elements */}
        <motion.div className="absolute inset-0" aria-hidden="true">
          <motion.div
            className="absolute top-1/3 right-1/3 w-80 h-80 bg-cyan-500/10 backdrop-blur-3xl rounded-full border border-cyan-500/20"
            animate={{
              x: [0, -40, 0],
              y: [0, 30, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{
              duration: 18,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <AnimatedText>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 md:mb-8">
              Want to build <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent">Your Own Product?</span>
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.2}>
            <p className="text-gray-400 text-base sm:text-lg mb-8 md:mb-12 leading-relaxed px-4">
              We don't just build for others; we launch successful products ourselves. Let's build your next big idea together.
            </p>
          </AnimatedText>
          <AnimatedText delay={0.4}>
            <GlowButton
              variant="cyan"
              size="lg"
              onClick={() => window.location.href = 'https://meetings-na2.hubspot.com/merajsaurabh0000'}
              className="!bg-cyan-500/20 !text-white backdrop-blur-xl border border-cyan-400/30 rounded-2xl font-semibold px-8 py-4 shadow-2xl hover:!bg-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300"
            >
              Discuss Your Idea
            </GlowButton>
          </AnimatedText>
        </div>
      </section>
    </div>
  )
}
