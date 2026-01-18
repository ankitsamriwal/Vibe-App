-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Sessions table
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    channel TEXT NOT NULL DEFAULT 'web',
    context JSONB DEFAULT '{}',
    turn_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_activity TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Conversations (messages)
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES sessions(id),
    role TEXT NOT NULL, -- 'user' or 'assistant'
    content TEXT NOT NULL,
    intent_classification JSONB,
    ad_shown JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Partners (payroll vendors)
CREATE TABLE partners (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    best_for_entities TEXT[],
    employee_range_min INTEGER,
    employee_range_max INTEGER,
    strengths TEXT[],
    cta_url TEXT,
    lead_value_aed DECIMAL,
    is_active BOOLEAN DEFAULT true
);

-- Ad impressions
CREATE TABLE ad_impressions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES sessions(id),
    partner_id TEXT REFERENCES partners(id),
    ad_type TEXT NOT NULL,
    intent_category TEXT,
    commercial_score INTEGER,
    clicked BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leads
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    partner_id TEXT REFERENCES partners(id),
    session_id UUID REFERENCES sessions(id),
    context JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_conversations_session ON conversations(session_id);
CREATE INDEX idx_impressions_partner ON ad_impressions(partner_id);

-- Seed initial partners
INSERT INTO partners (id, name, best_for_entities, employee_range_min, employee_range_max, strengths, cta_url, lead_value_aed) VALUES
('payrollpro_uae', 'PayrollPro UAE', ARRAY['DMCC', 'JAFZA', 'mainland'], 10, 200, ARRAY['WPS integration', 'Arabic support'], 'https://payrollpro.ae/demo', 500),
('hrworks_gulf', 'HRWorks Gulf', ARRAY['DIFC', 'ADGM'], 50, 500, ARRAY['Multi-currency', 'Compliance reporting'], 'https://hrworks.ae/demo', 750),
('simplepay', 'SimplePay', ARRAY['startup', 'SME'], 1, 30, ARRAY['Easy setup', 'Low cost'], 'https://simplepay.ae/signup', 300);
