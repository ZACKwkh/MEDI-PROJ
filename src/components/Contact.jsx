import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { useLanguage } from '../contexts/LanguageContext'

const Contact = ({ onJoinUsClick }) => {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.1 })

  const contactInfo = [
    {
      icon: MapPin,
      title: t('contact.visitUs'),
      details: ["123 Serenity Lane", "Peaceful Valley, CA 90210"],
      color: "text-primary-600"
    },
    {
      icon: Phone,
      title: t('contact.callUs'),
      details: ["+1 (555) 123-CALM", "+1 (555) 123-2256"],
      color: "text-secondary-600"
    },
    {
      icon: Mail,
      title: t('contact.emailUs'),
      details: ["info@meditationassoc.org", "events@meditationassoc.org"],
      color: "text-primary-600"
    },
    {
      icon: Clock,
      title: t('contact.hours'),
      details: ["Mon-Fri: 6:00 AM - 9:00 PM", "Sat-Sun: 7:00 AM - 8:00 PM"],
      color: "text-secondary-600"
    }
  ]

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" }
  ]

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-800 mb-6">
            {t('contact.title')}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-primary-800 mb-6">
                {t('contact.info')}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg bg-primary-100 ${info.color}`}>
                      <info.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary-800 mb-1">
                        {info.title}
                      </h4>
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-gray-600 text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-primary-800 mb-4">
                {t('contact.findCenter')}
              </h3>
              <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-primary-600 mx-auto mb-2" />
                  <p className="text-gray-600">Interactive Map</p>
                  <p className="text-sm text-gray-500">{t('contact.centerLocation')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-primary-800 mb-6">
                {t('contact.startJourney')}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t('contact.startJourneyDesc')}
              </p>
              
              <div className="space-y-4">
                <Button 
                  size="lg" 
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white"
                  onClick={onJoinUsClick}
                >
                  {t('contact.joinCommunity')}
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="w-full border-secondary-300 text-secondary-700 hover:bg-secondary-50"
                >
                  {t('contact.scheduleVisit')}
                </Button>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-primary-800 mb-6">
                {t('contact.faq')}
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-primary-700 mb-1">
                    {t('contact.faqExperience')}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {t('contact.faqExperienceAnswer')}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary-700 mb-1">
                    {t('contact.faqBring')}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {t('contact.faqBringAnswer')}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary-700 mb-1">
                    {t('contact.faqFees')}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {t('contact.faqFeesAnswer')}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <h3 className="text-xl font-bold text-primary-800 mb-4">
                {t('contact.followJourney')}
              </h3>
              <div className="flex justify-center space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="p-3 bg-primary-100 text-primary-600 rounded-full hover:bg-primary-200 transition-colors duration-300"
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
