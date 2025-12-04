# OCP Smart Hub

A comprehensive AI-powered operations and intelligence platform built with React, TypeScript, and Supabase.

## Features

### 🏠 Home Dashboard
- Real-time analytics and statistics
- Recent activity timeline
- AI processing metrics
- Quick access to all services

### 📚 Document Uploader
- Drag & drop file upload
- Batch document processing
- Support for PDF, DOCX, and TXT files
- Automatic indexing and storage

### 💬 OCP Assistant
- AI-powered chat interface
- Support for text, images, and PDF attachments
- Conversation history
- Contextual answers from your documents

### 💡 Smart Solution Generator
- Text-based AI solution generation
- Intelligent recommendations
- Operational insights and analysis

### ⚙️ Profile Settings
- Profile picture upload
- Password management
- Account preferences

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Authentication**: Supabase Auth (Email/Password + Google OAuth)
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Icons**: Lucide React
- **Build Tool**: Vite

## Project Structure

```
src/
├── components/
│   ├── Sidebar/          # Navigation sidebar
│   ├── Header/           # Page header
│   ├── Cards/            # Reusable card components
│   ├── Upload/           # File upload components
│   ├── Chat/             # Chat interface components
│   └── Loader.tsx        # Loading component
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── DocUploader.tsx
│   ├── Assistant.tsx
│   ├── SmartSolution.tsx
│   ├── ProjectCenter.tsx
│   ├── Settings.tsx
│   └── Auth/
│       ├── Login.tsx
│       └── Register.tsx
├── hooks/
│   ├── useAuth.ts        # Authentication hook
│   ├── useChat.ts        # Chat functionality hook
│   └── useUploader.ts    # File upload hook
├── context/
│   ├── AuthContext.tsx   # Auth state management
│   └── ChatContext.tsx   # Chat state management
├── router/
│   └── AppRouter.tsx     # Application routing
├── lib/
│   └── supabase.ts       # Supabase client configuration
└── App.tsx               # Root component
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Set Up Supabase

The database schema has already been created with migrations. The following tables are available:

- `profiles` - User profile information
- `documents` - Uploaded documents metadata
- `chat_conversations` - Chat conversation threads
- `chat_messages` - Individual chat messages
- `platform_analytics` - Platform-wide analytics

### 4. Configure Storage Buckets

Create the following storage buckets in your Supabase project:

1. `avatars` - For user profile pictures
2. `documents` - For uploaded documents
3. `attachments` - For chat attachments

Set appropriate RLS policies for each bucket.

### 5. Enable Google OAuth (Optional)

1. Go to Authentication > Providers in your Supabase dashboard
2. Enable Google provider
3. Configure OAuth credentials

### 6. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 7. Build for Production

```bash
npm run build
```

## API Integration

The application expects the following backend endpoints:

- `POST /api/docs-uploader` - Document processing webhook
- `POST /api/assistant` - AI assistant chat endpoint
- `POST /api/smart-solution` - Smart solution generation endpoint

Configure these endpoints to connect with your FastAPI backend or n8n workflows.

## Features Overview

### Authentication
- Email/password authentication
- Google OAuth integration
- Protected routes
- Session management

### Dashboard
- Statistics cards showing key metrics
- Recent activity feed
- AI processing time metrics
- Quick access to services

### Document Management
- Drag & drop file upload
- Multiple file selection
- Progress tracking
- File validation

### Chat Services
- Real-time messaging interface
- Conversation history
- File attachments (Assistant only)
- Typing indicators
- Error handling

### Profile Management
- Avatar upload
- Name updates
- Password changes
- Account deletion

## Design System

The application uses a consistent design language:

- **Colors**: Blue gradients for primary actions, slate for text
- **Borders**: Large rounded corners (rounded-2xl)
- **Shadows**: Soft shadows (shadow-md, shadow-lg)
- **Spacing**: Consistent padding and gaps
- **Typography**: Clear hierarchy with varied font weights

## Security

- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Secure file uploads with validation
- Password minimum length enforcement
- Protected API routes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - OCP Internal Use Only

## Support

For issues or questions, contact the development team.
