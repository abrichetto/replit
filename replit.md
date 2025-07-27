# Agentic Quant Platform

## Overview
This is a sophisticated agentic quantitative trading platform that combines AI-driven market analysis with comprehensive trading operations. The platform features autonomous trading agents, real-time quantitative analytics, portfolio optimization, and intelligent market monitoring with both granular position-level and macro market-wide views.

## User Preferences
Preferred communication style: Simple, everyday language.
Project Focus: Agentic Quant - AI-powered quantitative trading platform with autonomous agents and comprehensive market analytics.

## Key Features
- Autonomous trading agents with AI-driven decision making
- Real-time quantitative market analysis and portfolio optimization
- Comprehensive trader and brokerage management
- Advanced charting and technical analysis tools
- Intelligent news sentiment analysis and market impact assessment
- Risk management and performance analytics

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **UI Components**: Radix UI primitives with custom styling through shadcn/ui

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ESM modules
- **Database**: PostgreSQL with Drizzle ORM
- **Data Validation**: Zod schemas for type-safe validation
- **Storage**: Implements an abstraction layer with both memory and database storage options

### Database Architecture
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Provider**: Neon Database (@neondatabase/serverless)
- **Migrations**: Drizzle Kit for schema management
- **Location**: `/migrations` directory for migration files, `/shared/schema.ts` for schema definitions

## Key Components

### Core Services
1. **Repository Analyzer** (`server/services/repository-analyzer.ts`)
   - Analyzes repository structure and architecture patterns
   - Identifies technology stacks and design patterns
   - Generates comprehensive analysis reports

2. **Markdown Generator** (`server/services/markdown-generator.ts`)
   - Converts analysis reports to formatted markdown
   - Provides exportable documentation

3. **Storage Layer** (`server/storage.ts`)
   - Abstracted storage interface supporting multiple backends
   - Currently implements in-memory storage with database storage ready

### Frontend Components
- **Analysis Dashboard**: Main interface for viewing repository analysis
- **Interactive Sidebar**: Navigation for different analysis sections
- **Visualization Components**: Architecture diagrams, tech stack grids, recommendations panels
- **Repository Tree Viewer**: Visual representation of directory structures

## Data Flow

### Analysis Creation Flow
1. User submits repository path through the home page form
2. Backend validates input using Zod schemas
3. Repository Analyzer service processes the repository
4. Analysis results are stored using the storage abstraction
5. User is redirected to the analysis view page

### Analysis Viewing Flow
1. Frontend requests analysis data via TanStack Query
2. Backend retrieves analysis from storage layer
3. Data is rendered through specialized React components
4. Users can export analysis as markdown reports

## External Dependencies

### Database & Storage
- **Neon Database**: Serverless PostgreSQL database
- **Drizzle ORM**: Type-safe database queries and migrations
- **connect-pg-simple**: Session storage for PostgreSQL

### Frontend Libraries
- **Radix UI**: Accessible component primitives
- **shadcn/ui**: Pre-built component library
- **TanStack Query**: Server state management
- **Wouter**: Lightweight routing
- **date-fns**: Date manipulation utilities

### Development Tools
- **Vite**: Fast build tool and development server
- **ESBuild**: Fast JavaScript bundler for production
- **TypeScript**: Type safety across the stack
- **Tailwind CSS**: Utility-first CSS framework

## Deployment Strategy

### Build Process
- Frontend builds to `dist/public` using Vite
- Backend bundles to `dist/index.js` using ESBuild
- Both processes maintain ES modules format

### Environment Configuration
- Development: Uses `tsx` for TypeScript execution
- Production: Runs compiled JavaScript with Node.js
- Database: Requires `DATABASE_URL` environment variable

### Development Workflow
- `npm run dev`: Starts development server with hot reload
- `npm run build`: Creates production builds for both frontend and backend
- `npm run db:push`: Applies database schema changes
- `npm run check`: TypeScript type checking

### Architecture Decisions

**Monorepo Structure**: Chosen to share TypeScript types between frontend and backend, reducing duplication and ensuring type safety across the full stack.

**Drizzle ORM**: Selected for its excellent TypeScript integration and performance, providing compile-time query validation.

**Memory + Database Storage**: Implements a storage abstraction allowing for easy switching between in-memory (development) and persistent (production) storage.

**Component-Based UI**: Uses shadcn/ui for consistent, accessible components while maintaining customization flexibility through Tailwind CSS.

**Server-Side Analysis**: Repository analysis happens on the backend to handle file system operations and complex analysis logic efficiently.