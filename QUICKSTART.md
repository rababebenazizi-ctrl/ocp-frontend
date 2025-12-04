# OCP Smart Hub - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment
Create `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 3: Run Development Server
```bash
npm run dev
```

Open http://localhost:5173 in your browser

### Step 4: Create Account
1. Click "Sign up" on the login page
2. Enter your details
3. Create account
4. Start using the platform!

## 📱 Available Services

Once logged in, you can access:

### 1. Home Dashboard
- View platform statistics
- See recent activity
- Access all services

### 2. Document Uploader
- Navigate to "Doc Uploader" in sidebar
- Drag & drop files or click to select
- Upload PDF, DOCX, or TXT files
- Track upload progress

### 3. OCP Assistant
- Navigate to "OCP Assistant"
- Click "New Chat" to start
- Type your question
- Attach images or PDFs if needed
- Get AI-powered responses

### 4. Smart Solution
- Navigate to "Smart Solution"
- Start a new solution thread
- Describe your operational challenge
- Receive intelligent recommendations

### 5. Profile Settings
- Navigate to "Settings"
- Upload profile picture
- Update your name
- Change password
- Manage account

## 🎨 UI Components Available

### Cards
```tsx
import StatCard from './components/Cards/StatCard';
import ServiceCard from './components/Cards/ServiceCard';
```

### Navigation
```tsx
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
```

### Upload
```tsx
import FileDropzone from './components/Upload/FileDropzone';
import UploadedFileItem from './components/Upload/UploadedFileItem';
```

### Chat
```tsx
import ChatBubble from './components/Chat/ChatBubble';
import ChatInput from './components/Chat/ChatInput';
import ConversationList from './components/Chat/ConversationList';
```

### Utils
```tsx
import Loader from './components/Loader';
```

## 🔌 Custom Hooks

### Authentication
```tsx
import { useAuth } from './hooks/useAuth';

function MyComponent() {
  const { user, profile, signIn, signOut } = useAuth();
  // Use auth methods and state
}
```

### Chat
```tsx
import { useChat } from './hooks/useChat';

function ChatComponent() {
  const { sendMessage, loading, error } = useChat('assistant');
  // Send messages to AI
}
```

### File Upload
```tsx
import { useUploader } from './hooks/useUploader';

function UploadComponent() {
  const { uploadFiles, uploading, progress } = useUploader();
  // Upload files to Supabase
}
```

## 🗄️ Database Queries

### Fetch User Profile
```tsx
const { data: profile } = await supabase
  .from('profiles')
  .select('*')
  .eq('id', user.id)
  .maybeSingle();
```

### Fetch Documents
```tsx
const { data: documents } = await supabase
  .from('documents')
  .select('*')
  .eq('user_id', user.id)
  .order('created_at', { ascending: false });
```

### Fetch Conversations
```tsx
const { data: conversations } = await supabase
  .from('chat_conversations')
  .select('*')
  .eq('service_type', 'assistant')
  .order('created_at', { ascending: false });
```

### Fetch Messages
```tsx
const { data: messages } = await supabase
  .from('chat_messages')
  .select('*')
  .eq('conversation_id', conversationId)
  .order('created_at', { ascending: true });
```

## 🎯 Common Tasks

### Add a New Page
1. Create file in `src/pages/NewPage.tsx`
2. Import in `src/router/AppRouter.tsx`
3. Add route configuration
4. Add menu item in `src/components/Sidebar/Sidebar.tsx`

### Add a New Component
1. Create file in appropriate `src/components/` subfolder
2. Export component
3. Import and use in pages

### Add a New API Endpoint
1. Update backend to handle new route
2. Create hook in `src/hooks/` if needed
3. Call from component

### Update Styling
All styles use Tailwind CSS classes:
- Colors: `bg-blue-500`, `text-slate-800`
- Spacing: `p-4`, `m-6`, `gap-2`
- Borders: `rounded-xl`, `border-2`
- Shadows: `shadow-md`, `shadow-lg`

## 📝 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run typecheck

# Linting
npm run lint
```

## 🔒 Authentication Flow

### Sign Up
```tsx
const { error } = await signUp(email, password, fullName);
```

### Sign In
```tsx
const { error } = await signIn(email, password);
```

### Sign In with Google
```tsx
const { error } = await signInWithGoogle();
```

### Sign Out
```tsx
await signOut();
```

### Update Profile
```tsx
const { error } = await updateProfile({ full_name: 'New Name' });
```

## 🎨 Design System

### Colors
- **Primary**: Blue (`from-blue-400 to-blue-600`)
- **Success**: Green (`from-green-400 to-green-600`)
- **Warning**: Orange (`from-orange-400 to-orange-600`)
- **Danger**: Red (`from-red-400 to-red-600`)
- **Info**: Purple (`from-purple-400 to-purple-600`)

### Typography
- **Heading**: `text-3xl font-bold text-slate-800`
- **Subheading**: `text-xl font-semibold text-slate-700`
- **Body**: `text-sm text-slate-600`
- **Caption**: `text-xs text-slate-500`

### Buttons
```tsx
// Primary button
<button className="px-6 py-3 bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-xl font-semibold hover:from-blue-500 hover:to-blue-700 transition-all shadow-md">
  Click Me
</button>

// Secondary button
<button className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold hover:border-blue-500">
  Cancel
</button>
```

### Cards
```tsx
<div className="bg-white rounded-2xl shadow-md p-6">
  {/* Content */}
</div>
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
# Or use different port
npm run dev -- --port 3000
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Check types
npm run typecheck

# Check linting
npm run lint
```

### Supabase Connection Issues
- Verify environment variables in `.env`
- Check Supabase project status
- Verify API keys are correct

## 📚 Learn More

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [React Router](https://reactrouter.com)
- [Vite Guide](https://vitejs.dev/guide/)

## 🆘 Need Help?

1. Check README.md for detailed setup
2. Check DEPLOYMENT.md for production deployment
3. Check PROJECT_SUMMARY.md for overview
4. Contact development team

## ✅ Checklist

Before starting development:
- [ ] Dependencies installed (`npm install`)
- [ ] Environment variables configured (`.env`)
- [ ] Supabase project created
- [ ] Database migrations applied
- [ ] Development server running (`npm run dev`)

Before deploying:
- [ ] All tests passing
- [ ] Build successful (`npm run build`)
- [ ] Environment variables set in hosting platform
- [ ] Backend APIs configured
- [ ] Storage buckets created
- [ ] RLS policies applied

## 🎉 You're Ready!

Your OCP Smart Hub is now ready for development. Start building amazing AI-powered features!
