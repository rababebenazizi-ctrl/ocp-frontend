import { AuthProvider } from './context/AuthContext';
import { ChatProvider } from './context/ChatContext';
import { ThemeProvider } from './context/ThemeContext';
import AppRouter from './router/AppRouter';

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <ChatProvider>
          <AppRouter />
        </ChatProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
