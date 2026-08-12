'use client'

import { useState } from 'react'
import { Header } from '@/components/Header/Header'
import { HeroSection } from '@/components/HeroSection/HeroSection'
import { DecorSection } from '@/components/DecorSection/DecorSection'
import { CateringSection } from '@/components/CateringSection/CateringSection'
import { StatsSection } from '@/components/StatsSection/StatsSection'
import { EnquiryModal } from '@/components/EnquiryModal/EnquiryModal'
import { Footer } from '@/components/Footer/Footer'

export default function Home(): React.JSX.Element {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)

  return (
    <>
      {/* Floating Navbar */}
      <Header onOpenEnquiry={(): void => setIsEnquiryOpen(true)} />

      {/* Main Sections */}
      <main className='flex-grow'>
        <HeroSection onOpenEnquiry={(): void => setIsEnquiryOpen(true)} />
        <DecorSection />
        <CateringSection />
        <StatsSection />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Contact Enquiry Modal Overlay */}
      <EnquiryModal isOpen={isEnquiryOpen} onClose={(): void => setIsEnquiryOpen(false)} />
    </>
  )
}
