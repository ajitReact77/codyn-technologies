"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AnimatedText } from "@/components/eternity/animated-text"
import { PortfolioCard3D } from "@/components/ui/3d-card"
import HeroScrollDemo from "@/components/container-scroll-animation-demo"
import { GlowButton } from "@/components/ui/glow-button"
import Link from "next/link"
import { projects } from "@/lib/projects-data"

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All")

  const filters = ["All", "Web Development", "Shopify", "Mobile Apps",]


  const filteredProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter)

  return (
    <div className="bg-black">
      {/* Hero Scroll Section */}
      <HeroScrollDemo />

      {/* Cyan Theme Filter Buttons */}
      <section className="py-8 md:py-12 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {filters.map((filter) => (
              <GlowButton
                key={filter}
                onClick={() => setActiveFilter(filter)}
                variant="cyan"
                size="md"
                showArrow={false}
                className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 backdrop-blur-xl ${activeFilter === filter
                  ? "bg-cyan-500/20 border border-cyan-400/30 text-white shadow-2xl"
                  : "bg-cyan-500/5 border border-cyan-400/10 text-white/70 hover:bg-cyan-500/10 hover:text-white hover:border-cyan-400/20"
                  }`}
              >
                {filter}
              </GlowButton>
            ))}
          </div>
        </div>
      </section>

      {/* Cyan Theme Projects Grid */}
      <section className="py-16  md:py-20 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-black to-slate-900">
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
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={project.link}
                  rel="noopener noreferrer"
                >
                  <PortfolioCard3D
                    title={project.title}
                    category={project.category}
                    description={project.description}
                    image={project.image || "/placeholder.svg"}
                    alt={project.title}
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
              Ready to Create Your <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent">Success Story?</span>
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.2}>
            <p className="text-gray-400 text-base sm:text-lg mb-8 md:mb-12 leading-relaxed px-4">
              Let's work together to create a project that exceeds your expectations and delivers measurable results.
            </p>
          </AnimatedText>
          <AnimatedText delay={0.4}>
            <GlowButton
              variant="cyan"
              size="lg"
              onClick={() => window.location.href = 'https://meetings-na2.hubspot.com/merajsaurabh0000'}
              className="!bg-cyan-500/20 !text-white backdrop-blur-xl border border-cyan-400/30 rounded-2xl font-semibold px-8 py-4 shadow-2xl hover:!bg-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300"
            >
              Start Your Project
            </GlowButton>
          </AnimatedText>
        </div>
      </section>
    </div>
  )
}
