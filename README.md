# Jainson Realtech

A modern real estate web application built with Next.js, React, and TypeScript. This platform provides property listings, admin management, and user inquiry handling.

## 📋 Overview

Jainson Realtech is a full-featured real estate application designed to showcase properties, manage property listings, handle customer inquiries, and provide an admin dashboard for property management. The application features a responsive design with dark mode support and modern UI components.

### Key Features

- **Property Listings**: Browse featured and all available properties with detailed information
- **Property Details**: View comprehensive property information and specifications
- **Contact & Inquiries**: Submit property inquiries and contact forms
- **Admin Dashboard**: Manage properties, view inquiries, and handle authentication
- **Admin Login**: Secure admin access with login functionality
- **Responsive Design**: Fully responsive UI that works on all devices
- **Dark Mode Support**: Theme support for light and dark modes

## 🛠 Tech Stack

### Frontend
- **Next.js 16.0.7** - React framework with server-side rendering and static generation
- **React 19.2.0** - UI library
- **TypeScript 5** - Type-safe JavaScript
- **Tailwind CSS 4.1.9** - Utility-first CSS framework
- **Tailwind Animate** - Animation utilities

### UI Components & Libraries
- **Radix UI** - Accessible, unstyled component library
  - Accordion, Alert Dialog, Avatar, Checkbox, Dialog, Dropdown Menu
  - Label, Navigation Menu, Popover, Progress, Radio Group, Select
  - Slider, Switch, Tabs, Toast, Toggle, Tooltip, and more
- **Lucide React** - Icon library
- **Sonner** - Toast notifications
- **Embla Carousel** - Carousel/slider component
- **React Day Picker** - Date picker component
- **Recharts** - Charting library

### Forms & Validation
- **React Hook Form 7.60.0** - Performant form management
- **Zod 3.25.76** - TypeScript-first schema validation
- **@hookform/resolvers** - Form validation integration

### Utilities
- **clsx** - Conditional CSS class joining
- **tailwind-merge** - Merge Tailwind CSS classes
- **class-variance-authority** - Type-safe component variants
- **date-fns 4.1.0** - Date utilities
- **next-themes** - Theme management

### Development Tools
- **Tailwind CSS PostCSS Plugin** - CSS processing
- **PostCSS 8.5** - CSS transformations
- **Autoprefixer** - CSS vendor prefixes

## 📦 Project Structure

```
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   ├── about/                   # About page
│   ├── contact/                 # Contact page
│   ├── properties/              # Properties listing
│   │   ├── page.tsx
│   │   └── [id]/               # Property detail page
│   └── admin/                   # Admin section
│       ├── dashboard/
│       └── login/
├── components/                   # React components
│   ├── header.tsx
│   ├── footer.tsx
│   ├── hero-section.tsx
│   ├── featured-properties.tsx
│   ├── properties-content.tsx
│   ├── property-card.tsx
│   ├── property-detail.tsx
│   ├── contact-form.tsx
│   ├── contact-page-content.tsx
│   ├── theme-provider.tsx
│   ├── admin/                   # Admin components
│   │   ├── login-form.tsx
│   │   ├── admin-header.tsx
│   │   ├── property-management.tsx
│   │   ├── add-property-form.tsx
│   │   └── inquiry-management.tsx
│   └── ui/                      # Reusable UI components
│       ├── button.tsx
│       ├── input.tsx
│       ├── form.tsx
│       ├── dialog.tsx
│       ├── card.tsx
│       └── ... (50+ more components)
├── hooks/                        # Custom React hooks
│   ├── use-mobile.ts
│   └── use-toast.ts
├── lib/                          # Utility functions
│   └── utils.ts
├── public/                       # Static assets
├── styles/                       # Global styles
├── scripts/                      # Database scripts
│   └── 01-create-tables.sql
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── next.config.mjs              # Next.js config
├── tailwind.config.js           # Tailwind config
├── postcss.config.mjs           # PostCSS config
└── components.json              # Component metadata
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 22.16.0 or higher
- **npm** 10.9.2 or higher (or pnpm)

### Installation

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd "Jainson Realtech"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

   If you prefer using pnpm:
   ```bash
   pnpm install
   ```

### Running the Application

#### Development Server

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at:
- **Local**: http://localhost:3000
- **Network**: http://<your-ip>:3000

#### Production Build

Create an optimized production build:

```bash
npm run build
```

#### Production Server

Start the production server:

```bash
npm start
```

#### Linting

Check for code quality issues:

```bash
npm run lint
```

## 📄 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Create optimized production build |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint for code quality checks |

## 🎨 Features & Pages

### Public Pages
- **Home** (`/`) - Landing page with hero section and featured properties
- **About** (`/about`) - About the company
- **Properties** (`/properties`) - Browse all properties
- **Property Details** (`/properties/[id]`) - View detailed property information
- **Contact** (`/contact`) - Contact form and inquiry submission

### Admin Pages
- **Login** (`/admin/login`) - Admin authentication
- **Dashboard** (`/admin/dashboard`) - Admin control panel
  - Property Management - Add, edit, delete properties
  - Inquiry Management - View and manage customer inquiries

## 🔧 Configuration

### Tailwind CSS
Configured with custom plugins and animations. Edit `tailwind.config.js` to customize colors, fonts, and spacing.

### Next.js
- Using **Turbopack** for faster development builds
- Server-side rendering enabled
- Image optimization configured
- PostCSS with Tailwind integration

### TypeScript
Strict mode enabled with path aliases configured in `tsconfig.json`.

## 📚 Database

SQL schema is available in `scripts/01-create-tables.sql` for setting up the database.

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run lint` to check code quality
4. Submit a pull request

## 📝 License

This project is private and proprietary to Jainson Realtech.

## 📧 Support

For issues or questions, please contact the development team.

---

**Last Updated**: December 2025
**Node.js Version**: 22.16.0+
**npm Version**: 10.9.2+
