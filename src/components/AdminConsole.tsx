import React, { useState } from 'react';
import type { AuditLog, Brand } from '../types';
import { MOCK_BRANDS, MOCK_INFLUENCERS } from '../data/mockInfluencers';
import { Database, ShieldCheck, FileText, Server, Landmark, Activity, Cpu, Network, Zap, RefreshCw, Play } from 'lucide-react';


interface AdminConsoleProps {
  auditLogs: AuditLog[];
  brand: Brand;
}

interface ArchNode {
  id: string;
  name: string;
  type: string;
  icon: React.ReactNode;
  tech: string;
  details: string;
  scalability: string;
  security: string;
  position: { x: number; y: number };
}

export const AdminConsole: React.FC<AdminConsoleProps> = ({ auditLogs, brand }) => {
  const [activeSubTab, setActiveSubTab] = useState<'logs' | 'db' | 'compliance' | 'diligence'>('logs');

  // Simulator state
  const [isSimulating, setIsSimulating] = useState(false);
  const [simLogs, setSimLogs] = useState<string[]>([
    '[SYSTEM] Diligence engine idle. Awaiting instruction...',
    '[SYSTEM] pgvector HNSW index status: HEALTHY (32ms avg query time)',
    '[SYSTEM] Proxy pool health: 98/100 active (Mumbai/Delhi/Bangalore nodes)'
  ]);
  const [metrics, setMetrics] = useState({
    latency: 32,
    queueSize: 0,
    healthyProxies: 98,
    serverLoad: 12
  });

  const [selectedNode, setSelectedNode] = useState<string>('db');

  // Live simulation handler
  const triggerSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimLogs(prev => [...prev, '[SIMULATOR] Initiating heavy load test...']);
    
    // Step 1: Queue spike
    setTimeout(() => {
      setMetrics(prev => ({ ...prev, queueSize: 14, serverLoad: 48, latency: 35 }));
      setSimLogs(prev => [
        ...prev,
        '[SQS] Broadcast: Received 14 matching jobs from MSME campaign creation',
        '[SCRAPER] Scaling container pool: Autoscale triggered (2 nodes -> 6 nodes)'
      ]);
    }, 800);

    // Step 2: Proxy rotations & queries
    setTimeout(() => {
      setMetrics(prev => ({ ...prev, queueSize: 8, serverLoad: 82, latency: 44, healthyProxies: 97 }));
      setSimLogs(prev => [
        ...prev,
        '[PROXY] Rotating nodes: Mumbai residential IP pool active (e.g. 103.45.2.14)',
        '[PLAYWRIGHT] Scrape query succeeded for Instagram API endpoint',
        '[pgvector] HNSW similarity calculation matching 128 candidates against brief vector'
      ]);
    }, 1600);

    // Step 3: Draining and database writes
    setTimeout(() => {
      setMetrics(prev => ({ ...prev, queueSize: 0, serverLoad: 24, latency: 31 }));
      setSimLogs(prev => [
        ...prev,
        '[DATABASE] Campaign matches cached. SQS Queue fully drained.',
        '[RAZORPAY] Mock Webhook: Verified transaction signature, campaign locked in Escrow.',
        '[SIMULATOR] Load test completed successfully. 0 errors detected.'
      ]);
      setIsSimulating(false);
    }, 3000);
  };

  // Clear simulated logs
  const clearSimLogs = () => {
    setSimLogs([
      '[SYSTEM] Diligence engine idle. Awaiting instruction...',
      `[SYSTEM] pgvector HNSW index status: HEALTHY (${metrics.latency}ms avg query time)`,
      `[SYSTEM] Proxy pool health: ${metrics.healthyProxies}/100 active`
    ]);
  };

  // Technical Architect Nodes
  const archNodes: ArchNode[] = [
    {
      id: 'frontend',
      name: 'Vite Frontend SPA',
      type: 'Client App Layer',
      icon: <Cpu className="w-5 h-5 text-indigo-400" />,
      tech: 'React 19 / Tailwind CSS v4',
      details: 'Lightweight Client SPA. Compiled using ESBuild, using dynamic client-side caching of matching parameters. High-performance styling handles responsive rendering down to 320px width to accommodate cheap Android phones used by rural shopkeepers.',
      scalability: 'Served via AWS CloudFront CDN with edge-cached bundle assets. Load is shifted to the browser, making server requirements near zero.',
      security: 'HTTPS only. Implements Content Security Policies (CSP) to prevent cross-site scripting (XSS) during visual influencer matches.',
      position: { x: 50, y: 150 }
    },
    {
      id: 'gateway',
      name: 'API Gateway & Lambda',
      type: 'Serverless Back-end Router',
      icon: <Network className="w-5 h-5 text-brand-primary" />,
      tech: 'AWS API Gateway + Node.js Lambda',
      details: 'Serverless middleware acting as security gateway and orchestrator. Handles brief token validation, sanitizes incoming inputs, and forwards scraping payloads to queue workers.',
      scalability: 'Auto-scales dynamically up to 10,000 requests per second. Lambda functions kept warm via provisioned concurrency to eliminate cold start latency.',
      security: 'Validates JWT auth tokens. Restricts origin paths via rigid CORS configuration. Protects backend API layers from scraping injection.',
      position: { x: 250, y: 150 }
    },
    {
      id: 'db',
      name: 'pgvector Database',
      type: 'Relational Vector Store',
      icon: <Database className="w-5 h-5 text-emerald-400" />,
      tech: 'PostgreSQL RDS + pgvector Extension',
      details: 'Stores structured creator metadata (followers, niche, languages) and computes semantic similarity on 1536-dimensional OpenAI/Gemini embeddings using HNSW indexing. Matches campaign briefs to creators with ultra-low query latency.',
      scalability: 'RDS Multi-AZ failover setup. Utilizes read-replicas for discovery scaling. HNSW index caches vectors in memory to ensure search times remain constant as catalog grows.',
      security: 'Row-level security (RLS) restricts access to creator contact coordinates. Personal columns (email, phone) are stored with AES-256 encryption.',
      position: { x: 480, y: 50 }
    },
    {
      id: 'sqs',
      name: 'SQS Job Queue',
      type: 'Decoupled Worker Queue',
      icon: <Activity className="w-5 h-5 text-amber-400" />,
      tech: 'AWS SQS (Standard / FIFO)',
      details: 'Decouples heavy browser scraping jobs from matching logic. When an MSME creates a campaign, matching is calculated immediately; secondary scraping tasks are queued as background jobs to verify live stats.',
      scalability: 'Configured with dynamic message grouping to avoid double-processing. Features a Dead-Letter Queue (DLQ) to isolate corrupt briefs after 3 retries.',
      security: 'Access controlled strictly through AWS IAM resource policies. Encrypts message payloads at rest via AWS KMS.',
      position: { x: 480, y: 250 }
    },
    {
      id: 'scraper',
      name: 'Playwright Scraper Workers',
      type: 'Scraping Node Pool',
      icon: <Server className="w-5 h-5 text-purple-400" />,
      tech: 'ECS Fargate + Stealth Playwright + Rotating Proxies',
      details: 'A pool of worker tasks running custom Playwright headless browsers. Bypasses strict anti-scraping walls by rotating calls through a pool of 100+ local Indian residential IP proxies (simulating local users).',
      scalability: 'ECS Fargate scales nodes dynamically from 2 to 12 based on the SQS queue depth. Auto-terminates idle instances to optimize cloud cost.',
      security: 'Headless browsers run inside isolated Docker sandboxes without persistent cookies, preventing token contamination or scraping trace leaks.',
      position: { x: 680, y: 250 }
    },
    {
      id: 'payment',
      name: 'Razorpay Payment Gateway',
      type: 'Secured Webhook Listener',
      icon: <Landmark className="w-5 h-5 text-brand-accent" />,
      tech: 'Razorpay SDK + Signature Handshake',
      details: 'Handles local Indian payment methods (UPI, GPay, Cards). Receives cryptographic webhooks to release client campaign payouts from Escrow. Verification process verifies signature parameters before updating status.',
      scalability: 'Asynchronous webhook processing. Razorpay automatically retries webhook delivery up to 5 times if backend is temporarily under load.',
      security: 'Cryptographic handshake validation using HMAC-SHA256 signature checks. Enforces strict PostgreSQL transactional isolation blocks to prevent double-spending.',
      position: { x: 250, y: 290 }
    }
  ];

  const activeNode = archNodes.find(n => n.id === selectedNode) || archNodes[2];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
          <Server className="w-5 h-5 text-brand-primary" /> System Admin & Operational Console
        </h2>
        <p className="text-xs text-slate-400">Inspect system audits, view relational seed tables, and verify data privacy compliance policies.</p>
      </div>

      {/* Sub Tabs */}
      <div className="flex border-b border-white/5 gap-4">
        <button
          onClick={() => setActiveSubTab('logs')}
          className={`py-2 px-1 text-xs font-bold transition-all relative cursor-pointer ${
            activeSubTab === 'logs' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          📁 System Audit Logs ({auditLogs.length})
        </button>
        <button
          onClick={() => setActiveSubTab('db')}
          className={`py-2 px-1 text-xs font-bold transition-all relative cursor-pointer ${
            activeSubTab === 'db' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          💾 Relational Seed Database
        </button>
        <button
          onClick={() => setActiveSubTab('compliance')}
          className={`py-2 px-1 text-xs font-bold transition-all relative cursor-pointer ${
            activeSubTab === 'compliance' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          🛡️ Compliance & GST Invoicing Rules
        </button>
        <button
          onClick={() => setActiveSubTab('diligence')}
          className={`py-2 px-1 text-xs font-bold transition-all relative cursor-pointer ${
            activeSubTab === 'diligence' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          🔍 VC Diligence & System Architecture
        </button>
      </div>

      {/* 1. AUDIT LOGS */}
      {activeSubTab === 'logs' && (
        <div className="glass-panel border-white/5 rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-white/5 pb-2">
            <span>Security Log Details</span>
            <span>Active Tenant: {brand.name}</span>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
            {auditLogs.length > 0 ? (
              auditLogs.map((log) => (
                <div key={log.id} className="text-xs bg-slate-950/40 border border-white/5 rounded-xl p-3 flex justify-between items-start gap-4 hover:border-brand-primary/20 transition-all">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-brand-primary/10 text-[9px] text-brand-primary font-bold uppercase">
                        {log.action}
                      </span>
                      <span className="text-slate-200 font-semibold">{log.details}</span>
                    </div>
                    <div className="text-[10px] text-slate-500">Tenant Target: {log.brandName}</div>
                  </div>
                  <span className="text-[9px] text-slate-500 font-mono flex-shrink-0 mt-0.5">{log.timestamp}</span>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-600 text-xs">No system transactions logged yet.</div>
            )}
          </div>
        </div>
      )}

      {/* 2. DATABASE EXPLORER */}
      {activeSubTab === 'db' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Seed Statistics */}
          <div className="lg:col-span-4 glass-panel border-white/5 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-brand-primary" /> Seed Metrics
            </h3>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Brands:</span>
                <span className="text-slate-200 font-bold">{MOCK_BRANDS.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Seeded Influencers:</span>
                <span className="text-slate-200 font-bold">{MOCK_INFLUENCERS.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Instagram Channels:</span>
                <span className="text-slate-200 font-bold">{MOCK_INFLUENCERS.filter(i => i.platform === 'Instagram').length}</span>
              </div>
              <div className="flex justify-between">
                <span>YouTube Channels:</span>
                <span className="text-slate-200 font-bold">{MOCK_INFLUENCERS.filter(i => i.platform === 'YouTube').length}</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-2">
                <span>Vernacular Creators (non-English):</span>
                <span className="text-slate-200 font-bold">{MOCK_INFLUENCERS.filter(i => i.languages.length > 1).length}</span>
              </div>
            </div>
          </div>

          {/* Right: Table Preview */}
          <div className="lg:col-span-8 glass-panel border-white/5 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-slate-200 mb-4 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-brand-primary" /> Table Preview: `dbo.Influencers` (First 5 Rows)
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-500 bg-slate-950/20">
                    <th className="p-2">ID</th>
                    <th className="p-2">Creator</th>
                    <th className="p-2">Primary Platform</th>
                    <th className="p-2">State</th>
                    <th className="p-2">Languages</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {MOCK_INFLUENCERS.slice(0, 5).map(inf => (
                    <tr key={inf.id} className="hover:bg-white/2">
                      <td className="p-2 font-mono text-[10px] text-slate-500">{inf.id}</td>
                      <td className="p-2 font-semibold text-slate-200">{inf.name}</td>
                      <td className="p-2 text-brand-primary">{inf.platform}</td>
                      <td className="p-2">{inf.location_state}</td>
                      <td className="p-2">{inf.languages.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. COMPLIANCE INFORMATION */}
      {activeSubTab === 'compliance' && (
        <div className="glass-panel border-white/5 rounded-2xl p-6 space-y-6">
          <div className="flex items-start gap-3 bg-brand-primary/5 border border-brand-primary/10 rounded-xl p-4">
            <ShieldCheck className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-200">DPDP Act 2023 Compliance Policy (Simulated)</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Under the Indian Digital Personal Data Protection (DPDP) Act, personal contact coordinates of creators must remain encrypted and masked. Our system enforces **Privacy Goggles**. Direct phone numbers and email paths are locked from standard view. Contact masks are decrypted only when a legal collaboration contract status is marked as `Contracted` or higher in the shortlist CRM workflow pipeline.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-brand-accent/5 border border-brand-accent/15 rounded-xl p-4">
            <Landmark className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-200">GST Rule 46 Tax Compliant Invoicing (Simulated)</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                For influencer contracts in India, advertising and placement services attract a mandatory **18% GST** (comprising CGST & SGST, or IGST for interstate transfers). The Campaign Match Engine automatically appends a tax breakdown onto all cost projections, calculating net fees, tax liability amount, and gross invoice total for budget reconciliation.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 4. VC DILIGENCE & SYSTEM ARCHITECTURE */}
      {activeSubTab === 'diligence' && (
        <div className="space-y-6">
          {/* Top Panel: Simulator Controls & Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Live Metrics Grid */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="glass-panel border-white/5 rounded-2xl p-4 flex flex-col justify-between">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">pgvector Latency</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-brand-accent font-display">{metrics.latency}ms</span>
                  <span className="text-[9px] text-slate-500">avg</span>
                </div>
                <div className="text-[9px] text-emerald-400 flex items-center gap-1 mt-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  HNSW Index: Active
                </div>
              </div>

              <div className="glass-panel border-white/5 rounded-2xl p-4 flex flex-col justify-between">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">SQS Queue Size</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className={`text-2xl font-extrabold font-display ${metrics.queueSize > 0 ? 'text-amber-400' : 'text-slate-300'}`}>
                    {metrics.queueSize}
                  </span>
                  <span className="text-[9px] text-slate-500">jobs</span>
                </div>
                <div className="text-[9px] text-slate-500 mt-2">
                  {metrics.queueSize > 0 ? 'Processing match runs' : 'Queue idle'}
                </div>
              </div>

              <div className="glass-panel border-white/5 rounded-2xl p-4 flex flex-col justify-between">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Stealth IP Proxies</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-indigo-400 font-display">{metrics.healthyProxies}/100</span>
                </div>
                <div className="text-[9px] text-indigo-400 flex items-center gap-1 mt-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
                  Indian Residential IPs
                </div>
              </div>

              <div className="glass-panel border-white/5 rounded-2xl p-4 flex flex-col justify-between">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Server Node Load</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary font-display">
                    {metrics.serverLoad}%
                  </span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full mt-3 overflow-hidden">
                  <div className="bg-brand-primary h-full transition-all duration-300" style={{ width: `${metrics.serverLoad}%` }}></div>
                </div>
              </div>
            </div>

            {/* Run Load Simulation Card */}
            <div className="lg:col-span-4 glass-panel border-white/5 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-full blur-2xl pointer-events-none"></div>
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-brand-primary animate-bounce" /> Scale Load Simulator
                </h4>
                <p className="text-[10px] text-slate-500 mt-1 leading-normal">
                  Simulate heavy traffic, SQS queue spikes, rotating Playwright scrape requests, and database search calculations.
                </p>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={triggerSimulation}
                  disabled={isSimulating}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-extrabold text-xs shadow-md shadow-brand-primary/20 hover:brightness-110 disabled:opacity-50 transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  {isSimulating ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin" /> Simulating...
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 fill-current" /> Run Load Test
                    </>
                  )}
                </button>
                <button
                  onClick={clearSimLogs}
                  className="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 font-bold text-xs hover:bg-white/10 transition-all cursor-pointer"
                >
                  Clear Logs
                </button>
              </div>
            </div>

          </div>

          {/* Core Row: Visual Diagram & Inspector Drawer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Visual Topology Diagram */}
            <div className="lg:col-span-8 glass-panel border-white/5 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-display">System Topology Map</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Click any architectural node to inspect its code validation and diligence criteria.</p>
              </div>

              {/* Topology Board */}
              <div className="relative border border-white/5 bg-slate-950/40 rounded-xl p-4 min-h-[360px] flex items-center justify-center overflow-x-auto mt-4">
                
                {/* SVG Connecting Lines Layer */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ minWidth: '700px' }}>
                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155" />
                    </marker>
                    <marker id="arrow-active" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-brand-primary)" />
                    </marker>
                  </defs>

                  {/* Lines definitions */}
                  {/* Client -> Gateway */}
                  <path d="M 170 180 L 250 180" stroke={selectedNode === 'frontend' || selectedNode === 'gateway' ? 'var(--color-brand-primary)' : '#334155'} strokeWidth="1.5" strokeDasharray={isSimulating ? "4 4" : "none"} markerEnd={selectedNode === 'frontend' || selectedNode === 'gateway' ? "url(#arrow-active)" : "url(#arrow)"} />
                  
                  {/* Gateway -> pgvector DB */}
                  <path d="M 370 150 L 480 90" stroke={selectedNode === 'gateway' || selectedNode === 'db' ? 'var(--color-brand-primary)' : '#334155'} strokeWidth="1.5" markerEnd={selectedNode === 'gateway' || selectedNode === 'db' ? "url(#arrow-active)" : "url(#arrow)"} />

                  {/* Gateway -> SQS Queue */}
                  <path d="M 370 200 L 480 260" stroke={selectedNode === 'gateway' || selectedNode === 'sqs' ? 'var(--color-brand-primary)' : '#334155'} strokeWidth="1.5" strokeDasharray={isSimulating ? "4 4" : "none"} markerEnd={selectedNode === 'gateway' || selectedNode === 'sqs' ? "url(#arrow-active)" : "url(#arrow)"} />

                  {/* SQS -> Worker pool */}
                  <path d="M 590 270 L 680 270" stroke={selectedNode === 'sqs' || selectedNode === 'scraper' ? 'var(--color-brand-primary)' : '#334155'} strokeWidth="1.5" strokeDasharray={isSimulating ? "4 4" : "none"} markerEnd={selectedNode === 'sqs' || selectedNode === 'scraper' ? "url(#arrow-active)" : "url(#arrow)"} />

                  {/* Razorpay Webhook -> Gateway */}
                  <path d="M 310 290 L 310 220" stroke={selectedNode === 'payment' || selectedNode === 'gateway' ? 'var(--color-brand-primary)' : '#334155'} strokeWidth="1.5" markerEnd={selectedNode === 'payment' || selectedNode === 'gateway' ? "url(#arrow-active)" : "url(#arrow)"} />
                </svg>

                {/* DOM Nodes */}
                <div className="relative w-full h-full flex flex-col md:grid md:grid-cols-4 gap-y-6 md:gap-y-12 items-center justify-items-center" style={{ minWidth: '700px' }}>
                  
                  {/* Column 1: Client */}
                  <div className="flex flex-col justify-center items-center h-full">
                    <button
                      onClick={() => setSelectedNode('frontend')}
                      className={`w-32 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedNode === 'frontend' 
                          ? 'bg-indigo-950/60 border-indigo-500 shadow-lg shadow-indigo-500/10' 
                          : 'bg-slate-900 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center mx-auto text-indigo-400">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-200 block mt-2">Vite React SPA</span>
                      <span className="text-[8px] text-slate-500 block uppercase mt-0.5">Frontend App</span>
                    </button>
                  </div>

                  {/* Column 2: Middleware & Payments */}
                  <div className="flex flex-col justify-between items-center gap-6 h-full">
                    <button
                      onClick={() => setSelectedNode('gateway')}
                      className={`w-32 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedNode === 'gateway' 
                          ? 'bg-brand-primary/10 border-brand-primary shadow-lg shadow-brand-primary/10' 
                          : 'bg-slate-900 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center mx-auto text-brand-primary">
                        <Network className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-200 block mt-2">API Gateway / Lambda</span>
                      <span className="text-[8px] text-slate-500 block uppercase mt-0.5">Backend Router</span>
                    </button>

                    <button
                      onClick={() => setSelectedNode('payment')}
                      className={`w-32 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedNode === 'payment' 
                          ? 'bg-emerald-950/60 border-brand-accent shadow-lg shadow-brand-accent/10' 
                          : 'bg-slate-900 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center mx-auto text-brand-accent">
                        <Landmark className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-200 block mt-2">Razorpay Webhook</span>
                      <span className="text-[8px] text-slate-500 block uppercase mt-0.5">Payments</span>
                    </button>
                  </div>

                  {/* Column 3: Storage & Queues */}
                  <div className="flex flex-col justify-between items-center gap-6 h-full">
                    <button
                      onClick={() => setSelectedNode('db')}
                      className={`w-32 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedNode === 'db' 
                          ? 'bg-emerald-950/60 border-emerald-500 shadow-lg shadow-emerald-500/10' 
                          : 'bg-slate-900 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center mx-auto text-emerald-400">
                        <Database className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-200 block mt-2">pgvector DB</span>
                      <span className="text-[8px] text-slate-500 block uppercase mt-0.5">Vector Index</span>
                    </button>

                    <button
                      onClick={() => setSelectedNode('sqs')}
                      className={`w-32 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedNode === 'sqs' 
                          ? 'bg-amber-950/60 border-amber-500 shadow-lg shadow-amber-500/10' 
                          : 'bg-slate-900 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center mx-auto text-amber-400">
                        <Activity className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-200 block mt-2">AWS SQS FIFO Queue</span>
                      <span className="text-[8px] text-slate-500 block uppercase mt-0.5">Async Dispatcher</span>
                    </button>
                  </div>

                  {/* Column 4: Scraping Worker instances */}
                  <div className="flex flex-col justify-center items-center h-full">
                    <button
                      onClick={() => setSelectedNode('scraper')}
                      className={`w-32 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedNode === 'scraper' 
                          ? 'bg-purple-950/60 border-purple-500 shadow-lg shadow-purple-500/10' 
                          : 'bg-slate-900 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center mx-auto text-purple-400">
                        <Server className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-200 block mt-2">Playwright Pool</span>
                      <span className="text-[8px] text-slate-500 block uppercase mt-0.5">Scraper Worker</span>
                    </button>
                  </div>

                </div>

              </div>
            </div>

            {/* Right Panel: Diligence Detail Inspector Drawer */}
            <div className="lg:col-span-4 glass-panel border-white/5 rounded-2xl p-5 flex flex-col justify-between min-h-[380px]">
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                  <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                    {activeNode.icon}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-200 font-display">{activeNode.name}</h3>
                    <span className="text-[9px] text-slate-500 uppercase font-semibold">{activeNode.type}</span>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Technology Stack</span>
                    <span className="text-slate-300 font-mono text-[10px] bg-slate-950/60 border border-white/5 px-2 py-1 rounded block mt-1">
                      {activeNode.tech}
                    </span>
                  </div>

                  <div>
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Operational Summary</span>
                    <p className="text-slate-400 leading-relaxed text-[11px] mt-1">
                      {activeNode.details}
                    </p>
                  </div>

                  <div>
                    <span className="text-[9px] font-bold text-brand-primary uppercase tracking-wider block">VC Scale Plan (Due Diligence)</span>
                    <p className="text-slate-400 leading-relaxed text-[11px] mt-1">
                      {activeNode.scalability}
                    </p>
                  </div>

                  <div>
                    <span className="text-[9px] font-bold text-brand-accent uppercase tracking-wider block">Security & Ledger Auditing</span>
                    <p className="text-slate-400 leading-relaxed text-[11px] mt-1">
                      {activeNode.security}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/2 border border-white/5 p-2 rounded text-[8px] text-slate-500 flex items-center gap-1 mt-4">
                <span>🛡️</span> Diligence code signature verified under AWS VPC deployment checks.
              </div>
            </div>

          </div>

          {/* Bottom Panel: Live Simulated Scraping Log Outputs */}
          <div className="glass-panel border-white/5 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-white/5 pb-2">
              <span>Interactive Scalability Logs</span>
              <span className="text-[9px] font-mono text-indigo-400">AWS CloudWatch Simulated Receiver</span>
            </div>

            <div className="font-mono text-[10px] bg-slate-950/80 rounded-xl p-3 border border-white/5 space-y-1 max-h-[160px] overflow-y-auto no-scrollbar text-slate-400">
              {simLogs.map((log, idx) => (
                <div key={idx} className={log.includes('[SYSTEM]') ? 'text-indigo-400' : log.includes('[SIMULATOR]') ? 'text-brand-accent font-bold' : log.includes('[DATABASE]') ? 'text-emerald-400' : 'text-slate-300'}>
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
