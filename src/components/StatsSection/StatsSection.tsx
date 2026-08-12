'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sparkles, Award, Star, Users, CheckCircle } from 'lucide-react'

interface StatCardProps {
  end: number
  suffix?: string
  decimals?: boolean
  label: string
  desc: string
  icon: React.ComponentType<{ className?: string }>
}

const StatCard = ({ end, suffix = '', decimals = false, label, desc, icon: Icon }: StatCardProps): React.JSX.Element => {
  const [count, setCount] = useState(decimals ? 0.0 : 0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null
      const duration = 2000 // 2 seconds

      const animate = (timestamp: number): void => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / duration, 1)
        
        // Easing function outQuad
        const easeProgress = progress * (2 - progress)
        const currentCount = easeProgress * end

        if (decimals) {
          setCount(parseFloat(currentCount.toFixed(1)))
        } else {
          setCount(Math.floor(currentCount))
        }

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          setCount(end)
        }
      }

      requestAnimationFrame(animate)
    }
  }, [isInView, end, decimals])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 80 }}
      className='p-8 rounded-2xl glass-effect glass-effect-hover border-gold-500/10 text-center space-y-4 shadow-xl'
    >
      <div className='w-12 h-12 mx-auto rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400'>
        <Icon className='w-6 h-6' />
      </div>

      <div className='space-y-1'>
        <h3 className='font-serif text-4xl md:text-5xl font-bold text-white tracking-tight'>
          <span>{count}</span>
          <span className='text-gold-400'>{suffix}</span>
        </h3>
        <p className='text-sm uppercase tracking-widest font-semibold text-gold-400'>{label}</p>
      </div>

      <p className='text-xs text-foreground/60 leading-relaxed font-light'>{desc}</p>
    </motion.div>
  )
}

export const StatsSection = (): React.JSX.Element => {
  const stats = [
    {
      end: 5.0,
      suffix: '',
      decimals: true,
      label: 'Verified Rating',
      desc: 'Flawless 5.0 rating on Justdial based on verified reviews in Rajkot.',
      icon: Star,
    },
    {
      end: 32,
      suffix: '+',
      decimals: false,
      label: 'Verified Reviews',
      desc: 'Top marks from corporate clients and families in Jamnagar Road.',
      icon: Users,
    },
    {
      end: 7,
      suffix: '+ Years',
      decimals: false,
      label: 'Experience',
      desc: 'Providing grand event decorations and stellar catering setups since 2019.',
      icon: Award,
    },
    {
      end: 500,
      suffix: '+ Events',
      decimals: false,
      label: 'Completed',
      desc: 'Successfully executed weddings, receptions, catering functions, and corporate events.',
      icon: CheckCircle,
    },
  ]

  return (
    <section id='stats' className='relative py-24 bg-zinc-950 overflow-hidden'>
      {/* Background decoration */}
      <div className='absolute inset-0 z-0'>
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gold-500/5 rounded-full filter blur-[130px] pointer-events-none' />
      </div>

      <div className='relative z-10 max-w-7xl mx-auto px-6 space-y-20'>
        {/* Title */}
        <div className='text-center max-w-3xl mx-auto space-y-4'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-widest'>
            <Sparkles className='w-3.5 h-3.5' />
            <span>Proven Trust</span>
          </div>
          <h2 className='font-serif text-4xl md:text-5xl font-bold tracking-tight text-white'>
            Our Legacy in Rajkot
          </h2>
          <p className='text-base text-foreground/75 font-light leading-relaxed'>
            For over 7 years, Impact Events has set the benchmark for luxury celebrations, weddings, and premium caterers.
          </p>
        </div>

        {/* Stats Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              end={stat.end}
              suffix={stat.suffix}
              decimals={stat.decimals}
              label={stat.label}
              desc={stat.desc}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
