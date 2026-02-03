import { supabase } from './supabase';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  job_title: string | null;
  company: string | null;
  industry: string | null;
  experience: string | null;
  current_salary: string | null;
  auth_provider: string;
  created_at: string;
  updated_at: string;
}

export interface UpdateProfileData {
  full_name?: string;
  avatar_url?: string;
  job_title?: string;
  company?: string;
  industry?: string;
  experience?: string;
  current_salary?: string;
}

export const profileService = {
  async fetchUserProfile(userId: string): Promise<{ data: UserProfile | null; error: any }> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    return { data, error };
  },

  async updateProfile(userId: string, updates: UpdateProfileData): Promise<{ data: UserProfile | null; error: any }> {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    return { data, error };
  },

  getInitials(fullName: string | null | undefined): string {
    if (!fullName) return '??';

    const names = fullName.trim().split(' ');
    if (names.length === 1) {
      return names[0].substring(0, 2).toUpperCase();
    }

    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  },

  getFirstName(fullName: string | null | undefined): string {
    if (!fullName) return 'User';

    const names = fullName.trim().split(' ');
    return names[0];
  },

  isProfileComplete(profile: UserProfile | null): boolean {
    if (!profile) return false;

    const requiredFields = [
      profile.full_name,
      profile.job_title,
      profile.company,
      profile.industry,
      profile.experience
    ];

    return requiredFields.every(field => field && field.trim().length > 0);
  },

  async ensureProfileExists(userId: string, email: string, fullName?: string, provider: string = 'email'): Promise<{ data: UserProfile | null; error: any }> {
    const { data: existing, error: fetchError } = await this.fetchUserProfile(userId);

    if (existing) {
      return { data: existing, error: null };
    }

    const { data, error } = await supabase
      .from('profiles')
      .insert({
        id: userId,
        email: email,
        full_name: fullName || null,
        auth_provider: provider
      })
      .select()
      .single();

    return { data, error };
  }
};
