import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

const BlobLoader = ({ size = 80, color = "primary" }) => {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        className={`blob-loader blob-${color}`}
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="blob-inner" />
      </motion.div>
    </div>
  )
}

// Full-screen loading component
export const FullScreenLoader = ({ isLoading, children }) => {
  const { t } = useLanguage()
  
  if (!isLoading) return children

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="text-center">
        <BlobLoader size={100} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8"
        >
          <h2 className="text-2xl font-semibold text-primary-800 mb-2">
            {t('hero.title')}
          </h2>
          <p className="text-gray-600">{t('common.loading')}</p>
        </motion.div>
      </div>
    </div>
  )
}

// Inline loader for buttons/forms
export const InlineLoader = ({ size = 20, className = "" }) => {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <BlobLoader size={size} />
    </div>
  )
}

export default BlobLoader
