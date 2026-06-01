import React from 'react';
import Link from 'next/link';
import { Mail, Sparkles, ArrowUpRight } from 'lucide-react';
 
const Footer = () => {
  const currentYear = new Date().getFullYear();
 
  return (
    <footer className="relative bg-[#0a1128] text-gray-400 py-16 px-6 md:px-16 border-t border-gray-900 w-full mt-auto overflow-hidden">
     
      {/* BACKGROUND CREATIVE ELEMENTS: Subtle Tricolor Ambient Glow Layers */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-72 h-32 bg-[#FF9933]/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-0 left-2/4 -translate-y-1/2 w-64 h-24 bg-white/5 blur-2xl rounded-full pointer-events-none" />
      <div className="absolute top-0 left-3/4 -translate-y-1/2 w-72 h-32 bg-[#128807]/10 blur-3xl rounded-full pointer-events-none" />
 
      {/* Main Grid Content Container */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 md:pl-16 relative z-10">
       
        {/* Column 1: Brand & Premium Typography */}
        <div className="space-y-5">
          {/* Creative Brand Header with Saffron to White Gradient */}
          <h2 className="inline-block text-3xl font-extrabold tracking-tight bg-linear-to-r from-[#FF9933] via-white to-white bg-clip-text text-transparent">
            ValueSetu
          </h2>
         
          <p className="text-gray-200 font-medium text-sm leading-snug">
            Bridging Challenges to Platform Value
          </p>
         
          <p className="text-xs leading-relaxed max-w-sm text-gray-400">
            We help enterprises maximize their operations investment through specialist talent,
            advisory, consulting, implementation, and AI-led governance.
          </p>
        </div>
 
        {/* Column 2: Quick Links with Interactive Hover Effects */}
        <div className="space-y-5 md:pl-12">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-200/80">
            Quick Links
          </h3>
          <ul className="space-y-3 text-xs">
            {['Home', 'Services', 'AI Control Tower', 'Industries', 'Careers', 'Contact Us'].map((link) => (
              <li key={link} className="group/item">
                <Link
                  href={`/${link.toLowerCase().replace(/\s+/g, '-')}`}
                  className="hover:text-white transition-colors duration-200 flex items-center gap-2 w-fit"
                >
                  {/* Custom Sparkle Icon accentuation for the AI Link utilizing Saffron color grade */}
                  {link === 'AI Control Tower' ? (
                    <Sparkles size={13} className="text-[#FF9933] animate-pulse shrink-0" />
                  ) : (
                    <span className="w-1 h-1 rounded-full bg-[#128807] opacity-0 group-hover/item:opacity-100 transition-opacity shrink-0" />
                  )}
                  <span className="relative">
                    {link}
                    <span className="absolute left-0 bottom-0 w-0 h-px bg-white transition-all duration-200 group-hover/item:w-full" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
 
        {/* Column 3: Contact Info with Creative Tricolor Glow Card */}
        <div className="space-y-5">
          {/* Title styled with a clean White to India Green Gradient masking */}
          <h3 className="inline-block text-sm font-semibold uppercase tracking-wider bg-linear-to-r from-white to-[#128807] bg-clip-text text-transparent">
            Contact Hub
          </h3>
         
          <ul className="space-y-3 text-xs">
            <li>
              <a
                href="mailto:contact@valuesetu.com"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-white/2 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all duration-300 group"
              >
                <div className="w-7 h-7 rounded-lg bg-[#FF9933]/10 flex items-center justify-center text-[#FF9933] group-hover:bg-[#FF9933]/20 transition-colors">
                  <Mail size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Email Us</span>
                  <span className="text-gray-300 group-hover:text-white transition-colors">contact@valuesetu.com</span>
                </div>
              </a>
            </li>
           
            <li>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-white/2 border border-white/5 hover:border-[#128807]/30 hover:bg-[#128807]/5 transition-all duration-300 group"
              >
                <div className="w-7 h-7 rounded-lg bg-[#128807]/10 flex items-center justify-center text-[#128807] group-hover:bg-[#128807]/20 transition-colors">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                  </svg>
                </div>
                <div className="flex grow items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Network</span>
                    <span className="text-gray-300 group-hover:text-white transition-colors">LinkedIn Profile</span>
                  </div>
                  <ArrowUpRight size={14} className="text-gray-600 group-hover:text-white transition-colors mr-1" />
                </div>
              </a>
            </li>
          </ul>
        </div>
 
      </div>
 
      {/* Bottom Layout Copyright Stripe with Subtle Center Border */}
      <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-gray-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-wide relative z-10">
        <p className="text-gray-500">&copy; {currentYear} ValueSetu. All rights reserved.</p>
       
        {/* Decorative Tricolor Accent Line Indicator representing the brief color grading cleanly */}
        <div className="flex items-center gap-1 opacity-30">
          <span className="w-6 h-0.5 rounded-full bg-[#FF9933]" />
          <span className="w-6 h-0.5 rounded-full bg-white" />
          <span className="w-6 h-0.5 rounded-full bg-[#128807]" />
        </div>
      </div>
    </footer>
  );
};
 
export default Footer;
 