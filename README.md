# Blogger - Blog Application

A modern, responsive blog application built with React, TypeScript, TanStack Query, and Tailwind CSS. This application allows users to view, create, and manage blog posts with a clean and intuitive interface.

## Features

- ✅ **View All Blogs** - Browse through all available blog posts in a sidebar list
- ✅ **Blog Details** - View individual blog posts with full content, metadata, and author information
- ✅ **Create Blogs** - Create new blog posts with title, description, content, cover image, categories, and author name
- ✅ **Dynamic Author Display** - Author names and avatars are dynamically generated
- ✅ **Loading States** - Skeleton loaders for better UX during data fetching
- ✅ **Error Handling** - Comprehensive error handling with user-friendly messages
- ✅ **Responsive Design** - Fully responsive layout that works on all devices

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **TanStack Query** - Server state management and data fetching
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **date-fns** - Date formatting utilities
- **lucide-react** - Icon library
- **JSON Server** - Mock REST API

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── BlogCard.tsx     # Individual blog card component
│   ├── BlogList.tsx     # Sidebar blog list
│   ├── BlogDetail.tsx   # Single blog view
│   └── CreateBlog.tsx   # Create blog form
├── hooks/
│   └── useBlogs.ts      # TanStack Query hooks
├── lib/
│   ├── api.ts          # API service layer
│   └── utils.ts        # Utility functions
├── pages/
│   ├── Home.tsx        # Home page
│   └── BlogPage.tsx     # Blog detail page wrapper
└── App.tsx             # Main app component
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Frontend-Interview
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the JSON Server (Backend API)**
   ```bash
   npm run server
   ```
   The API will run on `http://localhost:3001`

4. **Start the Development Server** (in a new terminal)
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

## API Endpoints

The application uses the following JSON Server endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/blogs` | Get all blogs |
| GET | `/blogs/:id` | Get a specific blog by ID |
| POST | `/blogs` | Create a new blog |

## Blog Object Structure

```typescript
{
  "id": string;
  "title": string;
  "category": string[];
  "description": string;
  "date": string;
  "coverImage": string;
  "content": string;
  "author": string;
}
```

## Key Features Implementation

### TanStack Query Integration
- Custom hooks (`useBlogs`, `useBlog`, `useCreateBlog`) for data fetching
- Automatic cache management and query invalidation
- Optimistic updates on blog creation

### Component Architecture
- Reusable UI components from shadcn/ui
- Custom blog components with proper separation of concerns
- Type-safe props and interfaces throughout

### Styling
- Tailwind CSS for responsive design
- Consistent color scheme and spacing
- Smooth transitions and hover effects
- Loading skeletons for better UX

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON Server
- `npm run lint` - Run ESLint

## Development Notes

- The application uses TypeScript with strict mode enabled
- All API calls are handled through TanStack Query for optimal caching and state management
- Error boundaries and loading states are implemented throughout
- The UI is fully responsive and follows modern design principles

## License

This project is part of a frontend interview assignment.
