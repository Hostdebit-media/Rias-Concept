type Stmt={bind(...v:unknown[]):Stmt;first<T=Record<string,unknown>>():Promise<T|null>;all<T=Record<string,unknown>>():Promise<{results:T[]}>;run():Promise<unknown>};
type Ai={run(model:string,input:Record<string,unknown>):Promise<unknown>};
export interface AiSeoEnv{SEO_DB?:{prepare(sql:string):Stmt};AI?:Ai;SEO_SITE_URL?:string}
const MODEL="@cf/zai-org/glm-4.7-flash",MAX_DAILY_CALLS=40,MAX_DAILY_NEURONS=8000,MAX_QUESTION=4000,MAX_OUTPUT=900;
const json=(data:Record<string,unknown>,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"private, no-store","x-robots-tag":"noindex, nofollow","x-content-type-options":"nosniff","referrer-policy":"no-referrer"}});
const today=()=>new Date().toISOString().slice(0,10);
const integer=(v:unknown,f=0)=>Number.isFinite(Number(v))&&Number(v)>=0?Math.floor(Number(v)):f;
const tokenEstimate=(s:string)=>Math.max(1,Math.ceil(s.length/4));
const neuronEstimate=(i:number,o:number)=>Math.max(1,Math.ceil((i*5500+o*36400)/1e6));
const textOf=(v:unknown)=>{if(typeof v==="string")return v.trim();if(!v||typeof v!=="object")return "";const x=v as Record<string,unknown>;for(const k of ["response","output_text","text"])if(typeof x[k]==="string")return (x[k] as string).trim();return ""};
async function usage(env:AiSeoEnv){const r=await env.SEO_DB!.prepare("SELECT COUNT(*) AS calls,COALESCE(SUM(estimated_neurons),0) AS neurons FROM ai_seo_analyses WHERE usage_date=? AND status='success'").bind(today()).first<Record<string,unknown>>();return{calls:integer(r?.calls),neurons:integer(r?.neurons)}}
async function evidence(env:AiSeoEnv){const d=env.SEO_DB!;const [runs,checks,integrations,metrics,geo,prompts]=await Promise.all([
d.prepare("SELECT started_at,finished_at,status,trigger_source,error_summary FROM monitor_runs ORDER BY started_at DESC LIMIT 5").all(),
d.prepare("SELECT check_type,status_code,ok,duration_ms,checked_at,detail FROM site_checks ORDER BY id DESC LIMIT 9").all(),
d.prepare("SELECT provider,state,updated_at,notes FROM integration_registry ORDER BY provider").all(),
d.prepare("SELECT provider,metric_date,dimensions_json,values_json,collected_at FROM metric_snapshots ORDER BY metric_date DESC LIMIT 8").all(),
d.prepare("SELECT provider,observed_at,brand_mentioned,cited_urls_json,competitors_json,source_type,model FROM geo_observations ORDER BY observed_at DESC LIMIT 8").all(),
d.prepare("SELECT prompt,locale,topic,active FROM geo_prompts WHERE active=1 ORDER BY id LIMIT 20").all()]);
return{website:env.SEO_SITE_URL||"https://riasconcept.sarl",captured_at:new Date().toISOString(),monitoring_runs:runs.results,technical_checks:checks.results,integration_status:integrations.results,search_metric_snapshots:metrics.results,ai_visibility_observations:geo.results,active_prompts:prompts.results,limitations:["GSC and GA4 data are unavailable unless authorized, verified, and present in metric_snapshots.","This model response is not a live consumer ChatGPT, Gemini, Perplexity, or Google AI Overviews result.","Do not infer rankings, traffic, clicks, impressions, backlinks, conversions, or revenue when absent."]}}
export async function handleAiSeoRequest(request:Request,url:URL,env:AiSeoEnv):Promise<Response>{
if(!env.SEO_DB)return json({success:false,code:"DB_UNAVAILABLE",error:"SEO database unavailable."},503);
const path=url.pathname.replace(/\/+$/,"");
if(request.method==="GET"&&path.endsWith("/status")){const [u,recent]=await Promise.all([usage(env),env.SEO_DB.prepare("SELECT request_id,question,answer,model,input_tokens,output_tokens,estimated_neurons,latency_ms,created_at FROM ai_seo_analyses WHERE status='success' ORDER BY id DESC LIMIT 8").all()]);return json({success:true,available:!!env.AI,model:MODEL,usage:{dateUtc:today(),requests:u.calls,requestLimit:MAX_DAILY_CALLS,estimatedNeurons:u.neurons,estimatedNeuronLimit:MAX_DAILY_NEURONS,remainingEstimatedNeurons:Math.max(0,MAX_DAILY_NEURONS-u.neurons),note:"Application estimate only; Cloudflare dashboard is authoritative for actual Neuron consumption."},recent:recent.results})}
if(request.method==="GET"&&path.endsWith("/analyses")){const rows=await env.SEO_DB.prepare("SELECT request_id,question,answer,model,input_tokens,output_tokens,estimated_neurons,latency_ms,created_at FROM ai_seo_analyses WHERE status='success' ORDER BY id DESC LIMIT 20").all();return json({success:true,analyses:rows.results})}
if(request.method==="POST"&&path.endsWith("/analyze")){
if(!env.AI)return json({success:false,code:"AI_UNAVAILABLE",error:"Cloudflare Workers AI binding is not connected."},503);
if(Number(request.headers.get("content-length")||0)>12000)return json({success:false,code:"PAYLOAD_TOO_LARGE",error:"Request too large."},413);
let body:Record<string,unknown>;try{const b:unknown=await request.json();if(!b||typeof b!=="object"||Array.isArray(b))throw Error();body=b as Record<string,unknown>}catch{return json({success:false,code:"INVALID_JSON",error:"Valid JSON required."},400)}
const question=typeof body.question==="string"?body.question.trim():"";if(question.length<8||question.length>MAX_QUESTION)return json({success:false,code:"INVALID_QUESTION",error:"Enter a question between 8 and 4,000 characters."},400);
const before=await usage(env);if(before.calls>=MAX_DAILY_CALLS||before.neurons>=MAX_DAILY_NEURONS)return json({success:false,code:"DAILY_LIMIT",error:"The application daily AI safety limit has been reached. Try after the UTC reset."},429);
const id=crypto.randomUUID(),start=Date.now(),data=await evidence(env);
const system="You are the RIAS Concept SEO Intelligence Analyst for a Moroccan B2B company providing industrial floor marking, industrial signage, and traffic-flow planning. Use only supplied evidence. Never invent rankings, traffic, impressions, clicks, backlinks, conversions, competitor positions, AI citations, or business results. Separate verified observations, missing data, hypotheses, and prioritized actions. Explain why each recommendation matters and name the metric needed to validate impact. Do not claim to have queried Google or consumer AI products. If evidence is insufficient, say so. Respond in French unless the user's question is clearly in English. Use concise professional Markdown.";
const prompt="USER QUESTION:\n"+question+"\n\nVERIFIED RIAS DATA (JSON):\n"+JSON.stringify(data);
try{const result=await env.AI.run(MODEL,{messages:[{role:"system",content:system},{role:"user",content:prompt}],max_tokens:MAX_OUTPUT,temperature:.2,chat_template_kwargs:{enable_thinking:false}});
const answer=textOf(result);if(!answer)throw Error("Empty model response");
const u=result&&typeof result==="object"&&(result as Record<string,unknown>).usage;const x=u&&typeof u==="object"?u as Record<string,unknown>:{};
const input=integer(x.prompt_tokens??x.input_tokens,tokenEstimate(system+prompt)),output=integer(x.completion_tokens??x.output_tokens,tokenEstimate(answer)),neurons=neuronEstimate(input,output),latency=Date.now()-start;
await env.SEO_DB.prepare("INSERT INTO ai_seo_analyses (request_id,usage_date,question,answer,model,input_tokens,output_tokens,estimated_neurons,latency_ms,status,created_at) VALUES (?,?,?,?,?,?,?,?,?,'success',?)").bind(id,today(),question,answer,MODEL,input,output,neurons,latency,new Date().toISOString()).run();
return json({success:true,requestId:id,answer,model:MODEL,usage:{inputTokens:input,outputTokens:output,estimatedNeurons:neurons,latencyMs:latency,estimateOnly:true}})
}catch(e){const msg=e instanceof Error?e.message:"";const safe=/quota|limit|capacity|neurons|billing|payment/i.test(msg)?"Workers AI may have reached its current allocation. Check the Cloudflare AI usage dashboard.":"AI analysis failed. Check Worker logs and try again.";
await env.SEO_DB.prepare("INSERT INTO ai_seo_analyses (request_id,usage_date,question,answer,model,latency_ms,status,error_code,created_at) VALUES (?,?,?,?,?,?,'failed',?,?)").bind(id,today(),question,"",MODEL,Date.now()-start,safe,new Date().toISOString()).run();return json({success:false,code:"AI_FAILED",error:safe,requestId:id},502)}
}
return json({success:false,code:"NOT_FOUND",error:"AI SEO endpoint not found."},404)}
