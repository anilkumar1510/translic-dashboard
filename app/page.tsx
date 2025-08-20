'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Sparkles, Users, Zap, Shield } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/10 backdrop-blur-md z-50 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-8 w-8 text-orange-400" />
              <span className="text-2xl font-bold text-white">Translic</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#" className="text-white/80 hover:text-white transition">Company</Link>
              <Link href="#" className="text-white/80 hover:text-white transition">Products</Link>
              <Link href="#" className="text-white/80 hover:text-white transition">Resources</Link>
              <Link href="#" className="text-white/80 hover:text-white transition">Information</Link>
            </div>
            <Link href="/login">
              <Button className="bg-white text-purple-600 hover:bg-white/90">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <div className="flex justify-center gap-4 mb-8">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-white/20 text-white backdrop-blur">
                <Sparkles className="h-4 w-4 mr-1" />
                Now live and ready to purchase!
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-white/20 text-white backdrop-blur">
                🎉 Exciting new features
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Experience the power of
              <br />
              visual <span className="text-orange-400 underline decoration-wavy underline-offset-8">storytelling.</span>
            </h1>
            
            <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
              At Translic, we offer a range of specialized services crafted to enhance 
              your digital presence and elevate your brand.
            </p>
          </motion.div>

          {/* Phone Mockup and Stats */}
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Zap className="h-6 w-6 text-yellow-400" />
                  <span className="text-lg">Lightning Fast Performance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="h-6 w-6 text-green-400" />
                  <span className="text-lg">Enterprise Security</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-blue-400" />
                  <span className="text-lg">Collaborative Tools</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative"
            >
              <div className="mx-auto w-72 h-[600px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                  <div className="bg-gray-100 px-6 py-4 border-b">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-orange-500" />
                      <span className="font-semibold">Translic</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col items-center justify-center h-[calc(100%-60px)]">
                    <div className="w-48 h-48 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full mb-6 animate-pulse"></div>
                    <p className="text-center text-gray-700 mb-4">
                      Experience the power of visual <span className="text-orange-500 font-semibold">storytelling.</span>
                    </p>
                    <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                      Explore
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-white text-center lg:text-left"
            >
              <div className="inline-flex -space-x-3 mb-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`w-12 h-12 rounded-full border-2 border-white flex items-center justify-center font-bold
                    ${i === 1 ? 'bg-yellow-400' : i === 2 ? 'bg-green-400' : i === 3 ? 'bg-blue-400' : 'bg-orange-400'}`}>
                    {i === 4 ? '+' : ''}
                  </div>
                ))}
              </div>
              <p className="text-2xl font-bold mb-2">10K+ worldwide clients</p>
              <p className="text-white/70 mb-6">Trusted by teams around the globe</p>
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                Get Free Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { title: 'Admin Dashboard', desc: 'Complete system control and monitoring', color: 'from-orange-400 to-red-500' },
              { title: 'Product Management', desc: 'Agile tools and kanban boards', color: 'from-green-400 to-teal-500' },
              { title: 'Financial Analytics', desc: 'Real-time reports and insights', color: 'from-blue-400 to-indigo-500' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl mb-4`}></div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-white/70">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
