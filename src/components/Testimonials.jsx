import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { useLanguage } from '../contexts/LanguageContext'

const Testimonials = () => {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.1 })

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Manager",
      image: "👩‍💼",
      rating: 5,
      text: "This meditation association has transformed my life. The community is incredibly supportive, and the guided sessions have helped me find peace amidst the chaos of daily life. I've learned to manage stress better and approach challenges with a calmer mind."
    },
    {
      name: "Michael Chen",
      role: "Software Developer",
      image: "👨‍💻",
      rating: 5,
      text: "As someone who spends long hours coding, I was struggling with anxiety and burnout. The walking meditation sessions and mindfulness workshops have been game-changers. I'm more focused, creative, and genuinely happier."
    },
    {
      name: "Emily Rodriguez",
      role: "Teacher",
      image: "👩‍🏫",
      rating: 5,
      text: "The retreat weekends are absolutely magical. Being surrounded by nature and like-minded people while deepening my practice has been profoundly healing. I always return home feeling refreshed and centered."
    },
    {
      name: "David Thompson",
      role: "Retired Engineer",
      image: "👨‍🦳",
      rating: 5,
      text: "I started meditation later in life, and this community welcomed me with open arms. The teachers are patient and knowledgeable, and the group discussions have enriched my understanding of mindfulness practices."
    },
    {
      name: "Lisa Park",
      role: "Yoga Instructor",
      image: "🧘‍♀️",
      rating: 5,
      text: "The holistic approach here complements my yoga practice beautifully. The combination of meditation, community service, and personal growth activities has deepened my spiritual journey in ways I never expected."
    },
    {
      name: "James Wilson",
      role: "Healthcare Worker",
      image: "👨‍⚕️",
      rating: 5,
      text: "Working in healthcare can be emotionally draining. The morning meditation sessions give me the strength and compassion I need to serve others. This practice has made me a better caregiver and person."
    }
  ]

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-800 mb-6">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('testimonials.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary-200" />
              
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-4">{testimonial.image}</div>
                <div>
                  <h4 className="font-semibold text-primary-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              {t('testimonials.joinCommunity')}
            </h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              {t('testimonials.joinCommunityDesc')}
            </p>
            <div className="flex justify-center items-center space-x-8 text-center">
              <div>
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm opacity-80">{t('testimonials.activeMembers')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-sm opacity-80">{t('testimonials.weeklySessions')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold">5+</div>
                <div className="text-sm opacity-80">{t('testimonials.yearsOfService')}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
