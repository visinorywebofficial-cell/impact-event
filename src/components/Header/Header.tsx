'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X, Sparkles } from 'lucide-react'

interface HeaderProps {
  onOpenEnquiry: () => void
}

export const Header = ({ onOpenEnquiry }: HeaderProps): React.JSX.Element => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = (): void => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Decorations', href: '#decor' },
    { name: 'Catering', href: '#catering' },
    { name: 'Our Impact', href: '#stats' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'py-4 bg-luxury-bg/85 backdrop-blur-md border-b border-gold-500/10'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className='max-w-7xl mx-auto px-6 flex items-center justify-between'>
        {/* Logo */}
        <a href='#home' className='flex items-center gap-2 group' id='nav-logo'>
          <Sparkles className='w-6 h-6 text-gold-400 group-hover:rotate-12 transition-transform duration-300' />
          <span className='font-serif text-2xl font-bold tracking-wider gold-text-gradient uppercase'>
            Impact Events
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className='hidden md:flex items-center gap-8'>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className='text-sm uppercase tracking-widest font-medium text-foreground/80 hover:text-gold-400 transition-colors duration-300'
              id={`nav-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className='hidden md:flex items-center gap-4'>
          <a
            href='tel:08460299281'
            className='flex items-center gap-2 text-sm tracking-wider font-semibold text-foreground/80 hover:text-gold-400 transition-colors duration-300'
            id='nav-call-btn'
          >
            <Phone className='w-4 h-4 text-gold-400' />
            <span>+91 84602 99281</span>
          </a>
          <button
            onClick={onOpenEnquiry}
            className='px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-bg font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/25 active:scale-95'
            id='nav-enquire-btn'
          >
            Enquire Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className='md:hidden p-2 text-foreground/80 hover:text-gold-400 transition-colors'
          aria-label='Toggle menu'
          id='nav-mobile-toggle'
        >
          {isMobileMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className='md:hidden bg-luxury-bg/95 backdrop-blur-lg border-b border-gold-500/15 overflow-hidden'
          >
            <div className='px-6 py-6 flex flex-col gap-6'>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className='text-sm uppercase tracking-widest font-medium text-foreground/80 hover:text-gold-400 transition-colors duration-300 py-1 border-b border-foreground/5'
                  id={`nav-mobile-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}
              <div className='flex flex-col gap-4 pt-2'>
                <a
                  href='tel:08460299281'
                  className='flex items-center gap-2 text-sm tracking-wider font-semibold text-foreground/85 hover:text-gold-400 transition-colors duration-300'
                  id='nav-mobile-call-btn'
                >
                  <Phone className='w-4 h-4 text-gold-400' />
                  <span>+91 84602 99281</span>
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    onOpenEnquiry()
                  }}
                  className='w-full py-3 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-bg font-bold text-center text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-gold-500/10'
                  id='nav-mobile-enquire-btn'
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
