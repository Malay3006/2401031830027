# 2401031830027
WT assignment


# CareerAI - AI-Powered Career Path Discovery Platform

![CareerAI Logo](https://img.shields.io/badge/CareerAI-v1.0-blue)
![Status](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Usage Guide](#usage-guide)
- [Pages & Features](#pages--features)
- [JavaScript Functionality](#javascript-functionality)
- [Styling & Responsive Design](#styling--responsive-design)
- [User Authentication](#user-authentication)
- [API & Data Handling](#api--data-handling)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Project Overview

**CareerAI** is a modern web application designed to help users discover their perfect career path using artificial intelligence-powered recommendations. The platform combines career assessment questionnaires, personalized skill analysis, and intelligent algorithm matching to provide valuable career guidance.

### Mission
To democratize career guidance by providing intelligent, personalized career recommendations accessible to everyone, helping individuals make informed decisions about their professional future.

---

## ✨ Features

### Core Features
- 🧠 **AI-Powered Career Assessment** - Interactive questionnaire to evaluate user skills and interests
- 👤 **User Authentication** - Secure login and signup system with session management
- 📊 **Career Recommendations** - Personalized career path suggestions based on assessment results
- 🎓 **Career Roadmaps** - Detailed step-by-step career progression guides
- 👥 **User Profiles** - Manage personal information and career preferences
- 📈 **Dashboard** - Central hub for tracking assessment results and career recommendations
- 📞 **Contact Support** - Get in touch with the CareerAI team for assistance
- 📱 **Fully Responsive Design** - Seamless experience across desktop, tablet, and mobile devices

### User Experience Features
- ✅ Real-time form validation
- 🎨 Smooth animations and transitions
- 🔔 Alert notifications for form feedback
- 💬 Dropdown navigation menus
- 📍 Active page highlighting in navigation
- 🎯 Multi-step assessment wizard with progress tracking

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup and structure
- **CSS3** - Custom styling with animations and responsive design
- **JavaScript** - Interactive functionality and DOM manipulation
- **jQuery** - Simplified JavaScript for DOM manipulation and events

### UI Framework & Libraries
- **Bootstrap 5.3.0** - Responsive grid system and pre-built components
- **Bootstrap Icons 1.10.5** - Comprehensive icon library
- **Unsplash API** - High-quality images for visual content

### Development Approach
- Single Page Application (SPA) structure with multiple HTML pages
- Client-side session storage for authentication
- Responsive mobile-first design approach

---

## 📁 Project Structure

```
WTassignment/
├── index.html          # Landing/Home page
├── assessment.html     # Career assessment questionnaire
├── result.html         # Assessment results page
├── dashboard.html      # User dashboard with recommendations
├── profile.html        # User profile management
├── roadmap.html        # Career roadmap details
├── login.html          # User login page
├── signup.html         # User registration page
├── about.html          # About CareerAI information
├── contact.html        # Contact form page
├── script.js           # Main JavaScript functionality
├── style.css           # CSS styling and animations
├── .vscode/            # VS Code workspace settings
└── README.md           # Project documentation
```

### File Descriptions

| File | Purpose |
|------|---------|
| `index.html` | Main landing page with hero section and feature highlights |
| `assessment.html` | Multi-step career skill assessment questionnaire |
| `result.html` | Displays personalized career recommendations based on assessment |
| `dashboard.html` | User dashboard showing saved recommendations and history |
| `profile.html` | User profile page for managing account details |
| `roadmap.html` | Detailed career progression roadmaps |
| `login.html` | Login form with email and password validation |
| `signup.html` | Registration form for new users |
| `about.html` | Information about CareerAI platform and mission |
| `contact.html` | Contact form for user inquiries and support |
| `script.js` | Core JavaScript for interactivity and form handling |
| `style.css` | Global styling, animations, and responsive design |

---

## 🚀 Installation & Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE (VS Code recommended)
- Basic understanding of HTML, CSS, and JavaScript

### Quick Start

1. **Clone or Download the Project**
   ```bash
   git clone <repository-url>
   # or download the ZIP file
   ```

2. **Navigate to the Project Directory**
   ```bash
   cd WTassignment
   ```

3. **Open in Browser**
   - Option A: Double-click `index.html` to open directly
   - Option B: Use a local server (recommended for better performance)
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (if installed)
     npx http-server
     ```
   - Then visit `http://localhost:8000` in your browser

4. **Start Using CareerAI**
   - Click "Sign Up" to create a new account
   - Complete the career assessment
   - View your personalized recommendations
   - Explore your career roadmap

### Development Setup

1. **Open with VS Code**
   ```bash
   code .
   ```

2. **Install Live Server Extension** (Optional, for auto-reload)
   - Search for "Live Server" in VS Code extensions
   - Right-click `index.html` → "Open with Live Server"

3. **Edit Files**
   - Use the VS Code editor to modify HTML, CSS, and JavaScript
   - Changes will reflect in the browser (with Live Server)

---

## 📖 Usage Guide

### For New Users

1. **Landing Page**
   - Read the CareerAI introduction
   - Click "Get Started" to begin assessment
   - Or click "Sign Up" to create an account first

2. **Create Account**
   - Click "Sign Up" button
   - Enter Name, Email, Password
   - Confirm password and submit
   - Automatically logged in and redirected to Dashboard

3. **Career Assessment**
   - Navigate to Assessment from Dashboard
   - Select your key strengths (Coding, Design, Communication, etc.)
   - Complete all assessment steps
   - Review your personalized results

4. **View Recommendations**
   - See top career matches
   - View detailed job descriptions
   - Check required skills and experience

5. **Career Roadmap**
   - Access your personalized career path
   - View milestones and goals
   - Track progression through career stages

### For Existing Users

1. **Login**
   - Click "Login" in navbar
   - Enter email and password
   - Access your personalized dashboard

2. **Dashboard**
   - View recent assessments
   - Check saved recommendations
   - Access career roadmap
   - Manage profile settings

3. **Profile Management**
   - Update personal information
   - Change password or preferences
   - View assessment history

---

## 🌐 Pages & Features

### 1. **Index (Home Page)**
- Hero section with call-to-action
- Feature highlights
- Testimonials from successful users
- FAQ section
- Newsletter signup

**Key Elements:**
- Navigation bar with authentication state
- Responsive layout for all devices
- Smooth scroll animations

### 2. **Assessment Page**
- Multi-step skill assessment wizard
- Progress bar showing completion
- Skill selection with interactive cards
- Icons for each skill category

**Skills Assessed:**
- Coding
- Design
- Communication
- Analytics
- Management

### 3. **Results Page**
- Personalized career recommendations
- Match percentage for each career
- Career descriptions and salary ranges
- Required qualifications

### 4. **Dashboard**
- User greeting with profile avatar
- Recent assessments summary
- Quick access to roadmaps
- Upcoming opportunities

### 5. **Profile Page**
- User information display
- Edit personal details
- View assessment history
- Manage preferences

### 6. **Roadmap Page**
- Career path visualization
- Timeline and milestones
- Skills required at each stage
- Recommended courses and resources

### 7. **Login Page**
- Email and password input fields
- Validation feedback
- "Sign Up" link for new users
- Session management

### 8. **Signup Page**
- Full name input
- Email registration
- Password creation with confirmation
- Form validation

### 9. **About Page**
- Company mission and vision
- Team information
- Platform statistics
- Key features highlight

### 10. **Contact Page**
- Contact form (Name, Email, Message)
- Company information
- Location details
- Response confirmation

---

## 💻 JavaScript Functionality

### Key Functions in `script.js`

#### 1. **Authentication Functions**
```javascript
// Check login state
const isLoggedIn = sessionStorage.getItem('careerai_user');
const userName = sessionStorage.getItem('careerai_name');

// Update navbar based on login state
function updateNavbar()

// Handle login form submission
$('#loginForm').on('submit', function(e))

// Handle signup form submission
$('#signupForm').on('submit', function(e))

// Logout functionality
$('#logoutBtn').on('click', function(e))
```

#### 2. **UI Interaction Functions**
```javascript
// Navbar scroll shadow effect
$(window).on('scroll', function())

// Animate cards on scroll
function animateOnScroll()

// Skill option toggle for assessment
$(document).on('click', '.skill-option', function())

// FAQ accordion functionality
$(document).on('click', '.faq-question', function())

// Active navigation highlighting
const page = window.location.pathname.split('/').pop() || 'index.html';
```

#### 3. **Form Handling**
```javascript
// Form validation function
function showAlert(selector, message, type)

// Contact form submission
$('#contactForm').on('submit', function(e))

// Loading states with spinners
btn.html('<span class="spinner-border spinner-border-sm me-2"></span>...')
```

### JavaScript Workflow

1. **On Page Load:**
   - Check authentication status from sessionStorage
   - Update navbar accordingly
   - Initialize active nav links
   - Setup event listeners

2. **User Registration:**
   - Validate form inputs
   - Store user data in sessionStorage
   - Extract name from email
   - Redirect to dashboard

3. **User Login:**
   - Validate email and password
   - Store session data
   - Update navbar to show user menu
   - Enable dashboard access

4. **Interactive Elements:**
   - Toggle skill selections
   - Expand/collapse FAQ items
   - Show/hide dropdowns
   - Trigger animations on scroll

---

## 🎨 Styling & Responsive Design

### CSS Features in `style.css`

#### 1. **Responsive Breakpoints**
- Mobile-first approach
- Bootstrap grid system (12 columns)
- Media queries for tablet and desktop

#### 2. **Custom Styling**
```css
/* Color Scheme */
Primary Color: #0d6efd (Blue)
Purple Accent: #8b5cf6
Light Background: #f8f9fa
Text Color: #333333
Muted Text: #6c757d

/* Typography */
- Bold headings for hierarchy
- Readable sans-serif fonts
- Proper line-height for readability

/* Components */
- Rounded buttons (border-radius: 25px)
- Card-based layouts
- Shadow effects for depth
- Smooth transitions (0.3s)
```

#### 3. **Animations**
- Fade-in effects on scroll
- Button hover effects
- Icon animations
- Smooth transitions for interactive elements

#### 4. **Mobile Responsive**
- Hamburger menu for navigation
- Stack layouts on small screens
- Touch-friendly button sizes
- Optimized images for mobile

### Responsive Classes
- `.container` - Fixed-width responsive container
- `.row` - 12-column grid
- `.col-lg-6` - 6 columns on large screens
- `.col-md-6` - 6 columns on medium screens
- `.d-flex` - Flexbox for layouts

---

## 🔐 User Authentication

### Session Management

**Storage Method:** Browser `sessionStorage` (cleared on browser close)

**Stored Data:**
```javascript
sessionStorage.setItem('careerai_user', email);      // User email
sessionStorage.setItem('careerai_name', name);       // User display name
```

### Authentication Flow

1. **User Registration**
   - Fill signup form with name, email, password
   - Validate inputs (password minimum 6 characters)
   - Store in sessionStorage
   - Redirect to dashboard

2. **User Login**
   - Enter email and password
   - Validate inputs
   - Store session data
   - Update navbar to authenticated state

3. **Session Persistence**
   - Check sessionStorage on page load
   - Update navbar and show dashboard link
   - Display user avatar with initials
   - Show user menu in dropdown

4. **Logout**
   - Click logout button
   - Clear sessionStorage
   - Remove navigation authentication state
   - Redirect to home page

### Security Notes
⚠️ **Current Limitations:**
- Session storage cleared on browser close
- No backend server validation
- Passwords stored client-side only
- For production, implement secure backend authentication

---

## 🔌 API & Data Handling

### Data Flow

1. **Assessment Data**
   - User selects skills from assessment
   - Data stored in JavaScript variables
   - Passed to results page
   - Used for recommendation algorithm

2. **Form Submissions**
   - Client-side validation only
   - Success/error alerts shown to user
   - Data stored in sessionStorage or variable
   - No backend API calls (currently)

3. **User State**
   - Authentication status stored in sessionStorage
   - Used to determine navbar state
   - Checked on page load
   - Updated on login/logout

### Future Enhancement Opportunities
- **Backend API Integration**
  - Node.js/Express backend server
  - Database for user data persistence
  - API endpoints for assessments and recommendations
  
- **Real AI Integration**
  - Machine learning algorithm implementation
  - Actual career matching based on data
  - Personalized skill recommendations
  
- **Database**
  - MongoDB or PostgreSQL for user data
  - Store assessment history
  - Track career progression
  
- **Email Notifications**
  - Send assessment results
  - Career recommendations updates
  - Job opportunities alerts

---

## 🤝 Contributing

### Development Guidelines

1. **Code Style**
   - Use consistent indentation (2 spaces)
   - Follow naming conventions (camelCase for JS, kebab-case for CSS)
   - Comment complex logic
   - Keep functions focused and reusable

2. **Testing**
   - Test across different browsers
   - Verify responsive design on mobile devices
   - Check form validation
   - Test authentication flow

3. **Adding New Features**
   - Create new HTML pages following existing structure
   - Update navigation in all files
   - Add corresponding JavaScript functionality
   - Update CSS for new components
   - Test thoroughly before committing

### File Modification Guide

**When editing HTML:**
- Maintain consistent navbar across all pages
- Keep footer structure uniform
- Follow Bootstrap classes
- Update meta tags appropriately

**When editing CSS:**
- Use existing color scheme
- Maintain spacing consistency
- Update responsive breakpoints if needed
- Test animations across browsers

**When editing JavaScript:**
- Follow existing function patterns
- Use jQuery selectors consistently
- Add comments for new functions
- Test form validations thoroughly

---

## 📋 Checklist for Complete Setup

- [ ] Project files downloaded/cloned
- [ ] Local server running (optional but recommended)
- [ ] Tested on desktop browser
- [ ] Tested on mobile/tablet
- [ ] Signup functionality working
- [ ] Login functionality working
- [ ] Assessment form responding to clicks
- [ ] Navigation between pages smooth
- [ ] All forms validating correctly
- [ ] Responsive design working on all screen sizes

---

## 🐛 Troubleshooting

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Styles not loading | Clear browser cache (Ctrl+Shift+Delete), refresh page |
| JavaScript not working | Check if jQuery is loaded, verify console for errors (F12) |
| Images not showing | Verify image URLs are correct, check internet connection |
| Form not submitting | Check form IDs match JavaScript selectors, verify validation |
| Navigation not updating | Clear sessionStorage and refresh page |
| Responsive design issues | Test with actual mobile device or browser DevTools |

### Debug Mode

Press F12 to open Developer Tools:
1. **Console Tab** - View JavaScript errors
2. **Elements Tab** - Inspect HTML and CSS
3. **Network Tab** - Check loading issues
4. **Application Tab** - View sessionStorage data

---

## 📚 Resources & Documentation

### External Libraries Used
- [Bootstrap 5.3.0 Documentation](https://getbootstrap.com/docs/5.3/)
- [Bootstrap Icons Documentation](https://icons.getbootstrap.com/)
- [jQuery Documentation](https://jquery.com/)
- [Unsplash Images API](https://unsplash.com/api)

### Learning Resources
- HTML5 Best Practices: [MDN Web Docs](https://developer.mozilla.org/)
- CSS3 Guide: [CSS-Tricks](https://css-tricks.com/)
- JavaScript Learning: [JavaScript.info](https://javascript.info/)

---

## 📧 Support & Contact

**Need Help?**
- Use the Contact form in the application
- Check the FAQ section on the home page
- Review this documentation

**For Bug Reports:**
- Document the issue with screenshots
- Note browser and device used
- Include steps to reproduce

---

## 📄 License

This project is licensed under the MIT License - see below for details.

```
MIT License

Copyright (c) 2024 CareerAI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, and distribute, subject to the following
conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 🎉 Acknowledgments

- **Bootstrap Team** - For the amazing CSS framework
- **Bootstrap Icons** - For the comprehensive icon library
- **jQuery Foundation** - For jQuery library
- **Unsplash** - For high-quality free images

---

## 📊 Project Statistics

| Metric | Count |
|--------|-------|
| Total Pages | 10 |
| Total Lines of HTML | 1,500+ |
| Total Lines of CSS | 800+ |
| Total Lines of JavaScript | 160+ |
| External Dependencies | 3 (Bootstrap, Bootstrap Icons, jQuery) |
| Responsive Breakpoints | 3 (Mobile, Tablet, Desktop) |

---

## 🔄 Version History

### v1.0 (Current Release - March 2024)
- Initial release of CareerAI platform
- Assessment questionnaire system
- User authentication with session storage
- Career recommendations engine
- Responsive design across all devices
- Multi-page navigation

---

## ✅ Completed Features

- [x] Home/Landing page with hero section
- [x] User signup with validation
- [x] User login with session management
- [x] Career assessment questionnaire
- [x] Results and recommendations page
- [x] User dashboard with profile
- [x] Career roadmap page
- [x] About page with company information
- [x] Contact form with validation
- [x] Responsive mobile design
- [x] Navbar with dynamic authentication state
- [x] FAQ accordion functionality
- [x] Form input validation
- [x] Smooth animations and transitions

---

## 🚧 Future Enhancements

- [ ] Backend server implementation (Node.js/Express)
- [ ] Database for persistent storage (MongoDB/PostgreSQL)
- [ ] AI/ML algorithm for career matching
- [ ] Email notifications and alerts
- [ ] Video interviews for skill assessment
- [ ] Social sharing of career results
- [ ] Career progression tracking with milestones
- [ ] Specialized career paths and certifications
- [ ] Job marketplace integration
- [ ] Mobile app (React Native/Flutter)
- [ ] Dark theme support
- [ ] Multi-language support

---

**Last Updated:** March 31, 2024

**For More Information:** Visit CareerAI website or contact support through the application.

---

*CareerAI - Your AI-Powered Path to the Perfect Career* 🚀
