import React, { useEffect } from 'react';
      import { getSupabase } from '../../services/supabase';
      import { AuthService } from '../../services/authService';
      import { useStore } from '../../store/useStore';

      export function SessionProvider({ children }: { children: React.ReactNode }) {
        const { setUser, setAuthLoading } = useStore();

        useEffect(() => {
          const supabase = getSupabase();
          
          if (!supabase) {
            // If Supabase credentials are not in environment variables,
            // we default to unauthenticated but clear the loading state
            // so mock login flows can run.
            setAuthLoading(false);
            return;
          }

          let isMounted = true;

          async function initializeSession() {
            try {
              const { data: { session } } = await supabase.auth.getSession();
              if (session?.user) {
                const profile = await AuthService.syncUserProfile(session.user);
                if (isMounted) {
                  setUser(profile);
                }
              } else {
                if (isMounted) {
                  setUser(null);
                }
              }
            } catch (err) {
              console.error('Session initialization error:', err);
            } finally {
              if (isMounted) {
                setAuthLoading(false);
              }
            }
          }

          initializeSession();

          const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (session?.user) {
              const profile = await AuthService.syncUserProfile(session.user);
              if (isMounted) {
                setUser(profile);
              }
            } else {
              if (isMounted) {
                setUser(null);
              }
            }
            if (isMounted) {
              setAuthLoading(false);
            }
          });

          return () => {
            isMounted = false;
            subscription.unsubscribe();
          };
        }, [setUser, setAuthLoading]);

        return <>{children}</>;
      }
