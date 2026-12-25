-- Remove unused third-party AI API credential/status registry.
-- The table contained only placeholder provider statuses (no API credentials).
-- Generative AI is provided exclusively by the Cloudflare Workers AI binding.
DROP TABLE IF EXISTS ai_provider_registry;
