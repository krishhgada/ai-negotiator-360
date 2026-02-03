import { supabase } from '../lib/supabase';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI((import.meta as any).env.VITE_GEMINI_API_KEY);

export interface Technique {
    id: string;
    name: string;
    description: string;
    whenToUse: string;
    category: string;
}

export interface UserStrength {
    skill: string;
    type: 'soft' | 'hard';
}

/**
 * Fetch active negotiation techniques from database
 */
export async function fetchNegotiationTechniques(): Promise<Technique[]> {
    const { data, error } = await supabase
        .from('negotiation_techniques')
        .select('id, name, description, when_to_use, category')
        .eq('is_active', true)
        .order('display_order');

    if (error) {
        console.error('Error fetching techniques:', error);
        return [];
    }

    return (data || []).map(tech => ({
        id: tech.id,
        name: tech.name,
        description: tech.description,
        whenToUse: tech.when_to_use,
        category: tech.category
    }));
}

/**
 * Fetch user strengths from resume_skills in negotiations table
 */
export async function fetchUserStrengths(negotiationId: string): Promise<UserStrength[]> {
    const { data, error } = await supabase
        .from('negotiations')
        .select('resume_skills')
        .eq('id', negotiationId)
        .single();

    if (error || !data?.resume_skills) {
        console.error('Error fetching strengths:', error);
        return [];
    }

    const skills = data.resume_skills as { soft?: string[]; hard?: string[] };
    const strengths: UserStrength[] = [];

    // Prioritize soft skills for negotiation context
    if (skills.soft) {
        skills.soft.slice(0, 3).forEach(skill => {
            strengths.push({ skill, type: 'soft' });
        });
    }

    // Add hard skills to fill up to 5 total
    if (skills.hard && strengths.length < 5) {
        const remaining = 5 - strengths.length;
        skills.hard.slice(0, remaining).forEach(skill => {
            strengths.push({ skill, type: 'hard' });
        });
    }

    return strengths.slice(0, 5);
}

/**
 * Generate tactical tips using Gemini API based on recruiter's response
 */
export async function generateTacticalTips(
    recruiterMessage: string,
    userStrengths: UserStrength[],
    objectionType: string
): Promise<string[]> {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const strengthsList = userStrengths.map(s => s.skill).join(', ');

        const prompt = `You are a professional negotiation coach helping a candidate respond to a recruiter's objection.

Recruiter's Response: "${recruiterMessage}"
Objection Type: ${objectionType}
Candidate's Key Strengths: ${strengthsList}

Provide 2-3 concise, actionable tactical tips for how the candidate should respond. Each tip should be:
- One sentence maximum
- Specific to this situation
- Leverage the candidate's strengths when relevant
- Focus on negotiation strategy, not generic advice

Format as a simple list with no numbering or bullets, just one tip per line.`;

        const result = await model.generateContent(prompt);
        const response = result.response.text();

        // Parse response into array of tips
        const tips = response
            .split('\n')
            .filter(line => line.trim().length > 0)
            .map(line => line.replace(/^[-•*]\s*/, '').trim())
            .slice(0, 3);

        return tips;
    } catch (error) {
        console.error('Error generating tactical tips:', error);
        return ['Focus on demonstrating value through specific examples', 'Ask clarifying questions to understand their concerns better', 'Remain confident and professional in your response'];
    }
}
