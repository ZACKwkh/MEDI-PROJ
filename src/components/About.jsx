import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { Leaf, Users, Heart, Sparkles } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { FloatingWomanSmall } from './FloatingWoman'
import { useLanguage } from '../contexts/LanguageContext'

const About = () => {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.1 })

  const features = [
    {
      icon: Leaf,
      title: t('about.mindfulPractice'),
      description: t('about.mindfulPracticeDesc')
    },
    {
      icon: Users,
      title: t('about.communitySupport'),
      description: t('about.communitySupportDesc')
    },
    {
      icon: Heart,
      title: t('about.holisticWellness'),
      description: t('about.holisticWellnessDesc')
    },
    {
      icon: Sparkles,
      title: t('about.personalGrowth'),
      description: t('about.personalGrowthDesc')
    }
  ]

  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      {/* Subtle floating woman in background */}
      <FloatingWomanSmall className="absolute top-10 right-10 opacity-20" />
      
      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-800 mb-6">
            {t('about.title')}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('about.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center p-6 rounded-lg bg-gradient-to-br from-primary-50 to-secondary-50 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4 group-hover:bg-primary-200 transition-colors duration-300">
                <feature.icon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-primary-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-100 to-secondary-100 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-800 mb-4">
              {t('about.visionTitle')}
            </h3>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
              {t('about.visionDesc')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
