# Meditation Association Website

A modern, responsive React landing page for a meditation association with admin functionality.

## ✨ Features

### Landing Page
- **Clean, Calm Design**: White, soft green, and light blue color palette
- **Hero Section**: Eye-catching hero with meditation-themed background
- **Comprehensive Sections**: About, Activities, Testimonials, and Contact
- **Fully Responsive**: Optimized for both mobile and desktop devices

### Contact System
- **Popup Modal**: Triggered by "Join Us" buttons throughout the site
- **Form Validation**: Name, email, and message fields with validation
- **Simulated Email**: Console logging and mock API simulation
- **Success Feedback**: Animated success message with auto-close

### Admin Dashboard
- **Separate Route**: Access via `/admin`
- **Message Management**: View, delete, and mark messages as read/unread
- **Search & Filter**: Find messages by content or filter by read status
- **Real-time Updates**: State management for message interactions
- **Responsive Design**: Mobile-friendly admin interface

### Technical Features
- **React + TailwindCSS**: Modern development stack
- **Shadcn/ui Components**: Professional UI components (Modal, Button, Table)
- **Framer Motion**: Smooth animations and transitions
- **React Router**: Client-side routing for SPA functionality
- **Clean Architecture**: Modular, production-ready code structure

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open in Browser**
   Navigate to `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 📱 Usage

### Landing Page
- Navigate through sections using the navigation menu
- Click "Join Us" buttons to open the contact modal
- Fill out the contact form to send a message
- Smooth scroll navigation between sections

### Admin Panel
- Visit `/admin` to access the admin dashboard
- View all submitted messages in the table
- Click on messages to view full details
- Mark messages as read/unread
- Delete messages with confirmation
- Search messages by name, email, or content
- Filter messages by read status

## 🎨 Design System

### Colors
- **Primary Green**: `#369d65` (meditation, nature)
- **Secondary Blue**: `#0ea5e9` (calm, peace)
- **Neutral Grays**: Various shades for text and backgrounds

### Typography
- **Font Family**: Inter (clean, modern)
- **Responsive Sizing**: Mobile-first approach

### Components
- **Buttons**: Multiple variants (primary, outline, ghost)
- **Cards**: Elevated with subtle shadows
- **Modals**: Centered with backdrop blur
- **Forms**: Clean inputs with focus states

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── button.jsx
│   │   ├── dialog.jsx
│   │   ├── input.jsx
│   │   └── textarea.jsx
│   ├── admin/           # Admin-specific components
│   │   └── AdminDashboard.jsx
│   ├── Hero.jsx         # Landing page sections
│   ├── About.jsx
│   ├── Activities.jsx
│   ├── Testimonials.jsx
│   ├── Contact.jsx
│   ├── Navigation.jsx   # Site navigation
│   ├── Footer.jsx       # Site footer
│   └── ContactModal.jsx # Contact form modal
├── lib/
│   └── utils.js         # Utility functions
├── App.js               # Main application component
├── index.js             # Application entry point
└── index.css            # Global styles
```

## 🔧 Customization

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add to the main App component
3. Update navigation menu if needed

### Modifying Colors
Update the color palette in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your green shades */ },
      secondary: { /* your blue shades */ }
    }
  }
}
```

### Backend Integration
The contact form is ready for backend integration:
1. Replace the mock API call in `ContactModal.jsx`
2. Update the admin dashboard to fetch from your API
3. Add authentication for the admin routes

## 📦 Dependencies

### Core
- `react` - UI library
- `react-dom` - React DOM rendering
- `react-router-dom` - Client-side routing
- `framer-motion` - Animations and transitions

### UI & Styling
- `tailwindcss` - Utility-first CSS framework
- `@radix-ui/react-dialog` - Accessible modal components
- `@radix-ui/react-slot` - Composition utilities
- `lucide-react` - Beautiful icons
- `class-variance-authority` - Component variants
- `clsx` & `tailwind-merge` - Conditional classes

## 🚀 Deployment

### Netlify/Vercel
1. Build the project: `npm run build`
2. Deploy the `build` folder
3. Configure redirects for SPA routing

### Custom Server
1. Build: `npm run build`
2. Serve the `build` folder with a static server
3. Configure fallback to `index.html` for client-side routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Made with ❤️ for inner peace and mindfulness**
