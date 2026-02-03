import { supabase } from './supabase';

interface ProcessJobDescriptionParams {
    negotiationId: string;
    userId: string;
    fileUrl?: string;
    fileName?: string;
    text?: string;
}

export const jobDescriptionService = {
    async processJobDescription(params: ProcessJobDescriptionParams) {
        try {
            const { data, error } = await supabase.functions.invoke('process-job-description', {
                body: params
            });

            if (error) {
                console.error('Job description processing error:', error);
                throw error;
            }

            return data;
        } catch (error) {
            console.error('Job description service error:', error);
            throw error;
        }
    }
};
