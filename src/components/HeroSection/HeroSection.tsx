'use client'

import { motion } from 'framer-motion'
import { Star, MapPin, Calendar, Clock, Sparkles } from 'lucide-react'

interface HeroSectionProps {
  onOpenEnquiry: () => void
}

export const HeroSection = ({ onOpenEnquiry }: HeroSectionProps): React.JSX.Element => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  }

  const badgeVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        damping: 10,
        delay: 0.1,
      },
    },
  }

  return (
    <section
      id='home'
      className='relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-zinc-950'
    >
      {/* Background Image with Dark Overlays */}
      <div className='absolute inset-0 z-0'>
        <div
          className='absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 scale-105 transition-transform duration-1000'
          style={{ backgroundImage: `url('/images/entrance_decor.png')` }}
        />
        {/* Radial Gold Glow */}
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(197,155,39,0.12)_0%,rgba(9,9,11,0)_60%)]' />
        {/* Soft Dark Vignette Gradients */}
        <div className='absolute inset-0 bg-gradient-to-t from-luxury-bg via-luxury-bg/90 to-transparent' />
        <div className='absolute inset-0 bg-gradient-to-r from-luxury-bg/90 via-transparent to-luxury-bg/90' />
      </div>

      <div className='relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center'>
        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial='hidden'
          animate='visible'
          className='lg:col-span-7 text-left space-y-8'
        >
          {/* Tagline Badge */}
          <motion.div variants={badgeVariants} className='inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect border-gold-500/20 text-gold-400'>
            <Sparkles className='w-4 h-4 animate-pulse' />
            <span className='text-xs font-semibold uppercase tracking-widest'>Rajkot&apos;s Premier Event Stylists</span>
          </motion.div>

          {/* Headline */}
          <div className='space-y-4'>
            <motion.h1
              variants={itemVariants}
              className='font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-none'
            >
              Making Every <br />
              <span className='gold-text-gradient gold-text-glow'>Impact</span> Beautiful
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className='text-lg md:text-xl text-foreground/80 max-w-2xl font-light leading-relaxed'
            >
              Transforming your dream events into visual masterpieces. Specializing in luxury mandap decorations, royal stage setups, and premium catering services in Rajkot.
            </motion.p>
          </div>

          {/* Quick Info Badges */}
          <motion.div
            variants={itemVariants}
            className='grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-xl'
          >
            <div className='p-4 rounded-2xl glass-effect flex flex-col gap-1 border-gold-500/10'>
              <div className='flex items-center gap-1.5 text-gold-400'>
                <Star className='w-4 h-4 fill-current' />
                <span className='text-sm font-bold'>5.0 Rating</span>
              </div>
              <span className='text-xs text-foreground/60'>32+ Verified Reviews</span>
            </div>
            
            <div className='p-4 rounded-2xl glass-effect flex flex-col gap-1 border-gold-500/10'>
              <div className='flex items-center gap-1.5 text-gold-400'>
                <Calendar className='w-4 h-4' />
                <span className='text-sm font-bold'>7+ Years</span>
              </div>
              <span className='text-xs text-foreground/60'>In Event Excellence</span>
            </div>

            <div className='p-4 rounded-2xl glass-effect col-span-2 sm:col-span-1 flex flex-col gap-1 border-gold-500/10'>
              <div className='flex items-center gap-1.5 text-gold-400'>
                <MapPin className='w-4 h-4' />
                <span className='text-sm font-bold'>Rajkot</span>
              </div>
              <span className='text-xs text-foreground/60'>Jamnagar Road</span>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={itemVariants} className='flex flex-wrap gap-4 pt-2'>
            <button
              onClick={onOpenEnquiry}
              className='px-8 py-4 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-bg font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-xl shadow-gold-500/15 hover:shadow-gold-500/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-95'
              id='hero-enquire-btn'
            >
              Enquire Now
            </button>
            <a
              href='https://wa.me/918460299281?text=Hello%20Impact%20Events,%20I%20would%20like%20to%20enquire%20about%20your%20services.'
              target='_blank'
              rel='noopener noreferrer'
              className='px-8 py-4 rounded-xl glass-effect hover:bg-gold-500/10 border-gold-500/20 text-gold-400 hover:text-white font-bold uppercase tracking-widest text-xs transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 flex items-center gap-2'
              id='hero-whatsapp-btn'
            >
              <svg className='w-4 h-4 fill-current' viewBox='0 0 24 24'>
                <path d='M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.486.002 9.539-4.484 9.542-9.53.002-2.446-.953-4.747-2.687-6.48C16.495 2.853 14.199 1.9 11.778 1.9 6.294 1.9 2.074 6.474 2.07 11.96c-.001 1.705.452 3.37 1.312 4.816l-.993 3.629 3.73-.978h-.002z' />
              </svg>
              <span>WhatsApp Chat</span>
            </a>
          </motion.div>

          {/* Working hours metadata */}
          <motion.div variants={itemVariants} className='flex items-center gap-4 text-xs text-foreground/50 font-medium tracking-wide'>
            <div className='flex items-center gap-1.5'>
              <Clock className='w-3.5 h-3.5 text-gold-500/60' />
              <span>Open until 9:30 PM</span>
            </div>
            <div className='w-1 h-1 rounded-full bg-foreground/30' />
            <div>7 Years of Professional Excellence</div>
          </motion.div>
        </motion.div>

        {/* Decorative Right Image Panel */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
          className='lg:col-span-5 relative h-[450px] md:h-[550px] w-full rounded-2xl overflow-hidden shadow-2xl border border-gold-500/20 group'
        >
          <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-700 ease-out'
            style={{ backgroundImage: `url('/images/mandap_decor.png')` }}
          />
          <div className='absolute inset-0 bg-gradient-to-t from-luxury-bg via-transparent to-transparent opacity-80' />
          
          {/* Float Tag */}
          <div className='absolute bottom-6 left-6 right-6 p-6 rounded-xl glass-effect border-gold-500/10 space-y-1.5'>
            <span className='text-[10px] tracking-widest uppercase font-bold text-gold-400'>Signature Decors</span>
            <h3 className='font-serif text-2xl font-bold text-white'>Royal Mandap Theme</h3>
            <p className='text-xs text-foreground/60'>Impeccable gold details combined with white orchids and custom lighting arrays.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
