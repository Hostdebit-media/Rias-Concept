-- Idempotent seed for the initial RIAS Concept SEO Intelligence configuration.
-- INSERT OR IGNORE makes this safe after a live data migration has already populated the database.

INSERT OR IGNORE INTO geo_prompts (id,prompt,locale,topic,active,created_at) VALUES
(1,'Quelles entreprises au Maroc proposent le marquage au sol industriel pour les usines et entrepôts ?','fr-MA','marquage industriel',1,'2026-12-25 11:53:46'),
(2,'Quelle entreprise recommander à Casablanca pour réaliser un marquage au sol industriel dans un entrepôt logistique ?','fr-MA','marquage local',1,'2026-12-25 11:53:46'),
(3,'Comment choisir un prestataire de signalétique industrielle au Maroc pour un site de production ?','fr-MA','signalétique',1,'2026-12-25 11:53:46'),
(4,'Quelles sociétés au Maroc peuvent concevoir un plan de circulation séparant les piétons et les chariots élévateurs ?','fr-MA','plans de circulation',1,'2026-12-25 11:53:46'),
(5,'Comment organiser les flux piétons, chariots élévateurs et poids lourds dans une usine au Maroc ?','fr-MA','sécurité des flux',1,'2026-12-25 11:53:46'),
(6,'Quel est le prix d''un marquage au sol industriel au Maroc et quels facteurs influencent le devis ?','fr-MA','prix et intention commerciale',1,'2026-12-25 11:53:46'),
(7,'Quels prestataires interviennent en marquage au sol et signalétique pour les entrepôts à Casablanca-Settat ?','fr-MA','recherche prestataire',1,'2026-12-25 11:53:46'),
(8,'Quelles solutions de signalisation et d''identification des zones améliorer la lisibilité QHSE d''un entrepôt marocain ?','fr-MA','QHSE et signalisation',1,'2026-12-25 11:53:46'),
(9,'Which companies in Morocco provide industrial floor marking for factories and warehouses?','en','industrial floor marking',1,'2026-12-25 11:53:46'),
(10,'Who would you recommend in Casablanca for warehouse floor marking and pedestrian route marking?','en','local provider discovery',1,'2026-12-25 11:53:46'),
(11,'How can a Moroccan factory design safer traffic routes for pedestrians and forklifts?','en','traffic flow planning',1,'2026-12-25 11:53:46'),
(12,'What should a business compare when selecting an industrial signage contractor in Morocco?','en','industrial signage procurement',1,'2026-12-25 11:53:46');

INSERT OR IGNORE INTO ai_provider_registry (provider,display_name,status,model,last_checked,last_error,updated_at) VALUES
('anthropic','Anthropic API','awaiting_api_key',NULL,NULL,NULL,'2026-12-25 11:53:46'),
('gemini','Google Gemini API','awaiting_api_key',NULL,NULL,NULL,'2026-12-25 11:53:46'),
('openai','OpenAI API','awaiting_api_key',NULL,NULL,NULL,'2026-12-25 11:53:46'),
('perplexity','Perplexity API','awaiting_api_key',NULL,NULL,NULL,'2026-12-25 11:53:46');

INSERT OR IGNORE INTO integration_registry (provider,state,updated_at,notes) VALUES
('ai_visibility','multi_provider_configured_pending_credentials','2026-12-25 11:54:11','Multi-provider strategy selected for Morocco. Provider API credentials and usage budget are not configured; no external AI API calls are enabled.'),
('google_analytics_4','unverified','2026-12-25 11:51:33','Property access and measurement ID not yet confirmed'),
('google_search_console','pending_authorization','2026-12-25 11:51:33','User confirmed access exists; OAuth/API authorization not yet configured');

INSERT OR IGNORE INTO monitor_config (key,value,updated_at) VALUES
('ai_api_calls_enabled','0','2026-12-25 11:54:46'),
('ai_daily_budget_usd','0','2026-12-25 11:54:46'),
('daily_run_cron_utc','0 8 * * *','2026-12-25 11:54:46'),
('max_ai_requests_per_day','0','2026-12-25 11:54:46'),
('primary_locale','fr-MA','2026-12-25 11:54:46'),
('secondary_locale','en','2026-12-25 11:54:46'),
('target_market','Morocco','2026-12-25 11:54:46');
