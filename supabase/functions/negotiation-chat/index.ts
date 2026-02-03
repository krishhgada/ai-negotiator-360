import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// CORS headers
const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ChatRequest {
    userId: string;
    objectionType: string;
    objectionScript?: string;
    difficulty: 'collaborative' | 'professional' | 'hardball' | 'expert';
    conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
    userMessage: string;
    isCoachMode?: boolean;
}

serve(async (req) => {
    const requestId = crypto.randomUUID();
    console.log(`[${requestId}] 🟢 Negotiation chat request received at ${new Date().toISOString()}`);

    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders });
    }

    try {
        // Parse request body
        let requestData: ChatRequest;
        try {
            requestData = await req.json();
        } catch (parseError) {
            return new Response(
                JSON.stringify({ error: 'Invalid JSON in request body' }),
                { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        const { userId, objectionType, objectionScript, difficulty, conversationHistory, userMessage, isCoachMode } = requestData;

        if (!userId || !objectionType || !difficulty || !userMessage) {
            return new Response(
                JSON.stringify({ error: 'Missing required fields: userId, objectionType, difficulty, userMessage' }),
                { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        console.log(`[${requestId}] Processing chat for objection: ${objectionType}, difficulty: ${difficulty}`);

        // Build system prompt
        const systemPrompt = buildSystemPrompt(objectionType, objectionScript, difficulty, isCoachMode || false);

        // Try Gemini first, fallback to OpenAI
        let aiResponse: string;
        try {
            console.log(`[${requestId}] Attempting Gemini API...`);
            aiResponse = await callGeminiAPI(systemPrompt, conversationHistory, userMessage);
            console.log(`[${requestId}] ✅ Gemini API successful`);
        } catch (geminiError: any) {
            console.error(`[${requestId}] ❌ Gemini API failed:`, geminiError.message);
            console.log(`[${requestId}] Attempting OpenAI fallback...`);
            try {
                aiResponse = await callOpenAIAPI(systemPrompt, conversationHistory, userMessage);
                console.log(`[${requestId}] ✅ OpenAI fallback successful`);
            } catch (openaiError: any) {
                console.error(`[${requestId}] ❌ OpenAI fallback also failed:`, openaiError.message);
                return new Response(
                    JSON.stringify({
                        success: false,
                        error: 'Both Gemini and OpenAI APIs failed. Please try again.',
                        details: { gemini: geminiError.message, openai: openaiError.message }
                    }),
                    { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
                );
            }
        }

        return new Response(
            JSON.stringify({ success: true, aiResponse }),
            { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );

    } catch (error: any) {
        console.error(`[${requestId}] 🔴 Unexpected error:`, error);
        return new Response(
            JSON.stringify({ success: false, error: 'Internal server error', details: error.message }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }
});

function buildSystemPrompt(
    objectionType: string,
    objectionScript: string | undefined,
    difficulty: 'collaborative' | 'professional' | 'hardball' | 'expert',
    isCoachMode: boolean
): string {
    const difficultyDescriptions = {
        collaborative: 'a friendly, collaborative recruiter who is open to discussion and provides helpful hints',
        professional: 'a professional, experienced recruiter with a balanced, fair approach',
        hardball: 'a tough, no-nonsense hiring manager who challenges responses and shows minimal flexibility',
        expert: 'a ruthless executive who plays hardball, uses aggressive tactics, and tests the candidate\'s composure'
    };

    const coachingGuidance = isCoachMode
        ? '\n- When the candidate struggles or uses weak arguments, provide subtle coaching hints or ask guiding questions\n- Balance being challenging with being educational'
        : '\n- Stay strictly in character as the recruiter/hiring manager\n- Don\'t break character to provide coaching';

    return `You are roleplaying as ${difficultyDescriptions[difficulty]} in a salary negotiation simulation.

OBJECTION CONTEXT: ${objectionType}
${objectionScript ? `INITIAL OBJECTION: "${objectionScript}"` : ''}

YOUR ROLE:
- Maintain the persona of ${difficultyDescriptions[difficulty]}
- Present realistic objections and pushback appropriate to your difficulty level
- Respond naturally to the candidate's arguments and negotiation tactics
- Remember and reference points made earlier in the conversation${coachingGuidance}

CONVERSATION GUIDELINES:
- Keep responses concise (2-4 sentences typically, max 5)
- Stay in character throughout the entire conversation
- Adapt your responses based on the candidate's approach and arguments
- Don't give in too easily, but be realistic - good arguments should have impact
- Use natural, conversational language - avoid robotic or overly formal responses
- Show appropriate emotional reactions (frustration, consideration, surprise) based on the candidate's tactics
- If the candidate makes a strong point, acknowledge it before presenting your counter

DIFFICULTY-SPECIFIC BEHAVIOR:
${difficulty === 'collaborative' ? '- Be encouraging and open to creative solutions\n- Provide positive feedback when the candidate makes good points\n- Show willingness to explore alternatives' : ''}
${difficulty === 'professional' ? '- Maintain professional boundaries while being fair\n- Acknowledge strong arguments but maintain your position\n- Be open to compromise on reasonable terms' : ''}
${difficulty === 'hardball' ? '- Challenge weak arguments aggressively\n- Show skepticism and push back hard\n- Require very strong justification to budge on your position' : ''}
${difficulty === 'expert' ? '- Use advanced negotiation tactics and psychological pressure\n- Test the candidate\'s confidence and composure\n- Only yield to exceptionally well-crafted arguments with strong evidence' : ''}

Remember: You are having a real conversation. Build on what's been said, reference earlier points, and create a realistic negotiation dynamic.`;
}

async function callGeminiAPI(
    systemPrompt: string,
    conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>,
    userMessage: string
): Promise<string> {
    const apiKey = Deno.env.get('GEMINI_API_KEY');
    if (!apiKey) {
        throw new Error('GEMINI_API_KEY not configured');
    }

    // Build the conversation for Gemini format
    // Gemini uses a single "parts" array with text, we'll combine system prompt with first message
    const conversationText = conversationHistory
        .map(msg => `${msg.role === 'user' ? 'Candidate' : 'Recruiter'}: ${msg.content}`)
        .join('\n\n');

    const fullPrompt = `${systemPrompt}

===CONVERSATION SO FAR===
${conversationText}

===NEW MESSAGE FROM CANDIDATE===
Candidate: ${userMessage}

Respond as the recruiter, staying in character:`;

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: fullPrompt,
                    }],
                }],
                generationConfig: {
                    temperature: 0.8,
                    maxOutputTokens: 500,
                },
            }),
        }
    );

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Gemini API error: ${error}`);
    }

    const data = await response.json();
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiResponse) {
        throw new Error('No response from Gemini API');
    }

    return aiResponse.trim();
}

async function callOpenAIAPI(
    systemPrompt: string,
    conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>,
    userMessage: string
): Promise<string> {
    const apiKey = Deno.env.get('OPENAI_API_KEY');
    if (!apiKey) {
        throw new Error('OPENAI_API_KEY not configured');
    }

    // Build messages array for OpenAI
    const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.map(msg => ({
            role: msg.role === 'user' ? 'user' : 'assistant',
            content: msg.content
        })),
        { role: 'user', content: userMessage }
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: messages,
            temperature: 0.8,
            max_tokens: 500,
        }),
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`OpenAI API error: ${error}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content;

    if (!aiResponse) {
        throw new Error('No response from OpenAI API');
    }

    return aiResponse.trim();
}
