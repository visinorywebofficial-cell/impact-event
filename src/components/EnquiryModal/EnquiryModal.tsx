'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Send } from 'lucide-react'

interface EnquiryModalProps {
  isOpen: boolean
  onClose: () => void
}

export const EnquiryModal = ({ isOpen, onClose }: EnquiryModalProps): React.JSX.Element | null => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [eventType, setEventType] = useState('complete')
  const [message, setMessage] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()

    // Form validation check
    if (!name || !phone || !date) {
      alert('Please fill out all required fields')
      return
    }

    // Prefill WhatsApp message string
    const eventTypeLabel = 
      eventType === 'decor' 
        ? 'Mandap & Stage Decoration' 
        : eventType === 'catering' 
        ? 'Catering Services' 
        : eventType === 'complete' 
        ? 'Complete Event Setup (Decor + Catering)' 
        : 'Other Services'

    const waMessage = `Hello Impact Events! I would like to book/enquire about your services. Here are my details:
- Name: ${name}
- Phone: ${phone}
- Event Date: ${date}
- Service Type: ${eventTypeLabel}
- Message/Requirements: ${message || 'N/A'}`

    const encodedMessage = encodeURIComponent(waMessage)
    const waLink = `https://wa.me/918460299281?text=${encodedMessage}`

    // Open WhatsApp in a new tab
    window.open(waLink, '_blank')
    onClose()
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4'>
      {/* Modal backdrop wrapper close trigger */}
      <div className='absolute inset-0 cursor-default' onClick={onClose} />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className='relative z-10 w-full max-w-lg rounded-2xl glass-effect p-8 border-gold-500/25 bg-luxury-bg shadow-2xl overflow-y-auto max-h-[90vh]'
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className='absolute top-4 right-4 p-2 rounded-full text-foreground/50 hover:text-gold-400 hover:bg-gold-500/10 transition-colors'
          aria-label='Close modal'
          id='close-enquiry-modal'
        >
          <X className='w-5 h-5' />
        </button>

        {/* Header */}
        <div className='mb-6 text-center space-y-1.5'>
          <h3 className='font-serif text-2xl font-bold text-white tracking-wide'>
            Book Your Event
          </h3>
          <p className='text-xs text-foreground/60 font-light'>
            Send us your details to instantly chat on WhatsApp or get a callback.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className='space-y-5'>
          {/* Name */}
          <div className='space-y-1.5'>
            <label htmlFor='enquiry-name' className='text-xs font-semibold uppercase tracking-wider text-gold-400/90'>
              Full Name <span className='text-rose-500'>*</span>
            </label>
            <input
              type='text'
              id='enquiry-name'
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Enter your full name'
              className='w-full px-4 py-3 rounded-xl bg-zinc-900 border border-gold-500/10 focus:border-gold-500/40 text-sm text-white placeholder-foreground/30 focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-all duration-300'
            />
          </div>

          {/* Phone */}
          <div className='space-y-1.5'>
            <label htmlFor='enquiry-phone' className='text-xs font-semibold uppercase tracking-wider text-gold-400/90'>
              Phone Number <span className='text-rose-500'>*</span>
            </label>
            <input
              type='tel'
              id='enquiry-phone'
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder='Enter your 10-digit number'
              className='w-full px-4 py-3 rounded-xl bg-zinc-900 border border-gold-500/10 focus:border-gold-500/40 text-sm text-white placeholder-foreground/30 focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-all duration-300'
            />
          </div>

          {/* Event Date */}
          <div className='space-y-1.5'>
            <label htmlFor='enquiry-date' className='text-xs font-semibold uppercase tracking-wider text-gold-400/90'>
              Event Date <span className='text-rose-500'>*</span>
            </label>
            <input
              type='date'
              id='enquiry-date'
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className='w-full px-4 py-3 rounded-xl bg-zinc-900 border border-gold-500/10 focus:border-gold-500/40 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-all duration-300 [color-scheme:dark]'
            />
          </div>

          {/* Event Type */}
          <div className='space-y-1.5'>
            <label htmlFor='enquiry-type' className='text-xs font-semibold uppercase tracking-wider text-gold-400/90'>
              Service Required
            </label>
            <select
              id='enquiry-type'
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className='w-full px-4 py-3 rounded-xl bg-zinc-900 border border-gold-500/10 focus:border-gold-500/40 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-all duration-300'
            >
              <option value='complete'>Complete Event Setup (Decor + Catering)</option>
              <option value='decor'>Mandap & Stage Decoration Only</option>
              <option value='catering'>Catering & Culinary Services Only</option>
              <option value='other'>Other Custom Requirements</option>
            </select>
          </div>

          {/* Message */}
          <div className='space-y-1.5'>
            <label htmlFor='enquiry-message' className='text-xs font-semibold uppercase tracking-wider text-gold-400/90'>
              Additional Details / Guests count
            </label>
            <textarea
              id='enquiry-message'
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder='E.g. Expected guest count, venue address, theme preferences...'
              className='w-full px-4 py-3 rounded-xl bg-zinc-900 border border-gold-500/10 focus:border-gold-500/40 text-sm text-white placeholder-foreground/30 focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-all duration-300 resize-none'
            />
          </div>

          {/* Submit */}
          <button
            type='submit'
            id='enquiry-submit'
            className='w-full py-4 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-bg font-bold uppercase tracking-widest text-xs transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/20'
          >
            <Send className='w-4 h-4' />
            <span>Send WhatsApp Inquiry</span>
          </button>
        </form>
      </motion.div>
    </div>
  )
}
