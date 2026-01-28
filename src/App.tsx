import { AuthProvider } from './context/AuthContext';
import { ChatProvider } from './context/ChatContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import AppRouter from './router/AppRouter';

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <ThemeProvider>
          <ChatProvider>
            <AppRouter />
          </ChatProvider>
        </ThemeProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
