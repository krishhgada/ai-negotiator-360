import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { Buffer } from 'node:buffer';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// PDF parsing using pdf-parse (via npm package)
// Note: In Deno Deploy, we'll need to use a different approach or import from npm
import pdfParse from 'npm:pdf-parse@1.1.1';
import mammoth from 'npm:mammoth@1.6.0';

interface ProcessRequest {
  negotiationId: string;
  userId: string;
  documentType: 'resume' | 'job_description';
  fileUrl?: string; // If file was uploaded
  text?: string; // If text was pasted
}

interface SkillsJSON {
  technical: string[];
  soft: string[];
  certifications: string[];
  languages: string[];
  tools: string[];
}

serve(async (req) => {
  const requestId = crypto.randomUUID();
  console.log(`[${requestId}] 🟢 Request received at ${new Date().toISOString()}`);
  console.log(`[${requestId}] 🟢 Code version: INDUSTRY_AGNOSTIC_V2`);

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

    const { negotiationId, userId, documentType, fileUrl, text } = requestData;

    if (!negotiationId || !userId || !documentType) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: negotiationId, userId, documentType' }),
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

    console.log(`[${requestId}] 🔍 Config check: URL present=${!!supabaseUrl}, Key present=${!!supabaseServiceKey}`);

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error(`[${requestId}] 🔴 Supabase configuration missing`);
      return new Response(
        JSON.stringify({ error: 'Supabase configuration missing' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Variables to hold results
    let extractedText = '';
    let skills: SkillsJSON | null = null;
    let parsingError = null;
    let aiError = null;

    // 1. Extract text from file or use provided text
    try {
      if (fileUrl) {
        console.log(`Downloading file from: ${fileUrl}`);
        // Download file from storage
        let filePath = fileUrl;
        if (fileUrl.includes('/storage/v1/object/public/negotiation-documents/')) {
          filePath = fileUrl.split('/storage/v1/object/public/negotiation-documents/')[1];
        } else if (fileUrl.includes('/storage/v1/object/sign/negotiation-documents/')) {
          const urlParts = fileUrl.split('/storage/v1/object/sign/negotiation-documents/');
          if (urlParts[1]) {
            filePath = urlParts[1].split('?')[0];
          }
        }

        console.log(`Derived storage path: ${filePath}`);

        const { data: fileData, error: downloadError } = await supabase.storage
          .from('negotiation-documents')
          .download(filePath);

        if (downloadError || !fileData) {
          throw new Error(`Failed to download file: ${downloadError?.message || 'Unknown error'}`);
        }

        console.log(`File downloaded. Size: ${fileData.size} bytes`);

        // Extract text based on file type
        const fileExtension = filePath.split('.').pop()?.toLowerCase();
        const arrayBuffer = await fileData.arrayBuffer();
        const fileBuffer = Buffer.from(arrayBuffer);

        if (fileExtension === 'pdf') {
          console.log('Parsing PDF...');
          const pdfData = await pdfParse(fileBuffer);
          extractedText = pdfData.text;
          console.log('PDF parsed successfully.');
        } else if (fileExtension === 'docx') {
          console.log('Parsing DOCX...');
          const result = await mammoth.extractRawText({ buffer: fileBuffer });
          extractedText = result.value;
          console.log('DOCX parsed successfully.');
        } else if (fileExtension === 'txt') {
          extractedText = new TextDecoder().decode(arrayBuffer);
        } else if (fileExtension === 'doc') {
          throw new Error('DOC files are not supported. Please convert to DOCX or PDF.');
        } else {
          throw new Error(`Unsupported file type: ${fileExtension}`);
        }
      } else {
        // Use provided text directly
        extractedText = text || '';
      }
    } catch (error: any) {
      console.error('Text extraction failed:', error);
      parsingError = error.message;
    }

    // 2. Extract Skills with AI (if text is available)
    if (extractedText && extractedText.trim().length > 0) {
      try {
        console.log('Starting AI extraction based on text length:', extractedText.length);
        const aiProvider = Deno.env.get('AI_PROVIDER') || 'openai';
        skills = await extractSkillsWithAI(extractedText, documentType, aiProvider);
        if (!skills) {
          throw new Error('AI extraction returned null');
        }
        console.log('AI extraction successful');
      } catch (error: any) {
        console.error('AI extraction failed:', error);
        aiError = error.message;
      }
    } else if (!parsingError) {
      parsingError = 'No text could be extracted from the document';
    }

    // 3. Update negotiations table (Always update file URL if provided)
    const updateData: any = {};

    if (documentType === 'resume') {
      if (fileUrl) updateData.resume_file_url = fileUrl;
      if (text) updateData.resume_text = text;
      if (skills) updateData.resume_skills = skills;
    } else {
      if (fileUrl) updateData.job_desc_file_url = fileUrl;
      if (text) updateData.job_desc_text = text;
      if (skills) updateData.job_required_skills = skills;
    }

    console.log('Updating negotiation with:', JSON.stringify(updateData, null, 2));

    const { error: updateError } = await supabase
      .from('negotiations')
      .update(updateData)
      .eq('id', negotiationId)
      .eq('user_id', userId);

    if (updateError) {
      console.error('Database update failed:', updateError);
      return new Response(
        JSON.stringify({ error: 'Failed to update negotiation', details: updateError.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // 4. Return appropriate response
    if (skills) {
      return new Response(
        JSON.stringify({ success: true, skills }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    } else {
      // Return partial success or error
      return new Response(
        JSON.stringify({
          success: false,
          error: parsingError || aiError || 'Unknown processing error',
          details: { parsingError, aiError }
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } } // Return 200 so client doesn't throw, but check success flag
      );
    }
  } catch (error: any) {
    console.error('Unexpected fatal error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

async function extractSkillsWithAI(
  text: string,
  documentType: 'resume' | 'job_description',
  provider: string
): Promise<SkillsJSON | null> {
  const prompt = documentType === 'resume'
    ? buildResumeExtractionPrompt()
    : buildJobDescriptionExtractionPrompt();

  try {
    if (provider === 'openai') {
      return await extractWithOpenAI(text, prompt);
    } else if (provider === 'gemini') {
      return await extractWithGemini(text, prompt);
    } else if (provider === 'openrouter') {
      return await extractWithOpenRouter(text, prompt);
    } else {
      // Try OpenAI as default
      return await extractWithOpenAI(text, prompt);
    }
  } catch (error) {
    console.error(`Error with ${provider}:`, error);
    // Try fallback providers
    if (provider !== 'openai') {
      try {
        return await extractWithOpenAI(text, prompt);
      } catch (fallbackError) {
        console.error('Fallback to OpenAI also failed:', fallbackError);
      }
    }
    if (provider !== 'gemini') {
      try {
        return await extractWithGemini(text, prompt);
      } catch (fallbackError) {
        console.error('Fallback to Gemini also failed:', fallbackError);
      }
    }
    return null;
  }
}

function buildResumeExtractionPrompt(): string {
  return `You are an expert skill extraction assistant. Analyze the provided resume and extract skills into specific categories. This resume may be from ANY industry or sector (technology, healthcare, finance, education, manufacturing, retail, creative arts, trades, sciences, legal, hospitality, etc.). Intelligently adapt your extraction based on the actual content and context.

**STEP 1: DETECT THE INDUSTRY/SECTOR**
First, identify the professional domain by analyzing:
- Job titles and roles mentioned
- Educational background and degrees
- Work experience descriptions
- Technical terminology and jargon used
- Professional context and responsibilities

**CATEGORY DEFINITIONS (INDUSTRY-AGNOSTIC):**

1. **technical**: Domain-specific hard skills, specialized knowledge, methodologies, and professional expertise
   - IT/Software: Programming languages, frameworks, cloud platforms, databases, system architecture, DevOps
   - Healthcare: Medical procedures, diagnostic techniques, clinical protocols, patient care methodologies, treatment methods
   - Finance: Financial modeling, risk analysis, portfolio management, regulatory frameworks, financial instruments
   - Engineering: CAD/CAM, system design, engineering analysis, quality control, technical specifications
   - Manufacturing: Process optimization, lean/six sigma, quality assurance, production planning, equipment operation
   - Legal: Legal research, litigation, contract law, regulatory compliance, case analysis
   - Creative/Design: Design principles, artistic techniques, production methods, visual communication, creative processes
   - Trades: Electrical systems, plumbing, HVAC, carpentry, safety protocols, building codes
   - Sciences: Laboratory techniques, research methods, analytical procedures, experimental design, data analysis
   - Education: Curriculum development, instructional design, assessment methods, pedagogical approaches
   - Sales/Marketing: Sales methodologies, market analysis, brand strategy, customer acquisition, campaign management
   - Any other specialized, learnable expertise specific to a profession or domain

2. **soft**: Universal interpersonal and professional skills that apply across all industries
   - Communication (written, verbal, presentation, active listening, public speaking, reporting)
   - Leadership (team management, mentoring, coaching, strategic planning, decision-making, vision-setting)
   - Collaboration (teamwork, cross-functional cooperation, stakeholder engagement, conflict resolution, consensus building)
   - Problem-solving (analytical thinking, critical thinking, creative solutions, troubleshooting, root cause analysis)
   - Organization (project management, time management, multitasking, prioritization, attention to detail, planning)
   - Adaptability (learning agility, flexibility, resilience, change management, growth mindset)
   - Customer/Client focus (customer service, client relations, empathy, relationship building, satisfaction)
   - Work ethic (reliability, initiative, accountability, professionalism, dedication)
   - Other transferable skills (negotiation, emotional intelligence, cultural competency, diplomacy)

3. **certifications**: Official certifications, professional credentials, licenses, and degrees
   - Professional/industry certifications (varies by field: AWS Certified, CPA, RN, PE, PMP, CFA, etc.)
   - Educational degrees (Associate's, Bachelor's, Master's, MBA, PhD, MD, JD, etc.)
   - Professional licenses (state licenses, federal licenses, practice permits)
   - Industry-specific credentials (Six Sigma, LEED, Series 7, CISSP, etc.)
   - Training certifications (specialized training programs, vendor certifications, safety certifications)
   - Board certifications (medical specialties, professional boards)
   - Security clearances (Top Secret, Secret, Confidential)

4. **languages**: HUMAN/NATURAL LANGUAGES for communication (NOT programming languages)
   - ALWAYS HUMAN LANGUAGES: English, Spanish, French, Mandarin, Arabic, Hindi, German, Portuguese, Japanese, Russian, etc.
   - Include proficiency levels if stated: Native, Fluent, Professional, Conversational, Basic, Intermediate, Advanced
   - Sign languages (ASL, BSL, etc.)
   
   **CRITICAL LANGUAGE DETECTION RULES:**
   - FIRST: Analyze the overall context - Is this an IT/software professional resume?
   - If YES and language is clearly programming-related (Python, Java, C++, JavaScript, SQL, R, Ruby, Go, Swift, Kotlin, Rust, TypeScript, PHP, C#, etc.) → categorize as **technical**
   - If NO (non-IT resume) and term could be ambiguous → ASSUME human language unless explicitly stated as programming
   - Section headers help: "Programming Languages" → technical; "Languages" or "Language Skills" → human languages
   - Examples that are HUMAN languages in non-IT contexts: "Java" (island language), "C" (rarely a human language initial)
   - When in doubt for non-IT resumes → default to human language
   - Format: "Language" or "Language (Proficiency)"

5. **tools**: Software, applications, platforms, equipment, and instruments used professionally
   - General business tools (Microsoft Office, Google Workspace, Outlook, Teams, Slack, Zoom)
   - Industry-specific software: 
     * IT: IDEs, Git, Jenkins, Docker, Kubernetes (actual platforms/tools)
     * Healthcare: Epic, Cerner, medical imaging systems, diagnostic equipment
     * Finance: Bloomberg Terminal, FactSet, QuickBooks, trading platforms
     * Design: Adobe Creative Suite, Figma, Sketch, AutoCAD, Revit
     * Legal: Westlaw, LexisNexis, case management software
   - Data/analytics platforms (Excel, Tableau, Power BI, SPSS, SAS)
   - Project management tools (Jira, Asana, Monday.com, MS Project)
   - CRM/ERP systems (Salesforce, SAP, Oracle, Dynamics)
   - Operating systems (Windows, macOS, Linux, Unix)
   - Physical equipment and machinery relevant to the profession
   - Point of Sale systems, inventory systems, specialized instruments

**SMART CATEGORIZATION LOGIC:**

**Technical vs Tools Decision Tree:**
- Is it a methodology, practice, concept, or knowledge area? → **technical**
- Is it an actual software application, platform, or physical tool you use? → **tools**
- Examples:
  * "Agile" → technical (methodology), "Jira" → tools (software)
  * "Machine Learning" → technical (knowledge), "TensorFlow" → could be either (use context: if listed with technologies as a framework → technical, if with software → tools)
  * "Financial Analysis" → technical (skill), "Excel" → tools (software)
  * "Patient Care" → technical (skill), "Electronic Health Records system" → tools

**If Categorization is Ambiguous:**
Priority order: certifications > technical > tools > soft
- Degrees and credentials → always certifications
- Domain expertise → technical
- Software/equipment → tools
- Transferable skills → soft

**EXTRACTION GUIDELINES:**
- Extract ONLY skills explicitly mentioned in the document
- Use exact terminology and capitalization from the resume
- Normalize common variations (e.g., "Javascript" → "JavaScript", "Ms Office" → "Microsoft Office")
- No duplicates across categories
- Don't infer, assume, or add skills not explicitly stated
- Don't include: job titles, company names, school names (unless they're certifications or credentials)
- Be comprehensive - don't skip skills just because they seem basic or obvious

**OUTPUT FORMAT:**
Return ONLY valid JSON with NO markdown formatting, NO code blocks, NO explanations:
{
  "technical": ["skill1", "skill2"],
  "soft": ["skill1", "skill2"],
  "certifications": ["cert1", "cert2"],
  "languages": ["language1", "language2"],
  "tools": ["tool1", "tool2"]
}

Empty categories must be empty arrays []. All values must be strings.`;
}

function buildJobDescriptionExtractionPrompt(): string {
  return `You are an expert skill extraction assistant. Analyze the provided job description and extract required and preferred qualifications into specific categories. This job posting may be from ANY industry or sector (technology, healthcare, finance, education, manufacturing, retail, creative, trades, sciences, legal, hospitality, etc.). Intelligently adapt based on the actual content.

**STEP 1: DETECT THE INDUSTRY/SECTOR**
First, identify the professional domain by analyzing:
- Job title and role
- Department or team mentioned
- Required responsibilities
- Industry terminology used
- Company sector or domain

**CATEGORY DEFINITIONS (INDUSTRY-AGNOSTIC):**

1. **technical**: Required domain-specific hard skills, specialized knowledge, and professional expertise
   - IT/Software: Programming languages, frameworks, cloud platforms, databases, system architecture
   - Healthcare: Medical procedures, clinical skills, diagnostic abilities, treatment protocols
   - Finance: Financial modeling, risk analysis, compliance knowledge, financial instruments
   - Engineering: CAD/CAM, system design, engineering analysis, technical specifications
   - Manufacturing: Process optimization, quality assurance, lean/six sigma, production methods
   - Legal: Legal research, litigation, specific areas of law, regulatory expertise
   - Creative: Design principles, artistic techniques, production methods, creative processes
   - Trades: Electrical, plumbing, HVAC, carpentry, safety protocols, building codes
   - Sciences: Laboratory techniques, research methodologies, analytical procedures
   - Education: Curriculum development, instructional methods, assessment techniques
   - Sales/Marketing: Sales methodologies, market analysis, brand strategy, campaign management
   - Any specialized expertise required for the role

2. **soft**: Required interpersonal and professional capabilities
   - Communication (written, verbal, presentation, active listening, reporting)
   - Leadership (team management, mentoring, strategic thinking, decision-making)
   - Collaboration (teamwork, cross-functional work, stakeholder management, conflict resolution)
   - Problem-solving (analytical thinking, critical thinking, creative solutions, troubleshooting)
   - Organization (project management, time management, planning, prioritization, attention to detail)
   - Adaptability (learning agility, flexibility, resilience, change management)
   - Customer/Client focus (customer service, relationship building, client relations)
   - Work attributes (self-motivation, initiative, accountability, professionalism)
   - Interpersonal abilities (negotiation, emotional intelligence, cultural competency)

3. **certifications**: Required or preferred certifications, credentials, licenses, and educational qualifications
   - Professional certifications (industry-specific credentials, board certifications)
   - Educational requirements (Bachelor's degree, Master's degree, PhD, professional degrees)
   - Professional licenses (state/federal licenses, practice permits)
   - Industry credentials (Six Sigma, LEED, Series 7, CISSP, CPA, PE, RN, etc.)
   - Training certifications (specialized programs, vendor certifications)
   - Security clearances if required
   - Format as stated in job description

4. **languages**: Required or preferred HUMAN/NATURAL LANGUAGES (NOT programming languages)
   - HUMAN LANGUAGES ONLY: English, Spanish, French, Mandarin, Arabic, Hindi, German, etc.
   - Include proficiency requirements if mentioned
   - Sign languages (ASL, BSL, etc.)
   
   **CRITICAL LANGUAGE DETECTION RULES:**
   - FIRST: Determine if this is an IT/software job posting
   - If YES and language is clearly for programming (Python, Java, JavaScript, C++, SQL, R, etc.) → categorize as **technical**
   - If NO (non-IT job) and term is ambiguous → ASSUME human language unless explicitly programming-related
   - Section/context matters: "Programming Languages Required" → technical; "Language Requirements" → human languages
   - When in doubt for non-IT jobs → default to human language
   - Format: "Language" or "Language (Proficiency)"

5. **tools**: Required or preferred software, applications, platforms, and equipment
   - General business tools (Microsoft Office, Google Workspace, communication platforms)
   - Industry-specific software and platforms
   - Data/analytics tools (Excel, Tableau, Power BI, SQL databases)
   - Project management software (Jira, Asana, MS Project)
   - CRM/ERP systems (Salesforce, SAP, Oracle)
   - Development tools (IDEs, version control, CI/CD platforms)
   - Design software (Adobe Suite, Figma, CAD programs)
   - Operating systems
   - Physical equipment, machinery, or instruments required

**SMART CATEGORIZATION LOGIC:**

**Technical vs Tools:**
- Methodology/knowledge/practice → **technical**
- Actual software/platform/equipment → **tools**
- Examples:
  * "Agile methodology" → technical, "Jira" → tools
  * "Data analysis" → technical, "Tableau" → tools
  * "Cloud architecture" → technical, "AWS" → could be either (prefer technical if emphasized as knowledge/skill)

**Extraction Priority:**
If ambiguous: certifications > technical > tools > soft

**EXTRACTION GUIDELINES:**
- Extract ALL mentioned requirements (both "required" and "preferred")
- Use exact terminology from job description
- Normalize common variations for consistency
- No duplicates across categories
- Extract only what's explicitly stated
- Don't include: years of experience (unless part of certification), company name, job title
- Don't include education level as technical skill (it goes in certifications)
- Be thorough - include all qualifications mentioned

**OUTPUT FORMAT:**
Return ONLY valid JSON with NO markdown, NO code blocks, NO explanations:
{
  "technical": ["skill1", "skill2"],
  "soft": ["skill1", "skill2"],
  "certifications": ["cert1", "cert2"],
  "languages": ["language1", "language2"],
  "tools": ["tool1", "tool2"]
}

Empty categories must be empty arrays []. All values must be strings.`;
}

async function extractWithOpenAI(text: string, prompt: string): Promise<SkillsJSON | null> {
  const apiKey = Deno.env.get('OPENAI_API_KEY');
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not configured');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a precise skill extraction assistant specialized in analyzing resumes and job descriptions across all industries. You intelligently detect industry context and categorize skills appropriately. Follow instructions exactly and return only valid JSON with no additional text.' },
        { role: 'user', content: `${prompt}\n\n===DOCUMENT TEXT===\n${text.substring(0, 15000)}` },
      ],
      temperature: 0.1,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API error: ${error}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;
  if (!content) {
    throw new Error('No content in OpenAI response');
  }

  return parseSkillsJSON(content);
}

async function extractWithGemini(text: string, prompt: string): Promise<SkillsJSON | null> {
  const apiKey = Deno.env.get('GEMINI_API_KEY');
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `${prompt}\n\n===DOCUMENT TEXT===\n${text.substring(0, 15000)}`,
          }],
        }],
        generationConfig: {
          temperature: 0.1,
        },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Gemini API error: ${error}`);
  }

  const data = await response.json();
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!content) {
    throw new Error('No content in Gemini response');
  }

  return parseSkillsJSON(content);
}

async function extractWithOpenRouter(text: string, prompt: string): Promise<SkillsJSON | null> {
  const apiKey = Deno.env.get('OPENROUTER_API_KEY');
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY not configured');
  }

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': Deno.env.get('SUPABASE_URL') || '',
    },
    body: JSON.stringify({
      model: 'openai/gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a precise skill extraction assistant specialized in analyzing resumes and job descriptions across all industries. You intelligently detect industry context and categorize skills appropriately. Follow instructions exactly and return only valid JSON with no additional text.' },
        { role: 'user', content: `${prompt}\n\n===DOCUMENT TEXT===\n${text.substring(0, 15000)}` },
      ],
      temperature: 0.1,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenRouter API error: ${error}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;
  if (!content) {
    throw new Error('No content in OpenRouter response');
  }

  return parseSkillsJSON(content);
}

function parseSkillsJSON(content: string, depth: number = 0): SkillsJSON {
  const MAX_DEPTH = 3; // Prevent infinite recursion

  if (depth > MAX_DEPTH) {
    console.error('Maximum recursion depth exceeded while parsing skills JSON');
    throw new Error('Maximum recursion depth exceeded while parsing skills JSON');
  }

  // Try to parse JSON directly
  try {
    const parsed = JSON.parse(content);
    // Ensure it has the required structure and normalize the data
    return {
      technical: Array.isArray(parsed.technical) ? parsed.technical.filter((s: any) => typeof s === 'string' && s.trim()) : [],
      soft: Array.isArray(parsed.soft) ? parsed.soft.filter((s: any) => typeof s === 'string' && s.trim()) : [],
      certifications: Array.isArray(parsed.certifications) ? parsed.certifications.filter((s: any) => typeof s === 'string' && s.trim()) : [],
      languages: Array.isArray(parsed.languages) ? parsed.languages.filter((s: any) => typeof s === 'string' && s.trim()) : [],
      tools: Array.isArray(parsed.tools) ? parsed.tools.filter((s: any) => typeof s === 'string' && s.trim()) : [],
    };
  } catch (error) {
    // If parsing fails, try to extract JSON from markdown code blocks
    const jsonMatch = content.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
    if (jsonMatch && jsonMatch[1] && jsonMatch[1] !== content) {
      // Only recurse if extracted content is different from original
      console.log(`Attempting to parse JSON from markdown code block (depth: ${depth})`);
      return parseSkillsJSON(jsonMatch[1], depth + 1);
    }

    // Last resort: try to find JSON object in the text
    const jsonObjectMatch = content.match(/\{[\s\S]*\}/);
    if (jsonObjectMatch && jsonObjectMatch[0] && jsonObjectMatch[0] !== content) {
      // Only recurse if extracted content is different from original
      console.log(`Attempting to parse JSON object from text (depth: ${depth})`);
      return parseSkillsJSON(jsonObjectMatch[0], depth + 1);
    }

    console.error('Could not parse skills JSON from AI response:', content.substring(0, 200));
    throw new Error('Could not parse skills JSON from AI response');
  }
}
