import React, { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en') // Default to English

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'fr' : 'en')
  }

  const t = (key) => {
    return translations[language][key] || key
  }

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

// Translations object
const translations = {
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.activities': 'Activities',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    'nav.joinUs': 'Join Us',
    'nav.learnMore': 'Learn More',
    'nav.adminPortal': 'Admin Portal',
    
    // Hero Section
    'hero.title': 'Meditation Association',
    'hero.subtitle': 'Find inner peace, cultivate mindfulness, and connect with a community dedicated to spiritual growth and well-being.',
    'hero.joinCommunity': 'Join Our Community',
    'hero.learnMore': 'Learn More',
    
    // About Section
    'about.title': 'About Our Association',
    'about.subtitle': 'We are a community of practitioners dedicated to sharing the transformative power of meditation. Our mission is to make mindfulness accessible to everyone, fostering peace, compassion, and wisdom in daily life.',
    'about.mindfulPractice': 'Mindful Practice',
    'about.mindfulPracticeDesc': 'Learn authentic meditation techniques rooted in ancient wisdom and modern science.',
    'about.communitySupport': 'Community Support',
    'about.communitySupportDesc': 'Connect with like-minded individuals on their journey to inner peace and growth.',
    'about.holisticWellness': 'Holistic Wellness',
    'about.holisticWellnessDesc': 'Embrace a complete approach to mental, physical, and spiritual well-being.',
    'about.personalGrowth': 'Personal Growth',
    'about.personalGrowthDesc': 'Discover your true potential through guided meditation and self-reflection.',
    'about.visionTitle': 'Our Vision',
    'about.visionDesc': 'To create a world where inner peace is not a luxury, but a fundamental right accessible to all. Through meditation, we cultivate compassion, wisdom, and the deep understanding that we are all interconnected.',
    
    // Activities Section
    'activities.title': 'Our Activities',
    'activities.subtitle': 'Join us in various meditation practices and community activities designed to deepen your practice and connect with others on the path.',
    'activities.morningMeditation': 'Morning Meditation',
    'activities.morningMeditationDesc': 'Start your day with guided meditation sessions focusing on breath awareness and mindful presence.',
    'activities.walkingMeditation': 'Walking Meditation',
    'activities.walkingMeditationDesc': 'Practice mindfulness in motion through our beautiful garden paths and nature trails.',
    'activities.groupDiscussions': 'Group Discussions',
    'activities.groupDiscussionsDesc': 'Share insights and experiences with fellow practitioners in our weekly dharma talks.',
    'activities.retreatWeekends': 'Retreat Weekends',
    'activities.retreatWeekendsDesc': 'Intensive meditation retreats for deeper practice and spiritual growth.',
    'activities.mindfulWorkshops': 'Mindful Workshops',
    'activities.mindfulWorkshopsDesc': 'Learn practical techniques for incorporating mindfulness into daily life and work.',
    'activities.communityService': 'Community Service',
    'activities.communityServiceDesc': 'Practice compassion in action through volunteer work and community outreach programs.',
    'activities.joinActivity': 'Join Activity',
    'activities.newToMeditation': 'New to Meditation?',
    'activities.newToMeditationDesc': 'Don\'t worry! All our activities welcome beginners. We provide guidance and support to help you start your meditation journey with confidence.',
    'activities.getStartedToday': 'Get Started Today',
    'activities.participants': 'participants',
    'activities.time': 'Time',
    'activities.location': 'Location',
    'activities.frequency': 'Frequency',
    
    // Testimonials Section
    'testimonials.title': 'What Our Members Say',
    'testimonials.subtitle': 'Hear from our community members about how meditation has transformed their lives and brought them peace, clarity, and connection.',
    'testimonials.joinCommunity': 'Join Our Growing Community',
    'testimonials.joinCommunityDesc': 'Over 500+ members have found peace, purpose, and connection through our programs. Your journey to inner harmony starts here.',
    'testimonials.activeMembers': 'Active Members',
    'testimonials.weeklySessions': 'Weekly Sessions',
    'testimonials.yearsOfService': 'Years of Service',
    
    // Contact Section
    'contact.title': 'Get In Touch',
    'contact.subtitle': 'Ready to begin your meditation journey? We\'re here to welcome you into our peaceful community and answer any questions you may have.',
    'contact.info': 'Contact Information',
    'contact.visitUs': 'Visit Us',
    'contact.callUs': 'Call Us',
    'contact.emailUs': 'Email Us',
    'contact.hours': 'Hours',
    'contact.findCenter': 'Find Our Center',
    'contact.centerLocation': 'Located in the heart of Peaceful Valley',
    'contact.startJourney': 'Start Your Journey Today',
    'contact.startJourneyDesc': 'Whether you\'re a complete beginner or an experienced practitioner, our welcoming community is here to support you on your path to inner peace and mindfulness.',
    'contact.joinCommunity': 'Join Our Community',
    'contact.scheduleVisit': 'Schedule a Visit',
    'contact.faq': 'Frequently Asked Questions',
    'contact.faqExperience': 'Do I need experience to join?',
    'contact.faqExperienceAnswer': 'Not at all! We welcome beginners and provide guidance for all levels.',
    'contact.faqBring': 'What should I bring?',
    'contact.faqBringAnswer': 'Just yourself and an open mind. We provide mats and cushions.',
    'contact.faqFees': 'Are there membership fees?',
    'contact.faqFeesAnswer': 'We operate on a donation basis to keep meditation accessible to all.',
    'contact.followJourney': 'Follow Our Journey',
    
    // Footer
    'footer.description': 'Cultivating inner peace and mindfulness through community, practice, and spiritual growth.',
    'footer.quickLinks': 'Quick Links',
    'footer.contactInfo': 'Contact Info',
    'footer.stayConnected': 'Stay Connected',
    'footer.newsletterDesc': 'Subscribe to our newsletter for meditation tips and event updates.',
    'footer.subscribe': 'Subscribe',
    'footer.emailPlaceholder': 'Your email address',
    'footer.madeWith': 'Made with',
    'footer.forInnerPeace': 'for inner peace',
    'footer.allRightsReserved': 'All rights reserved.',
    
    // Contact Modal
    'modal.joinCommunity': 'Join Our Community',
    'modal.subtitle': 'Connect with us and start your mindfulness journey today.',
    'modal.name': 'Name',
    'modal.namePlaceholder': 'Your full name',
    'modal.email': 'Email',
    'modal.emailPlaceholder': 'your.email@example.com',
    'modal.message': 'Message',
    'modal.messagePlaceholder': 'Tell us about your meditation journey or ask any questions...',
    'modal.cancel': 'Cancel',
    'modal.sendMessage': 'Send Message',
    'modal.sending': 'Sending...',
    'modal.thankYou': 'Thank You!',
    'modal.successMessage': 'Your message has been sent successfully. We\'ll get back to you soon.',
    
    // Admin Panel
    'admin.backToSite': 'Back to Site',
    'admin.dashboard': 'Dashboard',
    'admin.activities': 'Activities',
    'admin.users': 'Users',
    'admin.messages': 'Messages',
    'admin.testimonials': 'Testimonials',
    'admin.newsletter': 'Newsletter',
    'admin.settings': 'Settings',
    
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.view': 'View',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.all': 'All',
    'common.active': 'Active',
    'common.inactive': 'Inactive',
    'common.yes': 'Yes',
    'common.no': 'No',
    'common.close': 'Close',
  },
  
  fr: {
    // Navigation
    'nav.about': 'À Propos',
    'nav.activities': 'Activités',
    'nav.testimonials': 'Témoignages',
    'nav.contact': 'Contact',
    'nav.joinUs': 'Nous Rejoindre',
    'nav.learnMore': 'En Savoir Plus',
    'nav.adminPortal': 'Portail Admin',
    
    // Hero Section
    'hero.title': 'Association de Méditation',
    'hero.subtitle': 'Trouvez la paix intérieure, cultivez la pleine conscience et connectez-vous avec une communauté dédiée à la croissance spirituelle et au bien-être.',
    'hero.joinCommunity': 'Rejoignez Notre Communauté',
    'hero.learnMore': 'En Savoir Plus',
    
    // About Section
    'about.title': 'À Propos de Notre Association',
    'about.subtitle': 'Nous sommes une communauté de pratiquants dédiée au partage du pouvoir transformateur de la méditation. Notre mission est de rendre la pleine conscience accessible à tous, favorisant la paix, la compassion et la sagesse dans la vie quotidienne.',
    'about.mindfulPractice': 'Pratique Consciente',
    'about.mindfulPracticeDesc': 'Apprenez des techniques de méditation authentiques enracinées dans la sagesse ancienne et la science moderne.',
    'about.communitySupport': 'Soutien Communautaire',
    'about.communitySupportDesc': 'Connectez-vous avec des personnes partageant les mêmes idées sur leur chemin vers la paix intérieure et la croissance.',
    'about.holisticWellness': 'Bien-être Holistique',
    'about.holisticWellnessDesc': 'Embrassez une approche complète du bien-être mental, physique et spirituel.',
    'about.personalGrowth': 'Croissance Personnelle',
    'about.personalGrowthDesc': 'Découvrez votre véritable potentiel grâce à la méditation guidée et à l\'auto-réflexion.',
    'about.visionTitle': 'Notre Vision',
    'about.visionDesc': 'Créer un monde où la paix intérieure n\'est pas un luxe, mais un droit fondamental accessible à tous. Par la méditation, nous cultivons la compassion, la sagesse et la compréhension profonde que nous sommes tous interconnectés.',
    
    // Activities Section
    'activities.title': 'Nos Activités',
    'activities.subtitle': 'Rejoignez-nous dans diverses pratiques de méditation et activités communautaires conçues pour approfondir votre pratique et vous connecter avec d\'autres sur le chemin.',
    'activities.morningMeditation': 'Méditation Matinale',
    'activities.morningMeditationDesc': 'Commencez votre journée avec des sessions de méditation guidée axées sur la conscience du souffle et la présence attentive.',
    'activities.walkingMeditation': 'Méditation en Marchant',
    'activities.walkingMeditationDesc': 'Pratiquez la pleine conscience en mouvement à travers nos beaux sentiers de jardin et pistes naturelles.',
    'activities.groupDiscussions': 'Discussions de Groupe',
    'activities.groupDiscussionsDesc': 'Partagez des idées et des expériences avec d\'autres pratiquants lors de nos discussions dharma hebdomadaires.',
    'activities.retreatWeekends': 'Week-ends de Retraite',
    'activities.retreatWeekendsDesc': 'Retraites de méditation intensives pour une pratique plus profonde et une croissance spirituelle.',
    'activities.mindfulWorkshops': 'Ateliers de Pleine Conscience',
    'activities.mindfulWorkshopsDesc': 'Apprenez des techniques pratiques pour intégrer la pleine conscience dans la vie quotidienne et le travail.',
    'activities.communityService': 'Service Communautaire',
    'activities.communityServiceDesc': 'Pratiquez la compassion en action à travers le travail bénévole et les programmes de sensibilisation communautaire.',
    'activities.joinActivity': 'Rejoindre l\'Activité',
    'activities.newToMeditation': 'Nouveau à la Méditation?',
    'activities.newToMeditationDesc': 'Ne vous inquiétez pas! Toutes nos activités accueillent les débutants. Nous fournissons des conseils et du soutien pour vous aider à commencer votre voyage de méditation avec confiance.',
    'activities.getStartedToday': 'Commencez Aujourd\'hui',
    'activities.participants': 'participants',
    'activities.time': 'Horaire',
    'activities.location': 'Lieu',
    'activities.frequency': 'Fréquence',
    
    // Testimonials Section
    'testimonials.title': 'Ce Que Disent Nos Membres',
    'testimonials.subtitle': 'Écoutez les membres de notre communauté parler de la façon dont la méditation a transformé leur vie et leur a apporté paix, clarté et connexion.',
    'testimonials.joinCommunity': 'Rejoignez Notre Communauté Grandissante',
    'testimonials.joinCommunityDesc': 'Plus de 500+ membres ont trouvé la paix, le but et la connexion grâce à nos programmes. Votre voyage vers l\'harmonie intérieure commence ici.',
    'testimonials.activeMembers': 'Membres Actifs',
    'testimonials.weeklySessions': 'Sessions Hebdomadaires',
    'testimonials.yearsOfService': 'Années de Service',
    
    // Contact Section
    'contact.title': 'Contactez-Nous',
    'contact.subtitle': 'Prêt à commencer votre voyage de méditation? Nous sommes là pour vous accueillir dans notre communauté paisible et répondre à toutes vos questions.',
    'contact.info': 'Informations de Contact',
    'contact.visitUs': 'Visitez-Nous',
    'contact.callUs': 'Appelez-Nous',
    'contact.emailUs': 'Écrivez-Nous',
    'contact.hours': 'Horaires',
    'contact.findCenter': 'Trouvez Notre Centre',
    'contact.centerLocation': 'Situé au cœur de Peaceful Valley',
    'contact.startJourney': 'Commencez Votre Voyage Aujourd\'hui',
    'contact.startJourneyDesc': 'Que vous soyez un débutant complet ou un pratiquant expérimenté, notre communauté accueillante est là pour vous soutenir sur votre chemin vers la paix intérieure et la pleine conscience.',
    'contact.joinCommunity': 'Rejoignez Notre Communauté',
    'contact.scheduleVisit': 'Planifier une Visite',
    'contact.faq': 'Questions Fréquemment Posées',
    'contact.faqExperience': 'Ai-je besoin d\'expérience pour rejoindre?',
    'contact.faqExperienceAnswer': 'Pas du tout! Nous accueillons les débutants et fournissons des conseils pour tous les niveaux.',
    'contact.faqBring': 'Que dois-je apporter?',
    'contact.faqBringAnswer': 'Juste vous-même et un esprit ouvert. Nous fournissons les tapis et les coussins.',
    'contact.faqFees': 'Y a-t-il des frais d\'adhésion?',
    'contact.faqFeesAnswer': 'Nous fonctionnons sur une base de donation pour garder la méditation accessible à tous.',
    'contact.followJourney': 'Suivez Notre Voyage',
    
    // Footer
    'footer.description': 'Cultiver la paix intérieure et la pleine conscience à travers la communauté, la pratique et la croissance spirituelle.',
    'footer.quickLinks': 'Liens Rapides',
    'footer.contactInfo': 'Infos Contact',
    'footer.stayConnected': 'Restez Connecté',
    'footer.newsletterDesc': 'Abonnez-vous à notre newsletter pour des conseils de méditation et des mises à jour d\'événements.',
    'footer.subscribe': 'S\'abonner',
    'footer.emailPlaceholder': 'Votre adresse email',
    'footer.madeWith': 'Fait avec',
    'footer.forInnerPeace': 'pour la paix intérieure',
    'footer.allRightsReserved': 'Tous droits réservés.',
    
    // Contact Modal
    'modal.joinCommunity': 'Rejoignez Notre Communauté',
    'modal.subtitle': 'Connectez-vous avec nous et commencez votre voyage de pleine conscience aujourd\'hui.',
    'modal.name': 'Nom',
    'modal.namePlaceholder': 'Votre nom complet',
    'modal.email': 'Email',
    'modal.emailPlaceholder': 'votre.email@exemple.com',
    'modal.message': 'Message',
    'modal.messagePlaceholder': 'Parlez-nous de votre voyage de méditation ou posez vos questions...',
    'modal.cancel': 'Annuler',
    'modal.sendMessage': 'Envoyer le Message',
    'modal.sending': 'Envoi...',
    'modal.thankYou': 'Merci!',
    'modal.successMessage': 'Votre message a été envoyé avec succès. Nous vous recontacterons bientôt.',
    
    // Admin Panel
    'admin.backToSite': 'Retour au Site',
    'admin.dashboard': 'Tableau de Bord',
    'admin.activities': 'Activités',
    'admin.users': 'Utilisateurs',
    'admin.messages': 'Messages',
    'admin.testimonials': 'Témoignages',
    'admin.newsletter': 'Newsletter',
    'admin.settings': 'Paramètres',
    
    // Common
    'common.loading': 'Chargement...',
    'common.save': 'Sauvegarder',
    'common.cancel': 'Annuler',
    'common.delete': 'Supprimer',
    'common.edit': 'Modifier',
    'common.view': 'Voir',
    'common.search': 'Rechercher',
    'common.filter': 'Filtrer',
    'common.all': 'Tout',
    'common.active': 'Actif',
    'common.inactive': 'Inactif',
    'common.yes': 'Oui',
    'common.no': 'Non',
    'common.close': 'Fermer',
  }
}
