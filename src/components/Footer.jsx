import React from 'react'
import { motion } from 'framer-motion'
import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Heart } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

const Footer = () => {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '#about', label: t('nav.about') },
    { href: '#activities', label: t('nav.activities') },
    { href: '#testimonials', label: t('nav.testimonials') },
    { href: '#contact', label: t('nav.contact') }
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-primary-800 text-white">
      <div className="container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-primary-700 rounded-full">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">{t('hero.title')}</span>
            </div>
            <p className="text-primary-200 leading-relaxed mb-4">
              {t('footer.description')}
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 bg-primary-700 rounded-full hover:bg-primary-600 transition-colors duration-300"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-200 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="/admin"
                  className="text-primary-200 hover:text-white transition-colors duration-300"
                >
                  {t('nav.adminPortal')}
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-4">{t('footer.contactInfo')}</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-300 mt-0.5" />
                <div className="text-primary-200">
                  <p>123 Serenity Lane</p>
                  <p>Peaceful Valley, CA 90210</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-300" />
                <span className="text-primary-200">+1 (555) 123-CALM</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-300" />
                <span className="text-primary-200">info@meditationassoc.org</span>
              </div>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4">{t('footer.stayConnected')}</h3>
            <p className="text-primary-200 mb-4">
              {t('footer.newsletterDesc')}
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
                className="w-full px-4 py-2 bg-primary-700 border border-primary-600 rounded-lg text-white placeholder-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button className="w-full bg-secondary-600 hover:bg-secondary-700 text-white px-4 py-2 rounded-lg transition-colors duration-300">
                {t('footer.subscribe')}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="border-t border-primary-700 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between"
        >
          <p className="text-primary-200 text-sm">
            © {currentYear} {t('hero.title')}. {t('footer.allRightsReserved')}
          </p>
          <div className="flex items-center space-x-1 text-primary-200 text-sm mt-4 md:mt-0">
            <span>{t('footer.madeWith')}</span>
            <Heart className="h-4 w-4 text-red-400" />
            <span>{t('footer.forInnerPeace')}</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

