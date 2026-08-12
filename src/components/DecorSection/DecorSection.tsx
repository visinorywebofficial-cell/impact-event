'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Maximize2, X } from 'lucide-react'

export const DecorSection = (): React.JSX.Element => {
  const [activeImage, setActiveImage] = useState<string | null>(null)

  const items = [
    {
      id: 'mandap',
      title: 'Traditional & Royal Mandaps',
      category: 'Mandap Decoration',
      desc: 'Ornate gold-finished pillars adorned with fresh white roses and marigolds, layered under silk drapery and custom spotlights.',
      image: '/images/mandap_decor.png',
    },
    {
      id: 'entrance',
      title: 'Grand Entrance Arches',
      category: 'Pathway Entrance',
      desc: 'Elegant floral wisteria tunnels illuminated by clusters of fairy lights and tall glass tubes with floating candles.',
      image: '/images/entrance_decor.png',
    },
    {
      id: 'stage',
      title: 'Luxury Stage Backdrops',
      category: 'Reception Stage',
      desc: 'Stunning reception stages featuring golden architectural arches, massive rose walls, and ambient color-washed lighting.',
      image: '/images/event_stage.png',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 70,
        damping: 15,
      },
    },
  }

  return (
    <section id='decor' className='relative py-24 bg-zinc-950 overflow-hidden'>
      {/* Background elements */}
      <div className='absolute inset-0 z-0'>
        <div className='absolute top-0 right-1/4 w-96 h-96 bg-gold-600/5 rounded-full filter blur-[100px]' />
        <div className='absolute bottom-0 left-1/4 w-96 h-96 bg-gold-700/5 rounded-full filter blur-[100px]' />
      </div>

      <div className='relative z-10 max-w-7xl mx-auto px-6'>
        {/* Header */}
        <div className='text-center max-w-3xl mx-auto mb-20 space-y-4'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-widest'>
            <Sparkles className='w-3.5 h-3.5' />
            <span>Exquisite Decor</span>
          </div>
          <h2 className='font-serif text-4xl md:text-5xl font-bold tracking-tight text-white'>
            Mandap & Event Decorators
          </h2>
          <p className='text-base text-foreground/75 font-light leading-relaxed'>
            We design breathtaking architectural spaces that capture the essence of your celebration. From traditional rituals to modern luxury setups.
          </p>
        </div>

        {/* Decor Items Grid */}
        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, amount: 0.1 }}
          className='grid grid-cols-1 md:grid-cols-3 gap-8'
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className='group rounded-2xl overflow-hidden glass-effect border-gold-500/10 hover:border-gold-500/30 flex flex-col h-full transition-all duration-300'
            >
              {/* Image Container */}
              <div className='relative aspect-[4/3] overflow-hidden bg-zinc-900'>
                <div
                  className='absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105'
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
                {/* Image Overlay */}
                <div className='absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300' />
                
                {/* Maximize Button */}
                <button
                  onClick={() => setActiveImage(item.image)}
                  className='absolute top-4 right-4 p-2.5 rounded-full bg-luxury-bg/70 hover:bg-gold-500 text-white hover:text-luxury-bg border border-white/10 hover:border-gold-500 transition-all duration-300 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 shadow-lg'
                  aria-label='View fullscreen'
                >
                  <Maximize2 className='w-4 h-4' />
                </button>

                <div className='absolute bottom-4 left-4 px-3 py-1 rounded bg-gold-500/90 text-luxury-bg text-[10px] font-bold uppercase tracking-widest'>
                  {item.category}
                </div>
              </div>

              {/* Text Info */}
              <div className='p-6 flex-grow flex flex-col justify-between space-y-4'>
                <div className='space-y-2'>
                  <h3 className='font-serif text-xl font-bold text-white group-hover:text-gold-400 transition-colors duration-300'>
                    {item.title}
                  </h3>
                  <p className='text-sm text-foreground/60 font-light leading-relaxed'>
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox / Fullscreen Image Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className='fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur-sm cursor-zoom-out'
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImage(null)}
              className='absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-gold-500 text-white hover:text-luxury-bg border border-white/5 hover:border-gold-500 transition-all duration-300 z-50'
              aria-label='Close lightbox'
            >
              <X className='w-6 h-6' />
            </button>

            {/* Lightbox Image Container */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className='relative max-w-5xl max-h-[80vh] aspect-auto rounded-xl overflow-hidden border border-gold-500/20 shadow-2xl'
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage}
                alt='Decor Gallery Fullscreen'
                className='w-full h-full object-contain'
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
