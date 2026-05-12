"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

import {
  Smartphone,
  Search,
  Palette,
  Code,
  BarChart,
  ChevronDown,
  Users,
  Play,
  Zap,
  Shield,
  Lightbulb,
  TrendingUp,
  CheckCircle,
  ShoppingCart,

} from "lucide-react"
import Link from "next/link"
import { ThreeDMarquee } from "@/components/ui/3d-marquee"
import { Highlight } from "@/components/ui/hero-highlight"
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect"
import { CardSpotlight } from "@/components/ui/card-spotlight"
import { Meteors } from "@/components/ui/meteors"
import { CometCard } from "@/components/ui/comet-card"
import { GlowButton } from "@/components/ui/glow-button"

// Animated counter component
const AnimatedCounter = ({ end, duration = 8 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const runtime = timestamp - startTime
      const relativeProgress = runtime / (duration * 2000)

      // 1. Ensure we don't go over 1
      const timeProgress = Math.min(relativeProgress, 1)

      // 2. Apply "Ease Out" (Fast start, slow end)
      // This formula converts linear 0-1 into a curve
      const easeProgress = 1 - Math.pow(1 - timeProgress, 3)

      setCount(Math.floor(easeProgress * end))

      if (timeProgress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return <span>{count}</span>
}

function HomePageContent() {
  const { scrollYProgress } = useScroll()
  const [activeCard, setActiveCard] = useState(0)

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  // Images for 3D Marquee
  const marqueeImages = [
    "/logo4.png",
    "/logo5.png",
    "/logo5.png",
    "/logo5.png",
    "/logo5.png",
    "/logo4.png",
    "/images/image.png",
    "/images/image.png",
    "/images/image.png",
    "/saurabh.jpeg",
    "/saurabh.jpeg",
    "/saurabh.jpeg",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=600&fit=crop&crop=center",

    "/images/kwicklingo.png",
    "ajit.jpeg",
    "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=600&fit=crop&crop=center",
    "ajit.jpeg",
    "ajit.jpeg",
    "ajit.jpeg",
    "ajit.jpeg",
    "/images/euro.png",
    "/saurabh.jpeg",
    "ajit.jpeg",
    "/images/kwicklingo.png",
    "ajit.jpeg",
    "ajit.jpeg",
    "/saurabh.jpeg",
    "ajit.jpeg",
    "/images/euro.png",
    "/images/kwicklingo.png",


  ]

  return (
    <>
      <div className="bg-black">
        {/* HERO SECTION WITH 3D MARQUEE */}
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black pt-20 "
          aria-labelledby="hero-heading"
        >
          {/* 3D Marquee Background */}
          <div className="absolute inset-0 z-0">
            <ThreeDMarquee
              className="pointer-events-none absolute inset-0 h-full w-full"
              images={marqueeImages}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-gray-900/90 to-black/90" />
          </div>

          {/* Main Content */}
          <div className="relative z-10 max-w-6xl mx-auto pt-24  px-4 sm:px-6 text-center md:py-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <h1 id="hero-heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 sm:mb-6 md:mb-8">
                Crafting Digital
                <Highlight className="text-black dark:text-white my-4">
                  Excellence
                </Highlight>
                for Your Business
              </h1>
              <div className="sr-only">
                Founded by <strong>Saurabh Rajput</strong> (CEO) and <strong>Ajit Kushwaha</strong> (CTO)
              </div>
            </motion.div>

            <motion.p
              className="text-white/80 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed max-w-4xl mx-auto mb-6 sm:mb-8 md:mb-12 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              We transform your digital presence with cutting-edge web development,
              mobile apps, and digital marketing solutions that drive real results.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 sm:mb-16 md:mb-20 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <Link href="https://meetings-na2.hubspot.com/merajsaurabh0000">
                <GlowButton
                  variant="cyan"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Book Consultation
                </GlowButton>
              </Link>
              <Link href="/portfolio">
                <GlowButton
                  variant="emerald"
                  size="lg"
                  className="w-full sm:w-auto bg-transparent border border-cyan-400/30 hover:bg-cyan-500/10"
                  showArrow={false}
                >
                  <Play className="mr-2 w-5 h-5" />
                  View Our Work
                </GlowButton>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-4xl mx-auto px-4 pb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              {[
                { number: "50+", label: "Projects" },
                { number: "100%", label: "Success" },
                { number: "24/7", label: "Support" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-full p-3"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <ChevronDown className="w-6 h-6 text-white/70" />
            </motion.div>
          </motion.div>
        </section>

        {/* WHY CHOOSE CODYN SECTION */}
        <section id="why-choose" className="py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-gray-900 to-black" aria-labelledby="why-choose-heading">
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 id="why-choose-heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8">
                Why Choose{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-500 bg-clip-text text-transparent">
                  Codyn Technologies?
                </span>
              </h2>
              <p className="text-white/70 text-xl max-w-4xl mx-auto leading-relaxed">
                We combine cutting-edge technology with creative excellence to deliver fluid, intuitive digital experiences
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Lightning Fast */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <CardSpotlight className="h-80 w-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-r z-50 from-cyan-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                      <Zap className="w-8 h-8 text-white " />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 md:mb-4 z-50">Lightning Fast</h3>
                    <p className="text-white/70 leading-relaxed z-50">
                      Optimized performance and blazing-fast load times for seamless user experience
                    </p>
                  </div>
                </CardSpotlight>
              </motion.div>

              {/* Innovative Solutions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <CardSpotlight className="h-80 w-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-r z-50 from-cyan-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                      <Lightbulb className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold  text-white mb-3 md:mb-4 z-50">Innovative Solutions</h3>
                    <p className="text-white/70 leading-relaxed z-50">
                      Cutting-edge technology and creative approaches to solve complex problems
                    </p>
                  </div>
                </CardSpotlight>
              </motion.div>

              {/* Proven Results */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <CardSpotlight className="h-80 w-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 z-50 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                      <TrendingUp className="w-8 h-8 text-white z-50" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold z-50 text-white mb-3 md:mb-4">Proven Results</h3>
                    <p className="text-white/70 leading-relaxed z-50">
                      Data-driven strategies that consistently deliver measurable business growth
                    </p>
                  </div>
                </CardSpotlight>
              </motion.div>

              {/* Secure & Reliable */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <CardSpotlight className="h-80 w-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-r z-50 from-cyan-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                      <Shield className="w-8 h-8 text-white z-50" />
                    </div>
                    <h3 className="text-xl z-50 sm:text-2xl font-bold text-white mb-3 md:mb-4">Secure & Reliable</h3>
                    <p className="text-white/70 z-50 leading-relaxed">
                      Enterprise-grade security and 99.9% uptime guarantee for peace of mind
                    </p>
                  </div>
                </CardSpotlight>
              </motion.div>

              {/* Expert Team */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <CardSpotlight className="h-80 w-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-r z-50 from-cyan-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                      <Users className="w-8 h-8 text-white z-50" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold z-50 text-white mb-3 md:mb-4">Expert Team</h3>
                    <p className="text-white/70 leading-relaxed z-50">
                      Experienced professionals with deep expertise in modern technologies
                    </p>
                  </div>
                </CardSpotlight>
              </motion.div>

              {/* Quality Assured */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <CardSpotlight className="h-80 w-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-r z-50 from-cyan-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                      <CheckCircle className="w-8 h-8 text-white z-50" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold z-50 text-white mb-3 md:mb-4">Quality Assured</h3>
                    <p className="text-white/70 leading-relaxed z-50">
                      Rigorous testing and quality assurance processes ensure flawless delivery
                    </p>
                  </div>
                </CardSpotlight>
              </motion.div>
            </div>
          </div>
        </section>

        {/* OUR PROCESS SECTION WITH METEORS */}
        <section id="process" className="py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-black to-gray-900 overflow-hidden" aria-labelledby="process-heading">
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 id="process-heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8">
                Our{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-500 bg-clip-text text-transparent">
                  Process
                </span>
              </h2>
              <p className="text-white/70 text-xl max-w-4xl mx-auto leading-relaxed">
                A fluid, proven methodology that ensures your project's success from concept to launch
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Discovery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative w-full h-80">
                  <div className="absolute inset-0 h-full w-full scale-[0.80] transform rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 blur-3xl opacity-20" />
                  <div className="relative flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/50 px-6 py-8 shadow-xl backdrop-blur-sm">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-blue-400/30 bg-gradient-to-r from-blue-500/20 to-cyan-500/20">
                      <span className="text-2xl font-bold text-blue-400">01</span>
                    </div>
                    <h3 className="relative z-50 mb-4 text-2xl font-bold text-white text-center">
                      Discovery
                    </h3>
                    <p className="relative z-50 text-center text-base font-normal text-white/70 leading-relaxed">
                      We dive deep into your business goals, target audience, and requirements
                    </p>
                    <Meteors number={15} />
                  </div>
                </div>
              </motion.div>

              {/* Strategy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative w-full h-80">
                  <div className="absolute inset-0 h-full w-full scale-[0.80] transform rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 blur-3xl opacity-20" />
                  <div className="relative flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/50 px-6 py-8 shadow-xl backdrop-blur-sm">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-purple-400/30 bg-gradient-to-r from-purple-500/20 to-pink-500/20">
                      <span className="text-2xl font-bold text-purple-400">02</span>
                    </div>
                    <h3 className="relative z-50 mb-4 text-2xl font-bold text-white text-center">
                      Strategy
                    </h3>
                    <p className="relative z-50 text-center text-base font-normal text-white/70 leading-relaxed">
                      Crafting a comprehensive plan tailored to your specific needs and objectives
                    </p>
                    <Meteors number={15} />
                  </div>
                </div>
              </motion.div>

              {/* Development */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative w-full h-80">
                  <div className="absolute inset-0 h-full w-full scale-[0.80] transform rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 blur-3xl opacity-20" />
                  <div className="relative flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/50 px-6 py-8 shadow-xl backdrop-blur-sm">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-green-400/30 bg-gradient-to-r from-green-500/20 to-emerald-500/20">
                      <span className="text-2xl font-bold text-green-400">03</span>
                    </div>
                    <h3 className="relative z-50 mb-4 text-2xl font-bold text-white text-center">
                      Development
                    </h3>
                    <p className="relative z-50 text-center text-base font-normal text-white/70 leading-relaxed">
                      Building your solution with cutting-edge technology and best practices
                    </p>
                    <Meteors number={15} />
                  </div>
                </div>
              </motion.div>

              {/* Launch */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative w-full h-80">
                  <div className="absolute inset-0 h-full w-full scale-[0.80] transform rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 blur-3xl opacity-20" />
                  <div className="relative flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/50 px-6 py-8 shadow-xl backdrop-blur-sm">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-orange-400/30 bg-gradient-to-r from-orange-500/20 to-red-500/20">
                      <span className="text-2xl font-bold text-orange-400">04</span>
                    </div>
                    <h3 className="relative z-50 mb-4 text-2xl font-bold text-white text-center">
                      Launch
                    </h3>
                    <p className="relative z-50 text-center text-base font-normal text-white/70 leading-relaxed">
                      Deploying your project and providing ongoing support for optimal performance
                    </p>
                    <Meteors number={15} />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION WITH CARD SPOTLIGHT */}
        <section id="services" className="py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-black to-gray-900" aria-labelledby="services-heading">
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              className="text-center mb-12 md:mb-16 lg:mb-20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 id="services-heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8 relative z-50">
                Our{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-500 bg-clip-text text-transparent">
                  Services
                </span>
              </h2>
              <p className="text-white/70 text-xl max-w-4xl mx-auto leading-relaxed relative z-50">
                Comprehensive digital solutions designed to elevate your business and drive meaningful growth
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Code className="w-8 h-8" />,
                  title: "Web Development",
                  description: "Custom websites built with modern technologies for optimal performance and user experience",
                  features: ["React & Next.js", "Responsive Design", "SEO Optimized"],
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  icon: <Smartphone className="w-8 h-8" />,
                  title: "Mobile App Development",
                  description: "Native and cross-platform mobile applications that engage users and drive business growth",
                  features: ["iOS & Android", "Cross-Platform", "App Store Ready"],
                  color: "from-purple-500 to-pink-500",
                },
                {
                  icon: <Search className="w-8 h-8" />,
                  title: "SEO Optimization",
                  description: "Strategic SEO services to improve your search rankings and increase organic traffic",
                  features: ["Keyword Research", "Technical SEO", "Content Strategy"],
                  color: "from-green-500 to-emerald-500",
                },
                {
                  icon: <ShoppingCart className="w-8 h-8" />,
                  title: "E-commerce Development",
                  description: "Complete ecommerce solutions that drive sales and provide exceptional shopping experiences",
                  features: ["Online Store Setup", "Payment Integration", "Inventory Management"],
                  color: "from-orange-500 to-red-500",
                },
                {
                  icon: <BarChart className="w-8 h-8" />,
                  title: "Digital Marketing",
                  description: "Data-driven marketing strategies to reach your target audience and maximize ROI",
                  features: ["Social Media", "PPC Campaigns", "Analytics"],
                  color: "from-teal-500 to-cyan-500",
                },
                {
                  icon: <Palette className="w-8 h-8" />,
                  title: "UI/UX Design",
                  description: "Beautiful, intuitive designs that users love and that drive conversions",
                  features: ["User Research", "Wireframing", "Prototyping"],
                  color: "from-indigo-500 to-purple-500",
                },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  className="group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <CardSpotlight className="h-full p-8 rounded-2xl">
                    <div className="text-center relative z-50">
                      <motion.div
                        className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 relative z-50`}
                        whileHover={{ rotate: 5 }}
                      >
                        <div className="text-white">{service.icon}</div>
                      </motion.div>
                      <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-white/90 transition-colors relative z-50">
                        {service.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed mb-6 group-hover:text-white/80 transition-colors relative z-50">
                        {service.description}
                      </p>

                      {/* Features list */}
                      <div className="space-y-3 relative z-50">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center text-sm text-white/80 relative z-50">
                            <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardSpotlight>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* COLLABORATION SECTION WITH COMET CARDS */}
        <section id="collaboration" className="py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-gray-900 to-black" aria-labelledby="collaboration-heading">
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 id="collaboration-heading" className="text-5xl md:text-6xl font-bold text-white mb-8">
                Built Through{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-500 bg-clip-text text-transparent">
                  Collaboration
                </span>
              </h2>
              <p className="text-white/70 text-xl max-w-4xl mx-auto leading-relaxed">
                We believe the best results come from working closely with our clients as partners, not just service providers.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
              {/* Happy Clients Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <CometCard rotateDepth={15} translateDepth={15}>
                  <div className="bg-gradient-to-br from-gray-900 to-black p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-white mb-2">
                        <AnimatedCounter end={200} duration={2} />+
                      </div>
                      <div className="text-cyan-400 font-semibold mb-2">Happy Clients</div>
                      <div className="text-white/60 text-sm">
                        Satisfied customers who trust our expertise
                      </div>
                    </div>
                  </div>
                </CometCard>
              </motion.div>

              {/* Countries Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <CometCard rotateDepth={15} translateDepth={15}>
                  <div className="bg-gradient-to-br from-gray-900 to-black p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-white mb-2">
                        <AnimatedCounter end={10} duration={2} />+
                      </div>
                      <div className="text-cyan-400 font-semibold mb-2">Countries</div>
                      <div className="text-white/60 text-sm">
                        Global reach with local expertise
                      </div>
                    </div>
                  </div>
                </CometCard>
              </motion.div>

              {/* Client Rating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <CometCard rotateDepth={15} translateDepth={15}>
                  <div className="bg-gradient-to-br from-gray-900 to-black p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-white mb-2">
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 inline-block text-yellow-400 mr-1">
                          <path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 inline-block text-yellow-400 mr-1">
                          <path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 inline-block text-yellow-400 mr-1">
                          <path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 inline-block text-yellow-400 mr-1">
                          <path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 inline-block text-yellow-400 mr-1">
                          <path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>

                      </div>
                      <div className="text-cyan-400 font-semibold mb-2">Client Rating</div>
                      <div className="text-white/60 text-sm">
                        Average rating from our clients
                      </div>
                    </div>
                  </div>
                </CometCard>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TRUSTED BY INDUSTRY LEADERS SECTION */}
        <section id="trusted-by" className="py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 relative bg-gradient-to-b from-black to-gray-900" aria-labelledby="trusted-by-heading">
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 id="trusted-by-heading" className="text-5xl md:text-6xl font-bold text-white mb-8">
                Trusted by{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-500 bg-clip-text text-transparent">
                  Industry Leaders
                </span>
              </h2>
              <p className="text-white/70 text-xl max-w-4xl mx-auto leading-relaxed">
                We're proud to partner with leading companies across various industries
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "Growing Wing",
                  logo: "https://www.growingwing.com/public/images/logo.png",
                  url: "https://www.growingwing.com/"
                },
                {
                  name: "Heighten Infotech",
                  logo: "https://www.heighteninfotech.com/img/logo.png",
                  url: "https://www.heighteninfotech.com/"
                },
                {
                  name: "Patiyal Infotech",
                  logo: "https://patiyalinfotech.com/wp-content/uploads/2024/08/logo.png",
                  url: "https://patiyalinfotech.com/"
                },
                {
                  name: "Klance",
                  logo: "https://klance.net/wp-content/uploads/2025/06/WhatsApp-Image-2025-08-06-at-00.57.10_9d1529bc.jpg",
                  url: "https://klance.net/"
                },
                {
                  name: "WebTech99",
                  logo: "https://webtech99.com/wp-content/uploads/2025/10/web1-removebg-preview-3.png",
                  url: "https://webtech99.com/"
                },
                {
                  name: "HDH Technologies",
                  logo: "https://hdhtechnologies.com/wp-content/uploads/2024/01/logo-hdh.png",
                  url: "https://hdhtechnologies.com/"
                }
              ].map((company, index) => (
                <motion.div
                  key={company.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <CometCard
                    rotateDepth={12}
                    translateDepth={10}
                    className="w-full"
                  >
                    <a
                      href={company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-24 sm:h-28 lg:h-32 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl hover:bg-white/20 hover:border-white/30 transition-all duration-300 flex items-center justify-center p-3 sm:p-4 lg:p-6"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 flex items-center justify-center">
                        <img
                          src={company.logo}
                          alt={`${company.name} logo`}
                          className="max-w-full max-h-full object-contain transition-opacity duration-300 hover:opacity-80"
                        />
                      </div>
                    </a>
                  </CometCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS SECTION */}
        <section id="reviews" aria-labelledby="reviews-title" className="py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="reviews-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 text-center tracking-tight">
              What Clients Say About Us
            </h2>
            <p className="mt-2 text-lg text-neutral-400 text-center max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about our work.
            </p>
            <div className="relative -mx-4 mt-16 grid h-[49rem] max-h-[150vh] grid-cols-1 items-start gap-8 overflow-hidden px-4 sm:mt-20 md:grid-cols-2 lg:grid-cols-3">

              {/* COLUMN 1 */}
              <div className="animate-marquee space-y-8 py-4" style={{ "--marquee-duration": "30000ms" } as React.CSSProperties}>
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.1s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          AT
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Alex Thompson</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">CTO at TechFlow</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>The scalability and performance of this platform are unmatched. It has completely transformed how we handle our data infrastructure.</p>
                      </div>
                    </div>
                  </div>
                </figure>
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.4s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          SC
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Sarah Chen</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">Product Designer</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>I'm blown away by the attention to detail in the UI components. It made building our design system a breeze.</p>
                      </div>
                    </div>
                  </div>
                </figure>
                {/* NEW ADDITION 1 */}
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.7s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          MJ
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Marcus Johnson</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">DevOps Engineer</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>Automating our deployment pipeline was a nightmare until we found this. It plays perfectly with our existing stack.</p>
                      </div>
                    </div>
                  </div>
                </figure>
                {/* NEW ADDITION 2 */}
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.9s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          SA
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Sophie Anderson</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">Creative Director</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>Visually stunning and highly performant. The animation library alone is worth the investment for our agency.</p>
                      </div>
                    </div>
                  </div>
                </figure>
              </div>

              {/* COLUMN 2 */}
              <div className="animate-marquee space-y-8 py-4" style={{ "--marquee-duration": "30000ms" } as React.CSSProperties}>
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.2s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          MR
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Michael Rodriguez</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">Frontend Developer</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>The code quality and documentation are top-notch. Integrating these tools into our workflow saved us weeks of development time.</p>
                      </div>
                    </div>
                  </div>
                </figure>
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.5s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          EP
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Emily Parker</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">Startup Founder</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>As a non-technical founder, I found the tools incredibly intuitive. We launched our MVP in record time thanks to this library.</p>
                      </div>
                    </div>
                  </div>
                </figure>
                {/* NEW ADDITION 3 */}
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.8s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          OM
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Olivia Martinez</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">UX Researcher</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>The accessibility features right out of the box are impressive. It saves us so much time on compliance auditing.</p>
                      </div>
                    </div>
                  </div>
                </figure>
                {/* NEW ADDITION 4 */}
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "1.0s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          JW
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">James Wright</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">Full Stack Lead</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>Documentation is gold. We hit a few edge cases, and the solution was already there in the examples. Superb support.</p>
                      </div>
                    </div>
                  </div>
                </figure>
              </div>

              {/* COLUMN 3 */}
              <div className="animate-marquee space-y-8 py-4" style={{ "--marquee-duration": "30000ms" } as React.CSSProperties}>
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.3s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          DK
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">David Kim</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">Senior Engineer</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>Finally, a solution that doesn't compromise on flexibility. The customization options are exactly what we needed for our enterprise app.</p>
                      </div>
                    </div>
                  </div>
                </figure>
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.6s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          JL
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Jessica Lee</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">Marketing Director</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>Our conversion rates have skyrocketed since implementing these landing page sections. The design is simply beautiful.</p>
                      </div>
                    </div>
                  </div>
                </figure>
                {/* NEW ADDITION 5 */}
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "0.8s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-teal-500 to-lime-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          RW
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Robert Wilson</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">E-commerce Manager</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>Managing our inventory and customer data has never been smoother. The dashboard analytics are a game changer.</p>
                      </div>
                    </div>
                  </div>
                </figure>
                {/* NEW ADDITION 6 */}
                <figure className="rounded-3xl bg-transparent p-2 opacity-100" aria-hidden="false" style={{ animationDelay: "1.1s" }}>
                  <div className="w-full">
                    <div className="border border-transparent w-full h-auto dark:border-white/[0.1] shadow-lg dark:bg-zinc-900 rounded-2xl p-4 relative bg-zinc-900">
                      <div className="flex space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-pink-600 to-rose-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                          AP
                        </div>
                        <div className="w-full">
                          <div className="font-bold text-base text-neutral-200">Anita Patel</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400">Product Owner</div>
                        </div>
                      </div>
                      <div className="text-neutral-300 mt-4 dark:text-white">
                        <p>Features land faster now. The velocity increase is measurable, and the team loves working with this clean architecture.</p>
                      </div>
                    </div>
                  </div>
                </figure>
              </div>

            </div>
          </div>
        </section>


        {/* CTA SECTION */}
        <section
          className="py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black"
          aria-labelledby="cta-heading"
        >
          <div className="max-w-6xl flex flex-col items-center justify-center text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="flex flex-col items-center sm:hidden">
                <TypewriterEffectSmooth
                  words={[
                    { text: "Ready" },
                    { text: "to" },
                    { text: "Build" },
                  ]}
                  className="text-3xl font-bold text-white px-4"
                  cursorClassName="hidden"
                />
                <TypewriterEffectSmooth
                  words={[
                    { text: "Something" },
                    { text: "Extraordinary", className: "text-cyan-400 dark:text-cyan-400" },
                    { text: "?" }
                  ]}
                  className="text-3xl font-bold text-white px-4 -mt-8"
                />
              </div>
              <div className="hidden sm:block">
                <TypewriterEffectSmooth
                  words={[
                    { text: "Ready" },
                    { text: "to" },
                    { text: "Build" },
                    { text: "Something" },
                    { text: "Extraordinary", className: "text-cyan-400 dark:text-cyan-400" },
                    { text: "?" }
                  ]}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white px-4"
                />
              </div>
            </motion.div>

            <motion.p
              className="text-white/80 text-xl md:text-2xl mb-16 leading-relaxed max-w-4xl mx-auto px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Join hundreds of successful businesses who have transformed their digital presence with our cutting-edge solutions.
              Let's create something amazing together.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link href="https://meetings-na2.hubspot.com/merajsaurabh0000">
                <GlowButton
                  variant="cyan"
                  size="lg"
                  className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl rounded-3xl"
                >
                  Book Consultation
                </GlowButton>
              </Link>
              <Link href="/portfolio">
                <GlowButton
                  variant="emerald"
                  size="lg"
                  className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl rounded-3xl bg-transparent border border-cyan-400/30 hover:bg-cyan-500/10"
                  showArrow={false}
                >
                  <Play className="mr-3 w-6 h-6" />
                  View Our Work
                </GlowButton>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}

export default HomePageContent
