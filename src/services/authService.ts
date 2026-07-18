import { getSupabase } from './supabase';
import { UserProfile } from '../types';

export class AuthService {
  /**
   * Triggers the Google OAuth flow.
   * Uses popup mode for cross-origin iframe compatibility within Google AI Studio preview.
   */
  public static async signInWithGoogle(redirectTo: string): Promise<{ url?: string; error?: any }> {
    const supabase = getSupabase();
    if (!supabase) {
      return { error: new Error('Supabase URL and Anon Key are not configured in environment variables.') };
    }

    try {
      // In cross-origin iframe environments, standard top-level redirects are blocked or problematic.
      // We leverage skipBrowserRedirect to obtain the authorization URL, which we can open in a clean popup.
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          queryParams: {
            access_type: 'offline',
            prompt: 'select_account',
          },
          skipBrowserRedirect: true,
        },
      });

      if (error) {
        return { error };
      }

      return { url: data?.url };
    } catch (err: any) {
      return { error: err };
    }
  }

  /**
   * Logs out the user from Supabase and clears local sessions.
   */
  public static async signOut(): Promise<{ error?: any }> {
    const supabase = getSupabase();
    if (!supabase) {
      return {};
    }

    try {
      const { error } = await supabase.auth.signOut();
      return { error };
    } catch (err: any) {
      return { error: err };
    }
  }

  /**
   * Retrieves the current session user.
   */
  public static async getCurrentUser() {
    const supabase = getSupabase();
    if (!supabase) return null;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      return user;
    } catch {
      return null;
    }
  }

  /**
   * Syncs user details with the "profiles" table in Supabase.
   * If the profile doesn't exist, it creates one.
   * Falls back gracefully if the table is not set up yet or is inaccessible.
   */
  public static async syncUserProfile(supabaseUser: any): Promise<UserProfile> {
    const supabase = getSupabase();
    const fallbackProfile: UserProfile = {
      id: supabaseUser.id,
      email: supabaseUser.email || '',
      name: supabaseUser.user_metadata?.full_name || supabaseUser.user_metadata?.name || 'User',
      avatarUrl: supabaseUser.user_metadata?.avatar_url || supabaseUser.user_metadata?.picture || `https://api.dicebear.com/7.x/bottts/svg?seed=${supabaseUser.id}`,
      role: 'Engineer',
    };

    if (!supabase) {
      return fallbackProfile;
    }

    try {
      // 1. Fetch existing profile from "profiles" table
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', supabaseUser.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        // PGRST116 indicates no row found, which is expected for first-time login.
        // Other errors might mean the profiles table does not exist or has rules blocking access.
        console.warn('Could not query profiles table, falling back to local user profile.', error.message);
        return fallbackProfile;
      }

      if (data) {
        return {
          id: data.id,
          email: data.email,
          name: data.full_name,
          avatarUrl: data.avatar_url,
          role: 'Staff Engineer', // Custom visual tier for registered users
        };
      }

      // 2. Profile does not exist, create a new profile row
      const newProfile = {
        id: supabaseUser.id,
        email: supabaseUser.email,
        full_name: fallbackProfile.name,
        avatar_url: fallbackProfile.avatarUrl,
        provider: supabaseUser.app_metadata?.provider || 'google',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { data: insertedData, error: insertError } = await supabase
        .from('profiles')
        .insert([newProfile])
        .select()
        .single();

      if (insertError) {
        console.warn('Failed to insert user profile in Supabase table. Operating in local-only fallback.', insertError.message);
        return fallbackProfile;
      }

      return {
        id: insertedData.id,
        email: insertedData.email,
        name: insertedData.full_name,
        avatarUrl: insertedData.avatar_url,
        role: 'Staff Engineer',
      };
    } catch (err: any) {
      console.warn('Profile synchronization error:', err.message || err);
      return fallbackProfile;
    }
  }
}
