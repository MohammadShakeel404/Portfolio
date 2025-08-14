# Mohammad Shakeel Digital Portfolio

## Overview

This is a high-performance, immersive digital resume and portfolio application for Mohammad Shakeel, a Project Manager and AI Strategist. The application combines futuristic minimalist design with cutting-edge interactivity to showcase expertise in Project Management, AI integration, and innovation. Built as a full-stack React application with Express backend, it features 3D visualizations, AI-powered chatbot, terminal simulations, and gamified user interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with custom CSS variables for consistent theming
- **UI Components**: Radix UI primitives with shadcn/ui component library for accessible, customizable components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **3D/Animation**: Custom CSS animations and WebGL effects for immersive particle backgrounds and holographic elements
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Structure**: RESTful endpoints with organized route handlers
- **Development**: Hot module replacement and middleware logging for development experience
- **Static Serving**: Vite integration for serving client assets in development

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon serverless PostgreSQL for cloud-native database hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: Connect-pg-simple for PostgreSQL-backed session storage
- **In-Memory Storage**: Fallback memory storage implementation for development

### Authentication & Security
- **Session Management**: Express session middleware with PostgreSQL storage
- **CORS**: Configured for cross-origin resource sharing
- **Input Validation**: Zod schema validation for request/response validation
- **Environment Variables**: Secure configuration management for API keys and database credentials

## External Dependencies

### AI Services
- **OpenAI GPT-4**: Primary AI chatbot service for interactive portfolio assistant
- **API Integration**: RESTful communication with OpenAI's chat completions API
- **Context Management**: Predefined system prompts with Mohammad's professional information

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting for production deployment
- **Environment Configuration**: DATABASE_URL environment variable for connection management

### Development Tools
- **Replit Integration**: Cartographer plugin for Replit development environment
- **Error Handling**: Runtime error overlay for development debugging
- **Font Services**: Google Fonts integration for typography (DM Sans, Geist Mono, Space Mono)

### UI/UX Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Lucide React**: Icon library for consistent iconography
- **React Hook Form**: Form state management with validation
- **Class Variance Authority**: Utility for managing component variants
- **date-fns**: Date manipulation and formatting utilities

### Communication & External Services
- **GitHub API**: Placeholder integration for developer statistics
- **Calendly**: External scheduling service integration for meeting bookings
- **Social Media**: LinkedIn and GitHub profile linking
- **CV Generation**: PDF download functionality for resume distribution