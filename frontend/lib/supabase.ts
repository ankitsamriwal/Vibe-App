import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for database tables
export interface Session {
  id: string;
  channel: string;
  context: Record<string, unknown>;
  turn_count: number;
  created_at: string;
  last_activity: string;
}

export interface Conversation {
  id: string;
  session_id: string;
  role: 'user' | 'assistant';
  content: string;
  intent_classification: Record<string, unknown> | null;
  ad_shown: Record<string, unknown> | null;
  created_at: string;
}

export interface Partner {
  id: string;
  name: string;
  best_for_entities: string[];
  employee_range_min: number;
  employee_range_max: number;
  strengths: string[];
  cta_url: string;
  lead_value_aed: number;
  is_active: boolean;
}

export interface AdImpression {
  id: string;
  session_id: string;
  partner_id: string;
  ad_type: string;
  intent_category: string;
  commercial_score: number;
  clicked: boolean;
  created_at: string;
}

export interface Lead {
  id: string;
  partner_id: string;
  session_id: string;
  context: Record<string, unknown>;
  created_at: string;
}
