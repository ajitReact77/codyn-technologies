"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AnimatedText } from "@/components/eternity/animated-text"
import { PortfolioCard3D } from "@/components/ui/3d-card"
import PortfolioHeroParallax from "@/components/portfolio-hero-parallax"
import { GlowButton } from "@/components/ui/glow-button"
import Link from "next/link"

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All")

  const filters = ["All", "Web Development",  "Shopify", "Mobile Apps",]

  const projects = [
    {
      title: "TechStart Business Website",
      category: "Web Development",
      image: "/images/klance.png",
      description: "Complete custom CMS, SEO, and marketing materials.",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Shadcn UI"],
      results: ["300% increase in traffic", "50% faster page load", "95% customer satisfaction"],
      link: "https:/klance.net",
      github: "#",
    },
    {
      title: "Finance Traking Bot",
      category: "Mobile Apps",
      image: "https://www.luccabot.com/images/hero-1.jpg",
      description: "Whatsapp Chatbot for Finance Tracking",
      technologies: ['Python', 'FastAPI', 'Whatsapp API', 'PostgreSQL'],
      results: ['100% accuracy', "Zero security incidents"],
      link: "https://luccabot.com",
      github: "#",
    },
    {
      title: "Visa Booking System",
      category: "Web Development",
      image: "/images/euro.png",
      description: "Complete VISA Booking System with Payment Integration and Booking Confirmation System",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Shadcn UI"],
      results: ["200% brand recognition", "150% website engagement", "Award-winning design"],
      link: "https://visa4.com",
      github: "#",
    },
    {
      title: "Sultan Fitness",
      category: "Web Development",
      image: "/images/sultan.png",
      description: "Complete Fitness Website with Payment Integration and Booking Confirmation System",
      technologies: ["Google Ads", "LinkedIn Ads", "HubSpot", "Analytics"],
      results: ["400% lead increase", "Zero security incidents", "25% conversion rate"],
      link: "https://sultanfitness.com",
      github: "#",
    },
    {
      title: "Gectngo",
      category: "Web Development",
      image: "/images/image.png",
      description: "A fully responsive and modern NGO website built with a complete custom CMS. Through an intuitive admin panel, the NGO team can easily update content, manage images, publish events, and customize pages without any technical skills. The website delivers fast performance, clean UI, and a seamless user experience tailored to the organization's needs.",
      technologies: ["Next.js", "Tailwind CSS", "MongoDB"],
      results: ["50% faster page load", "95% customer satisfaction"],
      link: "https://gectngo.org",
      github: "#",
    },

    {
      title: "Chat Widget system",
      category: "Web Development",
      image: "/images/kwicklingo.png",
      description: "Real-time Chat Widget System for Websites and Applications",
      technologies: ["React Native", "Node.js", 'Agora', 'Firebase',],
      results: ["99.9% uptime", "Seamless integration", "Highly scalable", "Real-time communication"],
      link: "https://kwicklingo.com",
      github: "#",
    },
    {
      title: "Blue City Real Estate Website",
      category: "Real Estate / Property Development",
      image: "/images/bluecity.png",
      description: "Real estate development and property services platform showcasing residential township projects, villas, and plotted developments.",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
      results: ["Improved property showcase experience", "Better lead generation funnel", "Faster property discovery UX"],
      link: "https://www.bluecityrealestate.com/",
      github: "#"
    }
,

    
      {
      "title": "Eatabbly Food Platform",
      "category": "Shopify",
      "image": "/images/eatabbly.png",
      "description": "Custom food ordering and brand website with performance optimization and SEO.",
      "technologies": ["Shopify"],
      "results": ["Improved mobile UX", "Higher conversion rate", "Better SEO visibility"],
      "link": "https://eatabbly.in/",
      "github": "#"
    },
    {
      "title": "Organic Wisdom E-commerce",
      "category": "Shopify",
      "image": "/images/organicwisdom.png",
      "description": "Organic product ecommerce platform with product CMS and performance optimization.",
      "technologies": ["Shopify"],
      "results": ["Faster checkout flow", "Improved organic traffic", "Higher retention"],
      "link": "https://theorganicwisdom.com/",
      "github": "#"
    },
    {
      "title": "Mister Bouton Fashion Store",
      "category": "Web Development",
      "image": "/images/misterbouton.png",
      "description": "Luxury fashion ecommerce store with high-end UI and optimized product browsing.",
      "technologies": ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
      "results": ["Improved product discovery", "Faster page load", "Better mobile sales"],
      "link": "https://www.misterbouton.com/",
      "github": "#"
    },
    {
      "title": "Caravan of Stones Jewelry Platform",
      "category": "Shopify",
      "image": "/images/caravanstones.png",
      "description": "Premium jewelry brand website with storytelling-focused product pages.",
      "technologies": ["Shopify"],
      "results": ["Higher engagement time", "Improved product views", "SEO growth"],
      "link": "https://caravanofstones.com/",
      "github": "#"
    },
    {
      "title": "Blushque Beauty Store",
      "category": "Shopify",
      "image": "/images/blushque.png",
      "description": "Beauty ecommerce website with optimized catalog and marketing landing pages.",
      "technologies": ["Shopify"],
      "results": ["Improved checkout conversion", "Better campaign landing speed"],
      "link": "https://www.blushque.com/",
      "github": "#"
    },
    {
      "title": "DoggyTimes Pet Platform",
      "category": "Shopify",
      "image": "/images/doggytimes.png",
      "description": "Pet content and ecommerce hybrid platform with SEO-driven blog structure.",
      "technologies": ["Shopify"],
      "results": ["Traffic growth via SEO", "Improved session duration"],
      "link": "https://doggytimes.in/",
      "github": "#"
    },
    {
      "title": "NiraPet Pet Care Platform",
      "category": "Shopify",
      "image": "/images/nirapet.png",
      "description": "Pet care ecommerce platform with subscription-ready architecture.",
      "technologies": ["Shopify"],
      "results": ["Better repeat customer rate", "Improved mobile UX"],
      "link": "https://nirapet.com/",
      "github": "#"
    },
    {
      "title": "Born Naturals Wellness Store",
      "category": "Shopify",
      "image": "/images/bornnaturals.png",
      "description": "Natural products ecommerce platform with scalable CMS and SEO setup.",
      "technologies": ["Shopify"],
      "results": ["Organic search growth", "Improved product discovery"],
      "link": "https://www.bornnaturals.com/",
      "github": "#"
    },
   
    {
      "title": "AGCO Jewellery Platform",
      "category": "Shopify",
      "image": "/images/agco.png",
      "description": "Jewelry ecommerce platform with custom inventory integration.",
      "technologies": ["Shopify"],
      "results": ["Inventory sync automation", "Improved load speed"],
      "link": "https://agcojewellery.com/",
      "github": "#"
    },
    {
      "title": "Ancient Bliss Wellness Brand",
      "category": "Shopify",
      "image": "/images/ancientbliss.png",
      "description": "Wellness ecommerce platform focused on storytelling and brand positioning.",
      "technologies": ["Shopify"],
      "results": ["Higher brand engagement", "Improved SEO ranking"],
      "link": "https://ancientbliss.com/",
      "github": "#"
    },
    {
      "title": "SpecSmart Optical Store",
      "category": "Shopify",
      "image": "/images/specsmart.png",
      "description": "Optical ecommerce store with product filtering and prescription workflow.",
      "technologies": ["Shopify"],
      "results": ["Improved product filtering UX", "Faster product search"],
      "link": "https://specsmart.ng/",
      "github": "#"
    },
    {
      "title": "DealCliq Deals Platform",
      "category": "Shopify",
      "image": "/images/dealcliq.png",
      "description": "Deals and offers aggregation platform with marketing integrations.",
      "technologies": ["Shopify"],
      "results": ["Higher campaign conversion", "Better user engagement"],
      "link": "https://dealcliq.com/",
      "github": "#"
    },
    {
      "title": "Britime Brand Website",
      "category": "Shopify",
      "image": "/images/britime.png",
      "description": "Brand-focused corporate website with SEO and performance optimization.",
      "technologies": ["Shopify"],
      "results": ["Improved brand visibility", "Better performance score"],
      "link": "https://britime.in/",
      "github": "#"
    },
    // {
    //   "title": "Yellow Frames Media Agency Site",
    //   "category": "Shopify",
    //   "image": "/images/yellowframesmedia.png",
    //   "description": "Creative agency website with portfolio CMS and lead generation funnels.",
    //   "technologies": ["Shopify"],
    //   "results": ["Higher lead conversion", "Improved portfolio browsing"],
    //   "link": "https://yellowframesmedia.com/",
    //   "github": "#"
    // },
    {
      "title": "Yellow Frames Studio Website",
      "category": "Shopify",
      "image": "/images/yellowframesmedia.png",
      "description": "Creative studio brand website with marketing landing page optimization.",
      "technologies": ["Shopify"],
      "results": ["Improved marketing conversions", "Better site speed"],
      "link": "https://yellowframes.in/",
      "github": "#"
    },



  ]


  const filteredProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter)

  return (
    <div className="bg-black">
      {/* Hero Parallax Section */}
      <PortfolioHeroParallax />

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
