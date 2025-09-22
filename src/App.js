import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LanguageProvider } from './contexts/LanguageContext'

// Components
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Activities from './components/Activities'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'
import AdminDashboard from './components/admin/AdminDashboard'
import { FullScreenLoader } from './components/BlobLoader'

// Landing Page Component
const LandingPage = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      message: "I'm interested in joining your meditation sessions. Could you provide more information about beginner-friendly programs?",
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      read: false
    },
    {
      id: 2,
      name: "Sarah Smith",
      email: "sarah@example.com",
      message: "Thank you for the wonderful retreat last weekend. It was exactly what I needed for my spiritual journey. When is the next one?",
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      read: true
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike.j@example.com",
      message: "I've been practicing meditation for a few years and would love to contribute to your community. Do you have volunteer opportunities?",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      read: false
    }
  ])

  // Simulate loading time
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500) // 2.5 seconds loading time

    return () => clearTimeout(timer)
  }, [])

  const handleJoinUsClick = () => {
    setIsContactModalOpen(true)
  }

  const handleContactSubmit = (formData) => {
    const newMessage = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      message: formData.message,
      timestamp: new Date().toISOString(),
      read: false
    }
    setMessages(prev => [newMessage, ...prev])
  }

  return (
    <FullScreenLoader isLoading={isLoading}>
      <div className="min-h-screen">
        <Navigation onJoinUsClick={handleJoinUsClick} />
        
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Hero onJoinUsClick={handleJoinUsClick} />
          <About />
          <Activities onJoinUsClick={handleJoinUsClick} />
          <Testimonials />
          <Contact onJoinUsClick={handleJoinUsClick} />
        </motion.main>

        <Footer />

        <AnimatePresence>
          {isContactModalOpen && (
            <ContactModal
              isOpen={isContactModalOpen}
              onClose={() => setIsContactModalOpen(false)}
              onSubmit={handleContactSubmit}
            />
          )}
        </AnimatePresence>
      </div>
    </FullScreenLoader>
  )
}

// Admin Page Component
const AdminPage = () => {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      message: "I'm interested in joining your meditation sessions. Could you provide more information about beginner-friendly programs? I've never meditated before but I'm very curious about the benefits and would like to start with a supportive community.",
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      read: false
    },
    {
      id: 2,
      name: "Sarah Smith",
      email: "sarah@example.com",
      message: "Thank you for the wonderful retreat last weekend. It was exactly what I needed for my spiritual journey. The guided meditations were profound and I felt such a sense of peace. When is the next retreat scheduled?",
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      read: true
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike.j@example.com",
      message: "I've been practicing meditation for a few years and would love to contribute to your community. Do you have volunteer opportunities? I'm particularly interested in helping with events or sharing my experience with newcomers.",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      read: false
    },
    {
      id: 4,
      name: "Emily Chen",
      email: "emily.chen@email.com",
      message: "Hello! I attended your walking meditation session yesterday and it was amazing. I'd like to bring my friend next time. Are guests welcome to join?",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      read: false
    },
    {
      id: 5,
      name: "Robert Wilson",
      email: "r.wilson@example.com",
      message: "I'm dealing with a lot of stress at work and heard that meditation can help. Could someone recommend which of your programs would be best for stress relief?",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      read: true
    }
  ])

  const handleUpdateMessage = (id, updates) => {
    setMessages(prev => 
      prev.map(message => 
        message.id === id ? { ...message, ...updates } : message
      )
    )
  }

  const handleDeleteMessage = (id) => {
    setMessages(prev => prev.filter(message => message.id !== id))
  }

  const handleBack = () => {
    navigate('/')
  }

  return (
    <AdminDashboard
      messages={messages}
      onUpdateMessage={handleUpdateMessage}
      onDeleteMessage={handleDeleteMessage}
      onBack={handleBack}
    />
  )
}

// Main App Component
function App() {
  return (
    <LanguageProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="App">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  )
}

export default App

