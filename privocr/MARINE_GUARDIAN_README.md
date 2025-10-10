# Marine Guardian - Ocean Conservation Platform

A clean, responsive marine data visualization interface designed for fishermen, researchers, and environmental authorities to monitor fishing limits, ecosystem health, and ocean data.

## 🌊 Features

### Pages Included:

1. **Home Page** (`/`)
   - Platform overview and environmental goals
   - Feature highlights with marine-themed illustrations
   - Environmental commitment section
   - Call-to-action for new users

2. **Dashboard** (`/dashboard`) 🔒 *Authentication required*
   - Real-time fishing limits by species
   - Ecosystem health indicators with circular progress displays
   - Regional marine health metrics
   - Interactive summary cards

3. **Map Page** (`/map`) 🔒 *Authentication required*
   - Interactive SVG map showing fishing zones
   - Permitted, restricted, and seasonal zone visualization
   - Zone details panel with quota and vessel information
   - Clickable zones for detailed information

4. **Reports Page** (`/reports`) 🔒 *Authentication required*
   - Fish population trends using line charts
   - Ocean temperature analysis with area charts
   - Seasonal catch trends with bar charts
   - Species distribution pie chart
   - All charts built with Recharts library

5. **Login Page** (`/login`)
   - User authentication interface
   - Email and password validation
   - Beautiful marine-themed illustration

6. **Signup Page** (`/signup`)
   - New user registration
   - User type selection (Fisherman, Researcher, Authority)
   - Form validation with error handling

## 🎨 Design

### Color Scheme (Marine Theme)
- **Ocean Deep**: `#003D5B` - Primary dark blue
- **Ocean Medium**: `#0074B7` - Primary blue
- **Teal Primary**: `#00B4D8` - Accent color
- **Teal Light**: `#90E0EF` - Light accent
- **White/Off-white**: Clean backgrounds
- **Success**: `#06D6A0` - Positive indicators
- **Warning**: `#FFD166` - Warning indicators
- **Danger**: `#EF476F` - Danger indicators

### Styling
- **100% CSS3** - No Tailwind CSS used
- Responsive design for mobile, tablet, and desktop
- Custom CSS variables for consistent theming
- Smooth animations and transitions
- Card-based layouts with shadows and hover effects

## 🚀 Getting Started

### Installation

```bash
cd privocr
npm install
```

### Development

```bash
npm start
```

The application will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run serve
```

## 📁 Project Structure

```
privocr/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   └── Navigation.css
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── HomePage.css
│   │   ├── Dashboard.jsx
│   │   ├── Dashboard.css
│   │   ├── MapPage.jsx
│   │   ├── MapPage.css
│   │   ├── ReportsPage.jsx
│   │   ├── ReportsPage.css
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   └── AuthPages.css
│   ├── styles/
│   │   ├── global.css
│   │   └── App.css
│   ├── App.jsx
│   └── index.jsx
├── public/
│   └── manifest.json
├── index.html
└── package.json
```

## 🔐 Authentication

The application includes a simple authentication system:
- Login required for Dashboard, Map, and Reports pages
- Demo authentication (credentials are validated but not stored)
- Navigation updates based on authentication state
- Logout functionality

## 📊 Data Visualization

### Charts (using Recharts):
- **Line Charts**: Fish population trends over time
- **Area Charts**: Ocean temperature variations
- **Bar Charts**: Seasonal catch data
- **Pie Charts**: Species distribution

### Interactive Elements:
- Clickable map zones
- Hover effects on cards and charts
- Responsive tooltips
- Animated illustrations

## 🌐 Responsive Design

- **Desktop**: Full layout with side-by-side content
- **Tablet**: Adjusted grid layouts
- **Mobile**: Stacked layouts with hamburger menu
- All interactive elements touch-friendly

## 🎯 Target Users

1. **Fishermen**: Monitor fishing limits and permitted zones
2. **Researchers**: Analyze ecosystem data and trends
3. **Environmental Authorities**: Track compliance and ocean health
4. **Conservation Organizations**: Access comprehensive marine data

## 🛠️ Technologies Used

- **React 18** - UI framework
- **React Router DOM** - Navigation and routing
- **Recharts** - Data visualization
- **CSS3** - Styling (no CSS frameworks)
- **Vite** - Build tool and dev server
- **SVG** - Custom illustrations and icons

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🌟 Key Features

### Navigation
- Fixed header with brand logo
- Responsive hamburger menu for mobile
- Active route highlighting
- Authentication-aware menu items

### Visual Design
- Ocean-themed color palette
- Wave dividers and ocean backgrounds
- Custom SVG illustrations
- Smooth animations and transitions
- Card-based layouts with depth

### User Experience
- Intuitive navigation
- Clear data presentation
- Interactive charts and maps
- Form validation with helpful error messages
- Loading states and transitions

## 📝 Future Enhancements

Potential additions for future development:
- Real API integration for live data
- User profile management
- Data export functionality
- Advanced filtering and search
- Real-time notifications
- Multi-language support
- Dark mode toggle

## 📄 License

This project is part of the Marine Guardian platform.

---

Built with 💙 for ocean conservation
