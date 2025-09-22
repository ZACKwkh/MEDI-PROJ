import React from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  Calendar,
  MessageSquare,
  Star,
  FileText,
  Settings,
  BarChart3,
  UserCheck,
  Bell,
  CreditCard,
  Image,
  Mail
} from 'lucide-react'

const AdminSidebar = ({ activeSection, onSectionChange, isMobileMenuOpen = true }) => {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      description: 'Overview & Analytics'
    },
    {
      id: 'activities',
      label: 'Activities',
      icon: Calendar,
      description: 'Manage Programs & Sessions'
    },
    {
      id: 'users',
      label: 'Users',
      icon: Users,
      description: 'Member Management'
    },
    {
      id: 'registrations',
      label: 'Registrations',
      icon: UserCheck,
      description: 'Activity Bookings'
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: MessageSquare,
      description: 'Contact Inquiries'
    },
    {
      id: 'testimonials',
      label: 'Testimonials',
      icon: Star,
      description: 'Reviews & Feedback'
    },
    {
      id: 'newsletter',
      label: 'Newsletter',
      icon: Mail,
      description: 'Email Subscribers'
    },
    {
      id: 'payments',
      label: 'Payments',
      icon: CreditCard,
      description: 'Financial Transactions'
    },
    {
      id: 'content',
      label: 'Content',
      icon: FileText,
      description: 'Blog Posts & Pages'
    },
    {
      id: 'media',
      label: 'Media',
      icon: Image,
      description: 'Images & Documents'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      description: 'Reports & Insights'
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      description: 'System Alerts'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      description: 'System Configuration'
    }
  ]

  return (
    <div className={`w-64 bg-white border-r border-gray-200 h-screen overflow-y-auto fixed left-0 top-0 z-30 shadow-lg transition-transform duration-300 ${
      isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
    } lg:translate-x-0`}>
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-primary-800">Admin Panel</h2>
        <p className="text-sm text-gray-600">Meditation Association</p>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                isActive
                  ? 'bg-primary-100 text-primary-800 border border-primary-200'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-primary-700'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-primary-600' : 'text-gray-500'}`} />
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-medium ${isActive ? 'text-primary-800' : 'text-gray-900'}`}>
                  {item.label}
                </div>
                <div className="text-xs text-gray-500 truncate">
                  {item.description}
                </div>
              </div>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="w-2 h-2 bg-primary-600 rounded-full"
                />
              )}
            </motion.button>
          )
        })}
      </nav>
    </div>
  )
}

export default AdminSidebar
