import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { Clock, MapPin, Calendar, Users } from 'lucide-react'
import { Button } from './ui/button'
import { useInView } from '../hooks/useInView'
import { useLanguage } from '../contexts/LanguageContext'

const Activities = ({ onJoinUsClick }) => {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.1 })

  const activities = [
    {
      title: t('activities.morningMeditation'),
      description: t('activities.morningMeditationDesc'),
      time: "7:00 AM - 8:00 AM",
      location: "Main Hall",
      frequency: "Daily",
      participants: "15-20",
      image: "🧘‍♀️"
    },
    {
      title: t('activities.walkingMeditation'),
      description: t('activities.walkingMeditationDesc'),
      time: "6:00 PM - 7:00 PM",
      location: "Garden Path",
      frequency: "Mon, Wed, Fri",
      participants: "10-15",
      image: "🚶‍♂️"
    },
    {
      title: t('activities.groupDiscussions'),
      description: t('activities.groupDiscussionsDesc'),
      time: "2:00 PM - 3:30 PM",
      location: "Discussion Room",
      frequency: "Saturdays",
      participants: "20-25",
      image: "💬"
    },
    {
      title: t('activities.retreatWeekends'),
      description: t('activities.retreatWeekendsDesc'),
      time: "9:00 AM - 5:00 PM",
      location: "Retreat Center",
      frequency: "Monthly",
      participants: "30-40",
      image: "🏔️"
    },
    {
      title: t('activities.mindfulWorkshops'),
      description: t('activities.mindfulWorkshopsDesc'),
      time: "10:00 AM - 12:00 PM",
      location: "Workshop Studio",
      frequency: "Bi-weekly",
      participants: "12-18",
      image: "🎯"
    },
    {
      title: t('activities.communityService'),
      description: t('activities.communityServiceDesc'),
      time: "9:00 AM - 1:00 PM",
      location: "Various Locations",
      frequency: "Monthly",
      participants: "25-35",
      image: "🤝"
    }
  ]

  return (
    <section id="activities" className="section-padding bg-gradient-to-br from-secondary-50 to-primary-50">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-800 mb-6">
            {t('activities.title')}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('activities.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="p-6">
                <div className="text-4xl mb-4 text-center">{activity.image}</div>
                <h3 className="text-xl font-bold text-primary-800 mb-3 group-hover:text-primary-600 transition-colors">
                  {activity.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {activity.description}
                </p>
                
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2 text-primary-500" />
                    <span>{activity.time}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-primary-500" />
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-primary-500" />
                    <span>{activity.frequency}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2 text-primary-500" />
                    <span>{activity.participants} {t('activities.participants')}</span>
                  </div>
                </div>
              </div>
              
              <div className="px-6 pb-6">
                <Button 
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white"
                  onClick={onJoinUsClick}
                >
                  {t('activities.joinActivity')}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-primary-800 mb-4">
              {t('activities.newToMeditation')}
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              {t('activities.newToMeditationDesc')}
            </p>
            <Button 
              size="lg"
              className="bg-secondary-600 hover:bg-secondary-700 text-white"
              onClick={onJoinUsClick}
            >
              {t('activities.getStartedToday')}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Activities
