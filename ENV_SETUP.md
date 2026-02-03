# Environment Variables Setup

## Frontend Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Supabase Edge Function Secrets

The Edge Function `process-documents` requires the following secrets to be configured in your Supabase project:

### Required Secrets

1. **AI_PROVIDER** - The AI provider to use for skill extraction
   - Options: `openai`, `gemini`, or `openrouter`
   - Default: `openai` (if not set)

2. **SUPABASE_URL** - Your Supabase project URL (usually auto-configured)
3. **SUPABASE_SERVICE_ROLE_KEY** - Your Supabase service role key (usually auto-configured)

### Provider-Specific API Keys

Set the API key for your chosen provider:

#### For OpenAI:
```env
OPENAI_API_KEY=your_openai_api_key
```

#### For Google Gemini:
```env
GEMINI_API_KEY=your_gemini_api_key
```

#### For OpenRouter:
```env
OPENROUTER_API_KEY=your_openrouter_api_key
```

## Setting Supabase Secrets

To set secrets in Supabase:

1. Go to your Supabase project dashboard
2. Navigate to **Settings** > **Edge Functions** > **Secrets**
3. Add each secret key-value pair

Or use the Supabase CLI:

```bash
supabase secrets set AI_PROVIDER=openai
supabase secrets set OPENAI_API_KEY=your_key_here
# or
supabase secrets set GEMINI_API_KEY=your_key_here
# or
supabase secrets set OPENROUTER_API_KEY=your_key_here
```

## Fallback Behavior

If the primary AI provider fails, the Edge Function will automatically try fallback providers in this order:
1. Primary provider (set in `AI_PROVIDER`)
2. OpenAI (if not primary)
3. Gemini (if not primary)

## Testing

After setting up the secrets, test the Edge Function by uploading a resume or pasting text in the Job Offer Form (Step 5).

