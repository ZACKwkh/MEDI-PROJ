import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog'
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Clock,
  MapPin,
  Users,
  DollarSign,
  Save,
  Image
} from 'lucide-react'

const ActivitiesManagement = () => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      title: "Morning Meditation",
      description: "Start your day with guided meditation sessions focusing on breath awareness and mindful presence.",
      category: "Meditation",
      instructor: "Sarah Johnson",
      location: "Main Hall",
      duration: 60,
      maxParticipants: 20,
      price: 25.00,
      schedule: "Daily 7:00 AM - 8:00 AM",
      status: "Active",
      image: "/images/morning-meditation.jpg",
      createdAt: "2024-01-15",
      registrations: 15
    },
    {
      id: 2,
      title: "Walking Meditation",
      description: "Practice mindfulness in motion through our beautiful garden paths and nature trails.",
      category: "Walking",
      instructor: "Mike Chen",
      location: "Garden Path",
      duration: 45,
      maxParticipants: 15,
      price: 20.00,
      schedule: "Mon, Wed, Fri 6:00 PM - 6:45 PM",
      status: "Active",
      image: "/images/walking-meditation.jpg",
      createdAt: "2024-01-10",
      registrations: 12
    },
    {
      id: 3,
      title: "Mindfulness Workshop",
      description: "Learn practical techniques for incorporating mindfulness into daily life and work.",
      category: "Workshop",
      instructor: "Emily Rodriguez",
      location: "Workshop Studio",
      duration: 120,
      maxParticipants: 18,
      price: 45.00,
      schedule: "Bi-weekly Saturdays 10:00 AM - 12:00 PM",
      status: "Draft",
      image: "/images/mindfulness-workshop.jpg",
      createdAt: "2024-01-20",
      registrations: 8
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState('create') // create, edit, view
  const [selectedActivity, setSelectedActivity] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    instructor: '',
    location: '',
    duration: '',
    maxParticipants: '',
    price: '',
    schedule: '',
    status: 'Active',
    image: '',
    requirements: ''
  })

  const categories = ['Meditation', 'Walking', 'Workshop', 'Retreat', 'Group Discussion']
  const instructors = ['Sarah Johnson', 'Mike Chen', 'Emily Rodriguez', 'David Thompson', 'Lisa Park']

  // Filter activities
  const filteredActivities = activities.filter(activity => {
    const matchesSearch = 
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.category.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || activity.status.toLowerCase() === filterStatus.toLowerCase()
    const matchesCategory = filterCategory === 'all' || activity.category.toLowerCase() === filterCategory.toLowerCase()
    
    return matchesSearch && matchesStatus && matchesCategory
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const openModal = (mode, activity = null) => {
    setModalMode(mode)
    setSelectedActivity(activity)
    
    if (mode === 'create') {
      setFormData({
        title: '',
        description: '',
        category: '',
        instructor: '',
        location: '',
        duration: '',
        maxParticipants: '',
        price: '',
        schedule: '',
        status: 'Active',
        image: '',
        requirements: ''
      })
    } else if (activity) {
      setFormData({
        title: activity.title,
        description: activity.description,
        category: activity.category,
        instructor: activity.instructor,
        location: activity.location,
        duration: activity.duration.toString(),
        maxParticipants: activity.maxParticipants.toString(),
        price: activity.price.toString(),
        schedule: activity.schedule,
        status: activity.status,
        image: activity.image || '',
        requirements: activity.requirements || ''
      })
    }
    
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedActivity(null)
    setModalMode('create')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (modalMode === 'create') {
      const newActivity = {
        id: Date.now(),
        ...formData,
        duration: parseInt(formData.duration),
        maxParticipants: parseInt(formData.maxParticipants),
        price: parseFloat(formData.price),
        createdAt: new Date().toISOString().split('T')[0],
        registrations: 0
      }
      setActivities(prev => [newActivity, ...prev])
    } else if (modalMode === 'edit') {
      setActivities(prev => prev.map(activity => 
        activity.id === selectedActivity.id 
          ? {
              ...activity,
              ...formData,
              duration: parseInt(formData.duration),
              maxParticipants: parseInt(formData.maxParticipants),
              price: parseFloat(formData.price)
            }
          : activity
      ))
    }
    
    closeModal()
  }

  const handleDelete = (activityId) => {
    if (window.confirm('Are you sure you want to delete this activity? This action cannot be undone.')) {
      setActivities(prev => prev.filter(activity => activity.id !== activityId))
    }
  }

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'draft': return 'bg-yellow-100 text-yellow-800'
      case 'inactive': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Activities Management</h2>
          <p className="text-gray-600">Manage meditation activities, workshops, and programs</p>
        </div>
        <Button
          onClick={() => openModal('create')}
          className="bg-primary-600 hover:bg-primary-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Activity
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search activities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm flex-1"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm flex-1"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category.toLowerCase()}>{category}</option>
              ))}
            </select>
          </div>
          
          <div className="text-sm text-gray-600 flex items-center">
            <span className="font-medium">{filteredActivities.length}</span>
            <span className="ml-1">activities found</span>
          </div>
        </div>
      </div>

      {/* Activities List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Instructor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Schedule
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Participants
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredActivities.map((activity) => (
                <motion.tr
                  key={activity.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{activity.title}</div>
                      <div className="text-sm text-gray-500 flex items-center mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {activity.location}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {activity.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {activity.instructor}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{activity.schedule}</div>
                    <div className="text-xs text-gray-500 flex items-center mt-1">
                      <Clock className="h-3 w-3 mr-1" />
                      {activity.duration} min
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 flex items-center">
                      <Users className="h-4 w-4 mr-1 text-gray-400" />
                      {activity.registrations}/{activity.maxParticipants}
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                      <div 
                        className="bg-primary-600 h-1.5 rounded-full" 
                        style={{ width: `${(activity.registrations / activity.maxParticipants) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 flex items-center">
                      <DollarSign className="h-4 w-4 mr-1 text-gray-400" />
                      ${activity.price}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                      {activity.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openModal('view', activity)}
                        className="h-8 w-8 p-0"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openModal('edit', activity)}
                        className="h-8 w-8 p-0"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(activity.id)}
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Modal */}
      <Dialog open={isModalOpen} onOpenChange={closeModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              {modalMode === 'create' && 'Add New Activity'}
              {modalMode === 'edit' && 'Edit Activity'}
              {modalMode === 'view' && 'Activity Details'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Activity Title *
                  </label>
                  <Input
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter activity title"
                    required
                    disabled={modalMode === 'view'}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                    required
                    disabled={modalMode === 'view'}
                  >
                    <option value="">Select category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Instructor *
                  </label>
                  <select
                    name="instructor"
                    value={formData.instructor}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                    required
                    disabled={modalMode === 'view'}
                  >
                    <option value="">Select instructor</option>
                    {instructors.map(instructor => (
                      <option key={instructor} value={instructor}>{instructor}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                    disabled={modalMode === 'view'}
                  >
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Activity Details</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location *
                  </label>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Enter location"
                    required
                    disabled={modalMode === 'view'}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Duration (minutes) *
                    </label>
                    <Input
                      name="duration"
                      type="number"
                      value={formData.duration}
                      onChange={handleInputChange}
                      placeholder="60"
                      required
                      disabled={modalMode === 'view'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Max Participants *
                    </label>
                    <Input
                      name="maxParticipants"
                      type="number"
                      value={formData.maxParticipants}
                      onChange={handleInputChange}
                      placeholder="20"
                      required
                      disabled={modalMode === 'view'}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price ($) *
                  </label>
                  <Input
                    name="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="25.00"
                    required
                    disabled={modalMode === 'view'}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Schedule *
                  </label>
                  <Input
                    name="schedule"
                    value={formData.schedule}
                    onChange={handleInputChange}
                    placeholder="Daily 7:00 AM - 8:00 AM"
                    required
                    disabled={modalMode === 'view'}
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter detailed description of the activity..."
                className="min-h-[100px]"
                required
                disabled={modalMode === 'view'}
              />
            </div>

            {/* Requirements */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Requirements & Notes
              </label>
              <Textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleInputChange}
                placeholder="What should participants bring? Experience level? Special instructions..."
                className="min-h-[80px]"
                disabled={modalMode === 'view'}
              />
            </div>

            {/* Image */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Activity Image
              </label>
              <div className="flex items-center space-x-4">
                <Input
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="Enter image URL or upload"
                  disabled={modalMode === 'view'}
                />
                {modalMode !== 'view' && (
                  <Button type="button" variant="outline" size="sm">
                    <Image className="h-4 w-4 mr-2" />
                    Upload
                  </Button>
                )}
              </div>
            </div>

            {/* Actions */}
            {modalMode !== 'view' && (
              <div className="flex justify-end space-x-3 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeModal}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-primary-600 hover:bg-primary-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {modalMode === 'create' ? 'Create Activity' : 'Save Changes'}
                </Button>
              </div>
            )}
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default ActivitiesManagement
