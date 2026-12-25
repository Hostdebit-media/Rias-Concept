-- Remove unused external AI-provider API registry and provider-run infrastructure.
-- Cloudflare Workers AI remains the sole AI runtime for the SEO Analyst.
DELETE FROM integration_registry WHERE provider = 'ai_visibility';
DELETE FROM monitor_config WHERE key IN ('ai_api_calls_enabled','ai_daily_budget_usd','max_ai_requests_per_day');
DROP TABLE IF EXISTS ai_provider_registry;
DROP TABLE IF EXISTS geo_provider_runs;
