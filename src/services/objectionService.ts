import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

export interface ObjectionCategory {
    id: string;
    title: string;
    icon_name: string;
    color_hex: string;
    objections: Objection[];
}

export interface Objection {
    id: string;
    title: string;
    short_description: string;
    difficulty_level: string;
    ai_opening_script: string;
}

/**
 * Retry wrapper for database operations
 * Attempts operation up to 3 times before showing error toast
 */
async function retryOperation<T>(
    operation: () => Promise<T>,
    operationName: string,
    maxRetries: number = 3
): Promise<T> {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await operation();
        } catch (error) {
            lastError = error as Error;
            console.error(`${operationName} attempt ${attempt}/${maxRetries} failed:`, error);

            if (attempt < maxRetries) {
                // Wait before retry (exponential backoff)
                await new Promise(resolve => setTimeout(resolve, attempt * 500));
            }
        }
    }

    // All retries failed
    const errorMessage = `Failed to ${operationName.toLowerCase()} after ${maxRetries} attempts`;
    toast.error(errorMessage, {
        description: lastError?.message || 'Please try again later',
        duration: 5000,
    });

    throw new Error(errorMessage);
}

/**
 * Fetch all objection categories with their objections
 */
export async function fetchObjectionLibrary(): Promise<ObjectionCategory[]> {
    return retryOperation(async () => {
        const { data, error } = await supabase
            .from('objection_categories')
            .select(`
                id,
                title,
                icon_name,
                color_hex,
                objections (
                    id,
                    title,
                    short_description,
                    difficulty_level,
                    ai_opening_script,
                    display_order
                )
            `)
            .eq('is_active', true)
            .order('display_order');

        if (error) throw error;
        return data || [];
    }, 'Load objection library');
}

/**
 * Create a new practice session
 */
export async function createPracticeSession(
    negotiationId: string,
    userId: string,
    difficultyLevel: string,
    objectionIds: string[]
): Promise<string> {
    return retryOperation(async () => {
        // Create session
        const { data: session, error: sessionError } = await supabase
            .from('practice_sessions')
            .insert({
                negotiation_id: negotiationId,
                user_id: userId,
                difficulty_level: difficultyLevel,
                total_objections_count: objectionIds.length
            })
            .select()
            .single();

        if (sessionError) throw sessionError;

        // Link objections to session
        const objectionRecords = objectionIds.map((objId, index) => ({
            practice_session_id: session.id,
            objection_id: objId,
            sequence_order: index + 1
        }));

        const { error: objectionsError } = await supabase
            .from('practice_session_objections')
            .insert(objectionRecords);

        if (objectionsError) throw objectionsError;

        return session.id;
    }, 'Create practice session');
}

/**
 * Save a conversation message
 */
export async function saveConversationMessage(
    sessionId: string,
    objectionId: string | null,
    role: 'user' | 'ai' | 'system',
    content: string,
    objectionTitle?: string,
    isSeparator: boolean = false,
    metadata?: any
): Promise<void> {
    return retryOperation(async () => {
        let practiceSessionObjectionId = null;

        // If objectionId is provided, look up the practice_session_objection record
        if (objectionId) {
            const { data: psoData, error: psoError } = await supabase
                .from('practice_session_objections')
                .select('id')
                .eq('practice_session_id', sessionId)
                .eq('objection_id', objectionId)
                .single();

            if (psoError) throw psoError;
            practiceSessionObjectionId = psoData.id;
        }

        const { error } = await supabase
            .from('conversation_messages')
            .insert({
                practice_session_id: sessionId,
                practice_session_objection_id: practiceSessionObjectionId,
                message_role: role,
                message_content: content,
                objection_title: objectionTitle,
                is_separator: isSeparator,
                metadata: metadata,
                sequence_number: 0 // Will be auto-set by trigger
            });

        if (error) throw error;
    }, 'Save message');
}

/**
 * Update practice session status
 */
export async function updatePracticeSessionStatus(
    sessionId: string,
    status: 'completed' | 'abandoned',
    completedCount: number,
    totalExchanges: number
): Promise<void> {
    return retryOperation(async () => {
        const { error } = await supabase
            .from('practice_sessions')
            .update({
                status,
                completed_at: new Date().toISOString(),
                completed_objections_count: completedCount,
                total_exchanges_count: totalExchanges
            })
            .eq('id', sessionId);

        if (error) throw error;
    }, 'Update session status');
}

/**
 * Update objection status within a practice session
 */
export async function updateObjectionStatus(
    sessionId: string,
    objectionId: string,
    status: 'in_progress' | 'completed',
    exchangeCount: number
): Promise<void> {
    return retryOperation(async () => {
        const updateData: any = {
            status,
            exchange_count: exchangeCount
        };

        if (status === 'in_progress') {
            updateData.started_at = new Date().toISOString();
        } else if (status === 'completed') {
            updateData.completed_at = new Date().toISOString();
        }

        const { error } = await supabase
            .from('practice_session_objections')
            .update(updateData)
            .eq('practice_session_id', sessionId)
            .eq('objection_id', objectionId);

        if (error) throw error;
    }, 'Update objection status');
}
