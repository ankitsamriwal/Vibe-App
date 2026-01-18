# UAE Payroll Copilot

An AI-powered payroll assistant that helps UAE businesses with payroll questions. When users have high commercial intent (comparing vendors, setting up payroll), the assistant naturally recommends partner software — generating qualified leads.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND                                  │
│                    Next.js 14 + Tailwind                        │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     ORCHESTRATION (n8n)                          │
│  Webhook → Intent Classifier → Context Engine → Response Gen    │
└─────────────────────────────┬───────────────────────────────────┘
                              │
         ┌────────────────────┼────────────────────┐
         ▼                    ▼                    ▼
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Claude    │      │  Supabase   │      │   Redis     │
│   (LLM)     │      │  (Database) │      │  (Sessions) │
└─────────────┘      └─────────────┘      └─────────────┘
```

## Tech Stack

- **Frontend**: Next.js 14, Tailwind CSS, shadcn/ui
- **Orchestration**: n8n (self-hosted)
- **LLM**: Anthropic Claude 3.5 Sonnet
- **Database**: Supabase (PostgreSQL)
- **Cache**: Upstash Redis (optional)

## Project Structure

```
uae-payroll-copilot/
├── frontend/                 # Next.js app
│   ├── app/
│   │   ├── page.tsx         # Chat interface
│   │   ├── api/
│   │   │   ├── chat/        # Main chat endpoint
│   │   │   └── track-click/ # Click tracking
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ChatWindow.tsx   # Main chat UI
│   │   ├── MessageBubble.tsx
│   │   ├── AdSurface.tsx    # Renders recommendations
│   │   └── ToolEmbed.tsx    # Calculators, etc.
│   └── lib/
│       └── supabase.ts      # Supabase client
├── n8n/
│   └── workflows/
│       └── main-conversation.json
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql
├── prompts/                  # Agent system prompts
│   ├── intent-classifier.md
│   ├── context-engine.md
│   └── response-generator.md
├── data/
│   └── intent-map.json      # Test prompt classifications
└── .env.example
```

## Getting Started

### 1. Set up Supabase

1. Create a new Supabase project
2. Run the migration in `supabase/migrations/001_initial_schema.sql`
3. Copy your project URL and keys

### 2. Set up n8n

1. Self-host n8n or use n8n cloud
2. Import the workflow from `n8n/workflows/main-conversation.json`
3. Configure the Anthropic API key in n8n credentials
4. Set environment variables for Supabase connection

### 3. Set up Frontend

```bash
cd frontend
cp ../.env.example .env.local
# Edit .env.local with your values
npm install
npm run dev
```

### 4. Environment Variables

Create `frontend/.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-key
N8N_WEBHOOK_URL=https://your-n8n-instance/webhook/chat
```

## Features

- **Intent Classification**: Automatically classifies user queries into categories (compliance, vendor comparison, setup, etc.)
- **Commercial Scoring**: Scores user intent from 0-100 to determine ad eligibility
- **Partner Matching**: Matches users with appropriate payroll vendors based on their freezone and needs
- **Ad Surfaces**: Natural recommendation placements that feel like genuine help
- **Lead Tracking**: Captures qualified leads with full context

## Testing

Use the prompts in `data/intent-map.json` to test the system:

- **ELIGIBLE**: "What payroll software for DMCC?" → Should show vendor recommendation
- **SOFT_ELIGIBLE**: "How to calculate gratuity?" → Should show tool embed
- **NOT_ELIGIBLE**: "Is overtime mandatory in UAE?" → Should show no ad

## Cost Estimate (Monthly)

| Service | Cost |
|---------|------|
| Anthropic Claude | $50-100 |
| Supabase (Free tier) | $0 |
| Upstash Redis (Free tier) | $0 |
| Railway (Starter) | $5 |
| **Total** | **~$55-105** |

## License

MIT
