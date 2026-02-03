import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { Buffer } from 'node:buffer';

// CORS headers
const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// PDF parsing
import pdfParse from 'npm:pdf-parse@1.1.1';
import mammoth from 'npm:mammoth@1.6.0';

interface ProcessRequest {
    negotiationId: string;
    userId: string;
    fileUrl?: string;
    fileName?: string;
    text?: string;
}

interface JobSkills {
    technical: string[];
    soft: string[];
    certifications: string[];
    languages: string[];
    tools: string[];
    experience: string[];
    education: string[];
}

serve(async (req) => {
    const requestId = crypto.randomUUID();
    console.log(`[${requestId}] 🟢 Job Description Processing - Request received at ${new Date().toISOString()}`);

    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders });
    }

    try {
        // Parse request body
        let requestData: ProcessRequest;
        try {
            requestData = await req.json();
        } catch (parseError) {
            return new Response(
                JSON.stringify({ error: 'Invalid JSON in request body' }),
                { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        const { negotiationId, userId, fileUrl, fileName, text } = requestData;

        if (!negotiationId || !userId) {
            return new Response(
                JSON.stringify({ error: 'Missing required fields: negotiationId, userId' }),
                { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        if (!fileUrl && !text) {
            return new Response(
                JSON.stringify({ error: 'Either fileUrl or text must be provided' }),
                { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        // Initialize Supabase client
        const supabaseUrl = Deno.env.get('SUPABASE_URL') || Deno.env.get('SUPABASE_PROJECT_URL') || '';
        const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

        if (!supabaseUrl || !supabaseServiceKey) {
            console.error(`[${requestId}] 🔴 Supabase configuration missing`);
            return new Response(
                JSON.stringify({ error: 'Supabase configuration missing' }),
                { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        const supabase = createClient(supabaseUrl, supabaseServiceKey);

        let extractedText = '';
        let skills: JobSkills | null = null;

        // 1. Extract text from file or use provided text
        try {
            if (fileUrl) {
                console.log(`[${requestId}] Downloading job description from: ${fileUrl}`);

                // Download file from storage
                let filePath = fileUrl;
                if (fileUrl.includes('/storage/v1/object/public/negotiation-documents/')) {
                    filePath = fileUrl.split('/storage/v1/object/public/negotiation-documents/')[1];
                }

                const { data: fileData, error: downloadError } = await supabase.storage
                    .from('negotiation-documents')
                    .download(filePath);

                if (downloadError) {
                    throw new Error(`File download failed: ${downloadError.message}`);
                }

                // Convert to buffer
                const arrayBuffer = await fileData.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);

                // Determine file type and extract text
                const fileExtension = (fileName || fileUrl).toLowerCase().split('.').pop();

                if (fileExtension === 'pdf') {
                    const pdfData = await pdfParse(buffer);
                    extractedText = pdfData.text;
                } else if (fileExtension === 'docx') {
                    const result = await mammoth.extractRawText({ buffer });
                    extractedText = result.value;
                } else if (fileExtension === 'txt') {
                    extractedText = buffer.toString('utf-8');
                } else if (fileExtension === 'doc') {
                    throw new Error('DOC files are not supported. Please convert to DOCX or PDF.');
                } else {
                    throw new Error(`Unsupported file type: ${fileExtension}`);
                }

                console.log(`[${requestId}] ✅ Text extracted (${extractedText.length} characters)`);
            } else if (text) {
                extractedText = text;
                console.log(`[${requestId}] ✅ Using provided text (${extractedText.length} characters)`);
            }
        } catch (error: any) {
            console.error(`[${requestId}] 🔴 Text extraction failed:`, error.message);
            // Continue to save what we have
        }

        // 2. Extract required skills using AI
        if (extractedText) {
            try {
                const aiProvider = Deno.env.get('AI_PROVIDER') || 'openai';
                console.log(`[${requestId}] 🤖 Using AI provider: ${aiProvider}`);
                console.log(`[${requestId}] 📝 Text length for AI: ${extractedText.length} characters`);

                const prompt = buildJobDescriptionExtractionPrompt(extractedText);

                let aiResponse = '';

                if (aiProvider === 'openai') {
                    const apiKey = Deno.env.get('OPENAI_API_KEY');
                    if (!apiKey) throw new Error('OpenAI API key not configured');

                    const response = await fetch('https://api.openai.com/v1/chat/completions', {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${apiKey}`,
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            model: 'gpt-4o-mini',
                            messages: [
                                {
                                    role: 'system',
                                    content: 'You are an expert HR recruiter and talent acquisition specialist with deep expertise across all industries. You excel at analyzing job descriptions and identifying required qualifications, skills, and competencies regardless of field, level, or sector. You always return valid JSON with no additional commentary.'
                                },
                                {
                                    role: 'user',
                                    content: prompt
                                }
                            ],
                            temperature: 0.1,
                            response_format: { type: 'json_object' },
                        }),
                    });

                    const data = await response.json();
                    console.log(`[${requestId}] 📥 OpenAI Response:`, JSON.stringify(data, null, 2));
                    if (data.choices && data.choices[0] && data.choices[0].message) {
                        aiResponse = data.choices[0].message.content;
                        console.log(`[${requestId}] ✅ OpenAI response: ${aiResponse.substring(0, 200)}...`);
                    } else {
                        throw new Error('Invalid OpenAI API response');
                    }
                } else if (aiProvider === 'gemini') {
                    const apiKey = Deno.env.get('GEMINI_API_KEY');
                    if (!apiKey) throw new Error('Gemini API key not configured');

                    const response = await fetch(
                        `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
                        {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                contents: [{ parts: [{ text: prompt }] }],
                                generationConfig: {
                                    temperature: 0.1,
                                },
                            }),
                        }
                    );

                    const data = await response.json();
                    console.log(`[${requestId}] 🔍 Gemini API Response:`, JSON.stringify(data, null, 2));

                    if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
                        aiResponse = data.candidates[0].content.parts[0].text;
                        console.log(`[${requestId}] ✅ Gemini response: ${aiResponse.substring(0, 200)}...`);
                    } else if (data.error) {
                        throw new Error(`Gemini API error: ${data.error.message || JSON.stringify(data.error)}`);
                    } else {
                        console.error(`[${requestId}] 🔴 Unexpected Gemini response structure:`, JSON.stringify(data));
                        throw new Error(`Invalid Gemini API response: ${JSON.stringify(data)}`);
                    }
                }

                // Parse AI response
                console.log(`[${requestId}] 🔍 Parsing AI response for JSON...`);
                skills = parseJobSkillsJSON(aiResponse);
                console.log(`[${requestId}] ✅ Extracted skills across ${Object.keys(skills).length} categories`);
            } catch (error: any) {
                console.error(`[${requestId}] 🔴 AI extraction failed:`, error.message);
                console.error(`[${requestId}] 🔴 Error stack:`, error.stack);
                // Continue to save what we have
            }
        }

        // 3. Update negotiations table
        const updateData: any = {};

        if (fileUrl) {
            updateData.job_desc_file_url = fileUrl;
        }

        if (extractedText) {
            updateData.job_desc_text = extractedText;
        }

        if (skills) {
            updateData.job_required_skills = skills;
        }

        console.log(`[${requestId}] Updating negotiation with job description data`);

        const { error: updateError } = await supabase
            .from('negotiations')
            .update(updateData)
            .eq('id', negotiationId)
            .eq('user_id', userId);

        if (updateError) {
            console.error(`[${requestId}] 🔴 Database update failed:`, updateError);
            return new Response(
                JSON.stringify({ error: 'Failed to update negotiation', details: updateError.message }),
                { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        // 4. Return response
        if (skills) {
            return new Response(
                JSON.stringify({ success: true, skills }),
                { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        } else {
            return new Response(
                JSON.stringify({
                    success: true,
                    message: 'Job description saved but skill extraction failed',
                    text: extractedText ? 'Text extracted successfully' : 'No text extracted'
                }),
                { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }
    } catch (error: any) {
        console.error('Unexpected error:', error);
        return new Response(
            JSON.stringify({ error: 'Internal server error', details: error.message }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }
});

function buildJobDescriptionExtractionPrompt(jobDescriptionText: string): string {
    return `You are an expert HR recruiter and talent acquisition specialist with 20+ years of experience across ALL industries and sectors. You have deep expertise in analyzing job descriptions and identifying required qualifications across technology, healthcare, finance, education, manufacturing, retail, hospitality, legal, creative fields, trades, sciences, government, non-profit, and every other professional domain.

Your task is to analyze the provided job description and extract ALL requirements, qualifications, and preferences into clearly defined categories.

**ANALYSIS APPROACH:**

STEP 1: Identify the role context
- What is the job title and level (entry-level, mid-level, senior, executive, specialist)?
- What industry/sector is this role in?
- What is the primary function (technical, clinical, administrative, creative, operational, etc.)?
- Is this a generalist or specialist position?

STEP 2: Extract requirements comprehensively
- Read the ENTIRE job description carefully
- Identify both "required" AND "preferred" qualifications
- Look for skills mentioned in multiple sections (responsibilities, qualifications, nice-to-have, etc.)
- Pay attention to context clues about seniority and expertise level
- Note any specific tools, methodologies, or domain knowledge mentioned

**EXTRACTION CATEGORIES:**

1. **technical**: Domain-specific hard skills, specialized knowledge, and professional expertise required or preferred
   - IT/Software: Programming languages, frameworks, cloud platforms, databases, architectures, DevOps practices, security protocols
   - Healthcare: Medical procedures, clinical skills, diagnostic abilities, treatment protocols, patient care methodologies, medical specialties
   - Finance: Financial modeling, risk assessment, investment analysis, accounting principles, regulatory compliance (SOX, GAAP), financial instruments, treasury management
   - Engineering: CAD/CAM, system design, engineering analysis, FEA, technical calculations, quality control methodologies, product development
   - Manufacturing: Process optimization, lean manufacturing, six sigma, production planning, quality assurance, supply chain management
   - Legal: Legal research, case analysis, specific practice areas (litigation, corporate, IP, etc.), regulatory knowledge, contract drafting
   - Creative: Design principles, visual design, UX/UI design, typography, color theory, creative direction, production techniques
   - Trades: Electrical systems, plumbing, HVAC, carpentry, welding, building codes, safety protocols, equipment operation
   - Sciences: Laboratory techniques, research methodologies, analytical methods, experimental design, data analysis, scientific instrumentation
   - Education: Curriculum development, instructional design, pedagogical methods, assessment strategies, educational technology
   - Sales/Marketing: Sales methodologies, market analysis, brand strategy, digital marketing, SEO/SEM, campaign management, CRM strategies
   - Operations: Process improvement, logistics, inventory management, vendor management, operational excellence
   - Any other specialized technical or domain knowledge

2. **soft**: Interpersonal, behavioral, and professional competencies required or preferred
   - Communication (written, verbal, presentation, active listening, stakeholder communication, client-facing, public speaking, technical writing)
   - Leadership (team management, people development, mentoring, coaching, strategic thinking, vision-setting, change leadership, executive presence)
   - Collaboration (teamwork, cross-functional collaboration, partnership building, stakeholder engagement, conflict resolution, consensus building)
   - Problem-solving (analytical thinking, critical thinking, creative problem-solving, troubleshooting, root cause analysis, decision-making)
   - Organization (project management, time management, multitasking, prioritization, attention to detail, planning, deadline management)
   - Adaptability (learning agility, flexibility, resilience, change management, ambiguity tolerance, growth mindset)
   - Customer/Client focus (customer service, client relations, empathy, relationship management, customer satisfaction, service excellence)
   - Work attributes (self-motivation, initiative, proactivity, accountability, ownership, reliability, professionalism, work ethic, integrity)
   - Interpersonal skills (emotional intelligence, negotiation, persuasion, influence, diplomacy, cultural competency, inclusivity)
   - Business acumen (strategic thinking, commercial awareness, financial literacy, business judgment)

3. **certifications**: Required or preferred certifications, licenses, credentials, and professional designations
   - Professional certifications specific to the field (PMP, AWS Certified, CPA, CFA, CISSP, PE, LEED, Six Sigma, etc.)
   - Medical/Healthcare licenses and certifications (RN, MD, NP, PT, OT, ACLS, BLS, board certifications)
   - IT certifications (CompTIA, Cisco, Microsoft, Google Cloud, etc.)
   - Financial certifications (Series 7, Series 63, CFP, CMA, etc.)
   - Safety and compliance certifications (OSHA, ISO, HACCP, etc.)
   - Teaching certifications and credentials
   - Legal bar admissions and specializations
   - Trade licenses and certifications
   - Industry-specific credentials
   - Security clearances (Top Secret, Secret, Confidential, Public Trust)

4. **languages**: Required or preferred HUMAN/NATURAL LANGUAGES for communication
   - HUMAN LANGUAGES ONLY: English, Spanish, French, Mandarin, Arabic, Hindi, German, Portuguese, Japanese, Korean, Russian, Italian, etc.
   - Include proficiency requirements when specified (Native, Fluent, Professional, Business-level, Conversational, Basic, Bilingual, Multilingual)
   - Sign languages (ASL, BSL, etc.)
   
   **CRITICAL DETECTION RULE:**
   - If the job is clearly IT/Software-focused AND the "language" is a programming language (Python, Java, JavaScript, C++, SQL, R, Ruby, Go, Swift, Kotlin, TypeScript, C#, PHP, etc.) → categorize as **technical**, NOT here
   - For non-IT jobs, assume human languages unless explicitly stated as programming languages
   - Look for context: "Fluent in Python" (IT job) = technical; "Fluent in Spanish" = language
   - Section headers: "Programming Languages" = technical; "Language Requirements" = languages
   - When ambiguous → default to human language for non-IT roles

5. **tools**: Required or preferred software, platforms, applications, equipment, and systems
   - General business tools (Microsoft Office Suite, Google Workspace, Outlook, PowerPoint, Excel, Word, Teams, Slack, Zoom, email)
   - Industry-specific software and platforms:
     * IT: IDEs (VS Code, IntelliJ), Git, GitHub, GitLab, Jira, Confluence, CI/CD tools, monitoring tools
     * Healthcare: Epic, Cerner, Meditech, EMR/EHR systems, medical imaging software, diagnostic equipment
     * Finance: Bloomberg Terminal, FactSet, Morningstar, QuickBooks, SAP, Oracle Financials, trading platforms
     * Design: Adobe Creative Suite (Photoshop, Illustrator, InDesign), Figma, Sketch, InVision, AutoCAD, Revit, SolidWorks
     * Legal: Westlaw, LexisNexis, case management software, document management systems
     * Manufacturing: ERP systems, MES, CAM software, PLM systems
   - Data and analytics platforms (Excel, Tableau, Power BI, Looker, Google Analytics, SPSS, SAS, SQL databases)
   - Project management software (Jira, Asana, Monday.com, Trello, MS Project, Smartsheet)
   - CRM and sales tools (Salesforce, HubSpot, Dynamics, Marketo, Pardot)
   - Collaboration and communication tools (SharePoint, Dropbox, OneDrive, WebEx)
   - Operating systems (Windows, macOS, Linux, Unix)
   - Physical equipment, machinery, instruments, or specialized tools

6. **experience**: Required or preferred years of experience, types of experience, and career progression indicators
   - Years of experience required (e.g., "5+ years", "3-5 years", "10+ years")
   - Specific types of experience (e.g., "startup experience", "Fortune 500 experience", "agency experience", "client-facing experience")
   - Industry experience (e.g., "healthcare industry experience", "fintech experience", "B2B SaaS experience")
   - Functional experience (e.g., "management experience", "hands-on coding experience", "sales leadership experience")
   - Level indicators (e.g., "senior-level", "executive-level", "individual contributor", "people management")
   - Track record requirements (e.g., "proven track record of...", "demonstrated success in...")
   - Experience with specific methodologies, environments, or contexts

7. **education**: Required or preferred educational qualifications, degrees, and academic backgrounds
   - Specific degree requirements (e.g., "Bachelor's degree", "Master's degree", "MBA", "PhD", "MD", "JD", "BSN", "Associate's degree")
   - Field of study requirements (e.g., "Computer Science", "Business Administration", "Engineering", "Nursing", "Finance", "Marketing")
   - Alternative education accepted (e.g., "or equivalent experience", "or relevant certifications", "bootcamp graduates welcome")
   - GPA requirements if mentioned
   - Specific university or program prestige indicators (e.g., "top-tier university", "accredited program")
   - Continuing education or professional development

**EXTRACTION RULES:**

1. **Comprehensiveness**: Extract EVERYTHING mentioned - don't filter or judge importance
2. **Required vs Preferred**: Include both required and preferred qualifications
3. **Implicit Requirements**: Identify skills implied by responsibilities (e.g., if role manages a team, include "people management" in soft skills)
4. **Avoid Duplication**: Each skill should appear in only ONE category (most specific/appropriate)
5. **Exact Terminology**: Use the exact terms from the job description when possible
6. **Context Sensitivity**: Adapt categorization based on industry context
7. **Seniority Awareness**: Note if requirements indicate entry-level, mid-level, senior, or executive expectations
8. **No Assumptions**: Don't add skills not mentioned; don't extrapolate beyond what's stated

**CATEGORIZATION PRIORITY (when ambiguous):**
education > certifications > experience > technical > tools > soft > languages

**EXAMPLES OF PROPER CATEGORIZATION:**

- "5 years of Python experience" → experience: ["5+ years"], technical: ["Python"]
- "Bachelor's in Computer Science required" → education: ["Bachelor's degree in Computer Science"]
- "PMP certification preferred" → certifications: ["PMP"]
- "Strong communication skills" → soft: ["Communication"]
- "Experience with Salesforce" → tools: ["Salesforce"]
- "Fluent in Spanish" → languages: ["Spanish (Fluent)"]
- "AWS cloud architecture" → technical: ["AWS", "Cloud architecture"]
- "10+ years of leadership experience" → experience: ["10+ years"], soft: ["Leadership"]

**OUTPUT FORMAT:**
Return ONLY valid JSON with NO markdown, NO code blocks, NO explanations, NO preamble:

{
  "technical": ["skill1", "skill2", ...],
  "soft": ["skill1", "skill2", ...],
  "certifications": ["cert1", "cert2", ...],
  "languages": ["language1", "language2", ...],
  "tools": ["tool1", "tool2", ...],
  "experience": ["exp1", "exp2", ...],
  "education": ["edu1", "edu2", ...]
}

Empty categories should be empty arrays []. All values must be strings.

===JOB DESCRIPTION TEXT===
${jobDescriptionText.substring(0, 15000)}`;
}

function parseJobSkillsJSON(content: string, depth: number = 0): JobSkills {
    const MAX_DEPTH = 3; // Prevent infinite recursion

    if (depth > MAX_DEPTH) {
        console.error('Maximum recursion depth exceeded while parsing job skills JSON');
        throw new Error('Maximum recursion depth exceeded while parsing job skills JSON');
    }

    try {
        const parsed = JSON.parse(content);
        return {
            technical: Array.isArray(parsed.technical) ? parsed.technical.filter((s: any) => typeof s === 'string' && s.trim()) : [],
            soft: Array.isArray(parsed.soft) ? parsed.soft.filter((s: any) => typeof s === 'string' && s.trim()) : [],
            certifications: Array.isArray(parsed.certifications) ? parsed.certifications.filter((s: any) => typeof s === 'string' && s.trim()) : [],
            languages: Array.isArray(parsed.languages) ? parsed.languages.filter((s: any) => typeof s === 'string' && s.trim()) : [],
            tools: Array.isArray(parsed.tools) ? parsed.tools.filter((s: any) => typeof s === 'string' && s.trim()) : [],
            experience: Array.isArray(parsed.experience) ? parsed.experience.filter((s: any) => typeof s === 'string' && s.trim()) : [],
            education: Array.isArray(parsed.education) ? parsed.education.filter((s: any) => typeof s === 'string' && s.trim()) : [],
        };
    } catch (error) {
        // Try to extract JSON from markdown code blocks
        const jsonMatch = content.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
        if (jsonMatch && jsonMatch[1] && jsonMatch[1] !== content) {
            // Only recurse if extracted content is different from original
            console.log(`Attempting to parse job skills JSON from markdown code block (depth: ${depth})`);
            return parseJobSkillsJSON(jsonMatch[1], depth + 1);
        }

        // Try to find JSON object
        const jsonObjectMatch = content.match(/\{[\s\S]*\}/);
        if (jsonObjectMatch && jsonObjectMatch[0] && jsonObjectMatch[0] !== content) {
            // Only recurse if extracted content is different from original
            console.log(`Attempting to parse job skills JSON object from text (depth: ${depth})`);
            return parseJobSkillsJSON(jsonObjectMatch[0], depth + 1);
        }

        console.error('Could not parse job skills JSON from AI response:', content.substring(0, 200));
        throw new Error('Could not parse job skills JSON from AI response');
    }
}
