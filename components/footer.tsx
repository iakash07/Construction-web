'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, ArrowUp, ArrowUpRight, Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';

const quickLinks = ['Home', 'About Us', 'Projects', 'Our Team', 'Careers', 'Insights', 'Contact'];
const services = ['Project Management', 'Construction', 'Interior Fit-Outs', 'Design & Build', 'Consulting'];

export default function Footer() {
  const [email, setEmail] = useState('');

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer id="footer" className="bg-luxury-black border-t border-white/[0.05] relative overflow-hidden">
      {/* BG grid */}
      <div className="absolute inset-0 blueprint-bg opacity-20 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-20 pb-8 relative">
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 bg-luxury-red rounded-sm flex items-center justify-center text-white font-heading font-bold text-lg">
                C
              </div>
              <div>
                <div className="text-white font-heading font-semibold text-sm leading-tight tracking-wide">CRESCENTIA</div>
                <div className="text-white/40 text-[10px] tracking-[0.2em] uppercase font-body">India Ventures</div>
              </div>
            </div>
            <p className="text-white/40 font-body text-sm leading-relaxed mb-6">
              We construct dreams and build realities while forging genuinely strong relationships with our valued clients across India.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Instagram, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-luxury-red/50 hover:bg-luxury-red/10 transition-all duration-300 magnetic-btn"
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-body font-semibold text-sm tracking-widest uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button className="text-white/40 hover:text-white font-body text-sm transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-4 h-px bg-luxury-red transition-all duration-300" />
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-body font-semibold text-sm tracking-widest uppercase mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((svc) => (
                <li key={svc}>
                  <button className="text-white/40 hover:text-white font-body text-sm transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-4 h-px bg-luxury-red transition-all duration-300" />
                    {svc}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="text-white font-body font-semibold text-sm tracking-widest uppercase mb-6">Contact Us</h4>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 text-white/40">
                <MapPin size={14} className="text-luxury-red mt-0.5 shrink-0" />
                <span className="font-body text-sm leading-relaxed">
                  Crescentia India Ventures Pvt. Ltd.<br />
                  Golf Course Extension Road,<br />
                  Gurugram, Haryana — 122002
                </span>
              </div>
              <div className="flex items-center gap-3 text-white/40 hover:text-white transition-colors">
                <Phone size={14} className="text-luxury-red shrink-0" />
                <span className="font-body text-sm">+91 124-456 7890</span>
              </div>
              <div className="flex items-center gap-3 text-white/40 hover:text-white transition-colors">
                <Mail size={14} className="text-luxury-red shrink-0" />
                <span className="font-body text-sm">info@crescentia.in</span>
              </div>
            </div>

            {/* Newsletter */}
            <h4 className="text-white font-body font-semibold text-sm tracking-widest uppercase mb-3">Newsletter</h4>
            <p className="text-white/40 font-body text-xs mb-3">Stay updated with our latest insights and updates.</p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-luxury-dark border border-white/10 rounded-lg px-3 py-2.5 text-white text-xs font-body placeholder:text-white/30 focus:outline-none focus:border-luxury-red/50 transition-colors"
              />
              <button className="w-10 h-10 bg-luxury-red rounded-lg flex items-center justify-center hover:bg-luxury-red-dark transition-colors magnetic-btn">
                <ArrowUpRight size={14} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.05] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 font-body text-xs">
            &copy; 2024 Crescentia India Ventures Pvt. Ltd. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms & Conditions'].map((link) => (
              <button key={link} className="text-white/30 hover:text-white font-body text-xs transition-colors duration-300">
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-luxury-red rounded-full flex items-center justify-center z-[9000] hover:scale-110 transition-transform duration-300 glow-red magnetic-btn shadow-2xl"
      >
        <ArrowUp size={16} className="text-white" />
      </button>
    </footer>
  );
}
