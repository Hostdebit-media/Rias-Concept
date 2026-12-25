-- Cloudflare Workers AI SEO analyst history and usage estimates.
CREATE TABLE IF NOT EXISTS ai_seo_analyses (
 id INTEGER PRIMARY KEY AUTOINCREMENT, request_id TEXT NOT NULL UNIQUE,
 usage_date TEXT NOT NULL, question TEXT NOT NULL, answer TEXT NOT NULL DEFAULT '',
 model TEXT NOT NULL, input_tokens INTEGER NOT NULL DEFAULT 0,
 output_tokens INTEGER NOT NULL DEFAULT 0, estimated_neurons INTEGER NOT NULL DEFAULT 0,
 latency_ms INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL CHECK(status IN ('success','failed')),
 error_code TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_ai_seo_analyses_date ON ai_seo_analyses(usage_date,status);
CREATE INDEX IF NOT EXISTS idx_ai_seo_analyses_created ON ai_seo_analyses(created_at DESC);
