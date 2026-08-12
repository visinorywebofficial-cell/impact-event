import { Sparkles, MapPin, Phone, Clock, Mail } from 'lucide-react'

export const Footer = (): React.JSX.Element => {
  return (
    <footer className='bg-zinc-950 border-t border-gold-500/10 text-foreground/70 py-16 relative overflow-hidden'>
      {/* Soft background glow */}
      <div className='absolute bottom-0 right-0 w-[400px] h-[200px] bg-gold-600/5 rounded-full filter blur-[100px] pointer-events-none' />

      <div className='max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10'>
        {/* About & Branding Column */}
        <div className='space-y-6 md:col-span-2'>
          <a href='#home' className='flex items-center gap-2 group' id='footer-logo'>
            <Sparkles className='w-6 h-6 text-gold-400 group-hover:rotate-12 transition-transform duration-300' />
            <span className='font-serif text-2xl font-bold tracking-wider gold-text-gradient uppercase'>
              Impact Events
            </span>
          </a>
          <p className='text-sm text-foreground/60 font-light leading-relaxed max-w-sm'>
            For 7 years, we have been crafting royal celebrations and luxurious setups in Rajkot. Specializing in luxury mandap decorators, grand reception stages, and high-end catering.
          </p>
          <div className='flex items-center gap-1.5 text-xs text-gold-400/80 font-semibold tracking-wider uppercase'>
            <span>5.0 Star Rated on Justdial</span>
            <span className='w-1 h-1 rounded-full bg-gold-400/50' />
            <span>32+ Reviews</span>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className='space-y-6'>
          <h4 className='font-serif text-lg font-bold text-white tracking-wide border-b border-gold-500/10 pb-2'>
            Quick Navigation
          </h4>
          <ul className='space-y-3.5 text-sm'>
            <li>
              <a href='#home' className='hover:text-gold-400 transition-colors' id='footer-link-home'>
                Home
              </a>
            </li>
            <li>
              <a href='#decor' className='hover:text-gold-400 transition-colors' id='footer-link-decor'>
                Decorations
              </a>
            </li>
            <li>
              <a href='#catering' className='hover:text-gold-400 transition-colors' id='footer-link-catering'>
                Catering Services
              </a>
            </li>
            <li>
              <a href='#stats' className='hover:text-gold-400 transition-colors' id='footer-link-stats'>
                Our Legacy
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className='space-y-6'>
          <h4 className='font-serif text-lg font-bold text-white tracking-wide border-b border-gold-500/10 pb-2'>
            Contact & Address
          </h4>
          <ul className='space-y-4 text-sm'>
            <li className='flex items-start gap-3'>
              <MapPin className='w-5 h-5 text-gold-400 shrink-0 mt-0.5' />
              <span className='font-light leading-relaxed'>
                Jamnagar Road, Near New Session Court, Rajkot, Gujarat
              </span>
            </li>
            <li className='flex items-center gap-3'>
              <Phone className='w-5 h-5 text-gold-400 shrink-0' />
              <a href='tel:08460299281' className='hover:text-gold-400 font-semibold' id='footer-phone-link'>
                +91 84602 99281
              </a>
            </li>
            <li className='flex items-center gap-3'>
              <Clock className='w-5 h-5 text-gold-400 shrink-0' />
              <span className='font-light'>Open until 9:30 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className='max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gold-500/10 flex flex-col sm:flex-row items-center justify-between text-xs text-foreground/40 font-medium gap-4'>
        <p>© {new Date().getFullYear()} Impact Events. All rights reserved.</p>
        <p>
          Location: Jamnagar Road, Rajkot | Business Owner Claimed
        </p>
      </div>
    </footer>
  )
}
