import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, Profile } from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signInWithGoogle: () => Promise<{ error: Error | null }>;
  signInWithOTP: (email: string) => Promise<{ error: Error | null }>;
  verifyOTP: (email: string, token: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<{ error: Error | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: Error | null }>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching profile:', error);
      return null;
    }
    return data;
  };

  const refreshProfile = async () => {
    if (user) {
      const profileData = await fetchProfile(user.id);
      setProfile(profileData);
    }
  };

  const startSession = async (userId: string) => {
    const { data, error } = await supabase
      .from('user_sessions')
      .insert({
        user_id: userId,
        session_start: new Date().toISOString(),
      })
      .select()
      .single();

    if (!error && data) {
      setCurrentSessionId(data.id);
    }
  };

  const endSession = async () => {
    if (currentSessionId) {
      await supabase
        .from('user_sessions')
        .update({
          session_end: new Date().toISOString(),
        })
        .eq('id', currentSessionId);
      setCurrentSessionId(null);
    }
  };

  useEffect(() => {
    let profileChannel: ReturnType<typeof supabase.channel> | null = null;

    supabase.auth.getSession().then(({ data: { session } }) => {
      (async () => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          let profileData = await fetchProfile(session.user.id);

          if (!profileData) {
            const { error: createError } = await supabase
              .from('profiles')
              .insert({
                id: session.user.id,
                email: session.user.email,
                full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || '',
                access_status: 'approved',
                access_requested_at: new Date().toISOString(),
                access_approved_at: new Date().toISOString(),
                access_approved_by: session.user.id,
              });

            if (!createError) {
              profileData = await fetchProfile(session.user.id);
            }
          }

          setProfile(profileData);
          await startSession(session.user.id);

          profileChannel = supabase
            .channel(`profile-changes-${session.user.id}`)
            .on(
              'postgres_changes',
              {
                event: 'UPDATE',
                schema: 'public',
                table: 'profiles',
                filter: `id=eq.${session.user.id}`
              },
              (payload) => {
                setProfile(payload.new as Profile);
              }
            )
            .subscribe();
        }
        setLoading(false);
      })();
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      (async () => {
        if (_event === 'SIGNED_OUT') {
          if (profileChannel) {
            supabase.removeChannel(profileChannel);
            profileChannel = null;
          }
          setUser(null);
          setProfile(null);
          setSession(null);
          setCurrentSessionId(null);
        }
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          let profileData = await fetchProfile(session.user.id);

          if (!profileData && _event === 'SIGNED_IN') {
            const { error: createError } = await supabase
              .from('profiles')
              .insert({
                id: session.user.id,
                email: session.user.email,
                full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || '',
                access_status: 'approved',
                access_requested_at: new Date().toISOString(),
                access_approved_at: new Date().toISOString(),
                access_approved_by: session.user.id,
              });

            if (!createError) {
              profileData = await fetchProfile(session.user.id);
            }
          }

          setProfile(profileData);
          if (_event === 'SIGNED_IN') {
            await startSession(session.user.id);

            if (profileChannel) {
              supabase.removeChannel(profileChannel);
            }

            profileChannel = supabase
              .channel(`profile-changes-${session.user.id}`)
              .on(
                'postgres_changes',
                {
                  event: 'UPDATE',
                  schema: 'public',
                  table: 'profiles',
                  filter: `id=eq.${session.user.id}`
                },
                (payload) => {
                  setProfile(payload.new as Profile);
                }
              )
              .subscribe();
          }
        } else if (_event !== 'SIGNED_OUT') {
          setProfile(null);
        }
      })();
    });

    return () => {
      subscription.unsubscribe();
      if (profileChannel) {
        supabase.removeChannel(profileChannel);
      }
    };
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (error) {
        if (error.message.includes('User already registered')) {
          return { error: new Error('Ce compte existe déjà. Veuillez vous connecter ou utiliser un autre email.') };
        }
        return { error };
      }

      // Create profile manually if user was created
      if (data.user) {
        // Wait a moment to ensure auth user is fully created
        await new Promise(resolve => setTimeout(resolve, 500));

        // Check if profile already exists
        const { data: existingProfile } = await supabase
          .from('profiles')
          .select('id')
          .eq('id', data.user.id)
          .maybeSingle();

        // Only create if it doesn't exist
        if (!existingProfile) {
          const { error: profileError } = await supabase
            .from('profiles')
            .insert({
              id: data.user.id,
              email: data.user.email,
              full_name: fullName,
              access_status: 'approved',
              access_requested_at: new Date().toISOString(),
              access_approved_at: new Date().toISOString(),
              access_approved_by: data.user.id,
            });

          if (profileError) {
            console.error('Error creating profile:', profileError);
            // Don't fail the signup if profile creation fails
            // The profile can be created later
          }
        }
      }

      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      return { error };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signInWithGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });
      return { error };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signInWithOTP = async (email: string) => {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: false,
        },
      });
      return { error };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const verifyOTP = async (email: string, token: string) => {
    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: 'email',
      });
      return { error };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signOut = async () => {
    if (currentSessionId) {
      try {
        await supabase
          .from('user_sessions')
          .update({
            session_end: new Date().toISOString(),
          })
          .eq('id', currentSessionId);
      } catch (error) {
        console.error('Error ending session:', error);
      }
      setCurrentSessionId(null);
    }

    await supabase.auth.signOut();

    setUser(null);
    setProfile(null);
    setSession(null);
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: new Error('No user logged in') };

    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', user.id)
        .select()
        .single();

      if (!error && data) {
        setProfile(data);
      }

      return { error };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const updatePassword = async (newPassword: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        return { error: new Error('Aucune session active. Veuillez vous reconnecter.') };
      }

      const { data, error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        if (error.message.includes('New password should be different')) {
          return { error: new Error('Le nouveau mot de passe doit être différent de l\'ancien.') };
        }
        if (error.message.includes('Auth session missing')) {
          return { error: new Error('Session expirée. Veuillez vous reconnecter.') };
        }
        return { error: new Error(`Erreur: ${error.message}`) };
      }

      if (!data.user) {
        return { error: new Error('Erreur lors de la mise à jour du mot de passe.') };
      }

      return { error: null };
    } catch (error) {
      return { error: new Error(`Une erreur inattendue s'est produite: ${error instanceof Error ? error.message : 'Erreur inconnue'}`) };
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      return { error };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const value = {
    user,
    profile,
    session,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    signInWithOTP,
    verifyOTP,
    signOut,
    updateProfile,
    updatePassword,
    resetPassword,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
