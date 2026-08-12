'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Utensils, Award, CheckCircle2, ChevronRight } from 'lucide-react'

export const CateringSection = (): React.JSX.Element => {
  const [activeTab, setActiveTab] = useState<'gujarati' | 'punjabi' | 'live' | 'desserts'>('gujarati')

  const menus = {
    gujarati: {
      title: 'Traditional Royal Gujarati',
      desc: 'Authentic flavors curated for grand celebrations. A rich spread of traditional farsans, main courses, and slow-cooked dals.',
      items: ['Kesar Shrikhand & Basundi', 'Live Dhokla & Patra Station', 'Authentic Ringan Ravaiya & Undhiyu', 'Royal Gujarati Dal with dry fruits', 'Puran Poli & Ghee-loaded Rotlis'],
    },
    punjabi: {
      title: 'Grand North Indian & Punjabi',
      desc: 'Rich, spicy, and buttery North Indian delicacies. Live clay tandoors serving freshly baked breads and rich gravies.',
      items: ['Slow-cooked Dal Makhani', 'Paneer Tikka Masala in copper vessels', 'Stuffed Amritsari Kulcha Live', 'Hara Bhara Kabab & Veg Seekh', 'Rich Kesar Phirni & Gulab Jamun'],
    },
    live: {
      title: 'Exotic Live Counters',
      desc: 'Interactive food stations that add drama and fresh flavors to your events. Handcrafted pizzas, dim sums, and street food.',
      items: ['Wood-Fired Pizza Station', 'Gourmet Chaat & Pani Puri Lounge', 'Live Wok Station (Asian Fusion)', 'Exotic Pasta Bar with premium sauces', 'Live Mocktail & Liquid Nitrogen Bar'],
    },
    desserts: {
      title: 'Signature Desserts & Confectionery',
      desc: 'A luxurious dessert display combining traditional Indian sweets with modern international patisserie.',
      items: ['Hot Jalebi with Rabdi live', 'Chilled Mango/Kesar Rasmalai', 'Artisanal Ice Cream Rolls', 'Assorted Baklavas & Macarons', 'Warm Moong Dal Halwa with silver work'],
    },
  }

  const features = [
    { icon: Utensils, label: 'Custom Tailored Menus' },
    { icon: Award, label: '5-Star Hygiene Standards' },
    { icon: CheckCircle2, label: 'Highly Professional Service Staff' },
  ]

  return (
    <section id='catering' className='relative py-24 bg-zinc-950/40 border-y border-gold-500/5 overflow-hidden'>
      <div className='absolute inset-0 z-0'>
        <div className='absolute -bottom-20 right-10 w-[500px] h-[500px] bg-gold-600/5 rounded-full filter blur-[120px] pointer-events-none' />
      </div>

      <div className='relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center'>
        {/* Left Side - Image & Key Highlights */}
        <div className='lg:col-span-6 space-y-8'>
          <div className='space-y-4'>
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-widest'>
              <Sparkles className='w-3.5 h-3.5' />
              <span>Royal Catering</span>
            </div>
            <h2 className='font-serif text-4xl md:text-5xl font-bold tracking-tight text-white'>
              Culinary Artistry
            </h2>
            <p className='text-base text-foreground/75 font-light leading-relaxed'>
              We believe food is the soul of any event. Our culinary experts curate exquisite menus that blend rich traditional Indian recipes with global flavors, all presented in grand royal setups.
            </p>
          </div>

          {/* Interactive Feature List */}
          <div className='space-y-4'>
            {features.map((feat, index) => {
              const Icon = feat.icon
              return (
                <div key={index} className='flex items-center gap-3.5 p-4 rounded-xl glass-effect border-gold-500/10 hover:border-gold-500/20 transition-colors duration-300'>
                  <div className='p-2 rounded-lg bg-gold-500/10 text-gold-400'>
                    <Icon className='w-5 h-5' />
                  </div>
                  <span className='text-sm font-medium text-foreground/90'>{feat.label}</span>
                </div>
              )
            })}
          </div>

          {/* Setup Preview */}
          <div className='relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-gold-500/10 group shadow-lg'>
            <div
              className='absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105'
              style={{ backgroundImage: `url('/images/catering_setup.png')` }}
            />
            <div className='absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-70' />
            <div className='absolute bottom-4 left-4 right-4 flex items-center justify-between'>
              <span className='text-xs font-semibold uppercase tracking-wider text-white bg-gold-600/90 px-3 py-1.5 rounded'>
                Luxury Banquet Presentation
              </span>
            </div>
          </div>
        </div>

        {/* Right Side - Interactive Menu Explorer */}
        <div className='lg:col-span-6 space-y-8 h-full flex flex-col justify-center'>
          <h3 className='font-serif text-2xl font-bold text-white tracking-wide border-b border-gold-500/15 pb-4'>
            Explore Signature Menus
          </h3>

          {/* Tab Selector Buttons */}
          <div className='grid grid-cols-2 gap-3'>
            {(Object.keys(menus) as Array<keyof typeof menus>).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3.5 px-4 rounded-xl border font-semibold text-xs uppercase tracking-widest text-center transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-gold-600 to-gold-400 border-gold-400 text-luxury-bg shadow-lg shadow-gold-500/10'
                    : 'bg-luxury-bg/50 border-gold-500/15 text-foreground/70 hover:border-gold-500/30 hover:text-white'
                }`}
              >
                {tab === 'gujarati'
                  ? 'Gujarati'
                  : tab === 'punjabi'
                  ? 'Punjabi'
                  : tab === 'live'
                  ? 'Live Counters'
                  : 'Desserts'}
              </button>
            ))}
          </div>

          {/* Tab Content Display */}
          <div className='relative min-h-[300px] p-6 rounded-2xl glass-effect border-gold-500/15 bg-luxury-bg/80 flex flex-col justify-between flex-grow shadow-2xl'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className='space-y-6'
              >
                <div className='space-y-2'>
                  <h4 className='font-serif text-xl font-bold text-gold-400'>
                    {menus[activeTab].title}
                  </h4>
                  <p className='text-sm text-foreground/60 font-light leading-relaxed'>
                    {menus[activeTab].desc}
                  </p>
                </div>

                {/* Bullet List */}
                <ul className='grid grid-cols-1 sm:grid-cols-2 gap-3.5'>
                  {menus[activeTab].items.map((item, index) => (
                    <li key={index} className='flex items-start gap-2 text-sm text-foreground/80 font-medium'>
                      <ChevronRight className='w-4 h-4 text-gold-500 mt-0.5 shrink-0' />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className='mt-8 pt-6 border-t border-gold-500/10 flex items-center justify-between text-xs text-foreground/45 font-medium'>
              <span>* Dishes can be customized as per preferences</span>
              <span className='text-gold-400 font-bold'>Impact Catering Services</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
