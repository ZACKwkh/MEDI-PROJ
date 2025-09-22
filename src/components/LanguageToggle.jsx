import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

const LanguageToggle = ({ className = "" }) => {
  const { language, toggleLanguage } = useLanguage()

  return (
    <div className={`relative ${className}`}>
      <motion.button
        onClick={toggleLanguage}
        className="relative flex items-center bg-white border border-gray-300 rounded-full p-1 shadow-sm hover:shadow-md transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Background slider */}
        <motion.div
          className="absolute top-1 bottom-1 w-12 bg-primary-600 rounded-full shadow-sm"
          animate={{
            x: language === 'en' ? 0 : 48
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30
          }}
        />
        
        {/* Language options */}
        <div className="relative flex items-center">
          <motion.div
            className={`px-3 py-1 text-xs font-bold rounded-full transition-colors duration-300 ${
              language === 'en' ? 'text-white' : 'text-gray-600'
            }`}
            animate={{
              color: language === 'en' ? '#ffffff' : '#4b5563'
            }}
          >
            ENG
          </motion.div>
          
          <motion.div
            className={`px-3 py-1 text-xs font-bold rounded-full transition-colors duration-300 ${
              language === 'fr' ? 'text-white' : 'text-gray-600'
            }`}
            animate={{
              color: language === 'fr' ? '#ffffff' : '#4b5563'
            }}
          >
            FR
          </motion.div>
        </div>
      </motion.button>
    </div>
  )
}

// Flag-based language switch (alternative design)
export const FlagLanguageToggle = ({ className = "" }) => {
  const { language, toggleLanguage } = useLanguage()

  return (
    <div className={`relative ${className}`}>
      <motion.button
        onClick={toggleLanguage}
        className="relative flex items-center bg-gray-100 rounded-full p-1 shadow-sm hover:shadow-md transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Background slider */}
        <motion.div
          className="absolute top-1 bottom-1 w-10 bg-white rounded-full shadow-sm border border-gray-200"
          animate={{
            x: language === 'en' ? 0 : 40
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25
          }}
        />
        
        {/* Flag options */}
        <div className="relative flex items-center">
          <motion.div
            className="w-10 h-6 flex items-center justify-center text-lg"
            animate={{
              scale: language === 'en' ? 1.1 : 0.9
            }}
          >
            🇺🇸
          </motion.div>
          
          <motion.div
            className="w-10 h-6 flex items-center justify-center text-lg"
            animate={{
              scale: language === 'fr' ? 1.1 : 0.9
            }}
          >
            🇫🇷
          </motion.div>
        </div>
      </motion.button>
    </div>
  )
}

// Minimal text switch (for mobile)
export const MinimalLanguageToggle = ({ className = "" }) => {
  const { language, toggleLanguage } = useLanguage()

  return (
    <motion.button
      onClick={toggleLanguage}
      className={`flex items-center justify-center w-16 h-8 bg-primary-100 rounded-full relative overflow-hidden ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Sliding background */}
      <motion.div
        className="absolute top-0 bottom-0 w-8 bg-primary-600 rounded-full"
        animate={{
          x: language === 'en' ? 0 : 32
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30
        }}
      />
      
      {/* Text labels */}
      <div className="relative flex items-center w-full">
        <motion.span
          className={`flex-1 text-xs font-bold text-center transition-colors duration-300 ${
            language === 'en' ? 'text-white' : 'text-primary-700'
          }`}
        >
          EN
        </motion.span>
        <motion.span
          className={`flex-1 text-xs font-bold text-center transition-colors duration-300 ${
            language === 'fr' ? 'text-white' : 'text-primary-700'
          }`}
        >
          FR
        </motion.span>
      </div>
    </motion.button>
  )
}

export default LanguageToggle
