import { supabase } from './supabase';

export interface SkillsData {
  technical: string[];
  soft: string[];
  certifications: string[];
  languages: string[];
  tools: string[];
}

export interface Negotiation {
  id: string;
  user_id: string;
  title: string;
  company: string;
  status: 'draft' | 'In Progress' | 'Completed';
  last_screen: string | null;
  job_offer_data: any;
  special_circumstances_data: any;
  resume_file_url?: string | null;
  job_desc_file_url?: string | null;
  resume_text?: string | null;
  job_desc_text?: string | null;
  resume_skills?: SkillsData | null;
  job_required_skills?: SkillsData | null;
  created_at: string;
  updated_at: string;
}

export interface CreateNegotiationData {
  title: string;
  company: string;
  status?: 'draft' | 'In Progress' | 'Completed';
  last_screen?: string;
  job_offer_data?: any;
  special_circumstances_data?: any;
  resume_file_url?: string;
  job_desc_file_url?: string;
  resume_text?: string;
  job_desc_text?: string;
  resume_skills?: SkillsData;
  job_required_skills?: SkillsData;
}

export interface UpdateNegotiationData {
  title?: string;
  company?: string;
  status?: 'draft' | 'In Progress' | 'Completed';
  last_screen?: string;
  job_offer_data?: any;
  special_circumstances_data?: any;
  resume_file_url?: string;
  job_desc_file_url?: string;
  resume_text?: string;
  job_desc_text?: string;
  resume_skills?: SkillsData;
  job_required_skills?: SkillsData;
}

export const negotiationsService = {
  async fetchUserNegotiations(userId: string): Promise<{ data: Negotiation[] | null; error: any }> {
    const { data, error } = await supabase
      .from('negotiations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    return { data, error };
  },

  async createNegotiation(userId: string, negotiationData: CreateNegotiationData): Promise<{ data: Negotiation | null; error: any }> {
    const { data, error } = await supabase
      .from('negotiations')
      .insert({
        user_id: userId,
        ...negotiationData,
      })
      .select()
      .single();

    return { data, error };
  },

  async updateNegotiation(negotiationId: string, updates: UpdateNegotiationData): Promise<{ data: Negotiation | null; error: any }> {
    const { data, error } = await supabase
      .from('negotiations')
      .update(updates)
      .eq('id', negotiationId)
      .select()
      .single();

    return { data, error };
  },

  async deleteNegotiation(negotiationId: string): Promise<{ error: any }> {
    const { error } = await supabase
      .from('negotiations')
      .delete()
      .eq('id', negotiationId);

    return { error };
  },

  async getNegotiationById(negotiationId: string): Promise<{ data: Negotiation | null; error: any }> {
    const { data, error } = await supabase
      .from('negotiations')
      .select('*')
      .eq('id', negotiationId)
      .maybeSingle();

    return { data, error };
  },

  determineStatus(jobOfferData: any, specialCircumstancesData: any): 'draft' | 'In Progress' {
    if (!jobOfferData) return 'draft';

    const hasRequiredJobOfferFields =
      jobOfferData.companyName &&
      jobOfferData.jobTitle &&
      jobOfferData.industry &&
      jobOfferData.experienceLevel &&
      jobOfferData.baseSalary;

    if (!hasRequiredJobOfferFields) return 'draft';

    if (specialCircumstancesData) {
      return 'In Progress';
    }

    return 'draft';
  }
};
