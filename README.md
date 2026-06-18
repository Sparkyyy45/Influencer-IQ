# 🧠 InfluencerIQ — AI-Powered Influencer Discovery & Campaign Match Engine

[![Build Status](https://img.shields.io/badge/Build-Passing-emerald?style=flat-square)](#)
[![Unit Tests](https://img.shields.io/badge/Tests-3%20Passed-indigo?style=flat-square)](#)
[![Stack](https://img.shields.io/badge/Stack-React%2019%20%7C%20TS%20%7C%20Vite%20%7C%20Tailwind%20v4-violet?style=flat-square)](#)
[![Compliance](https://img.shields.io/badge/Compliance-DPDP%202023%20%7C%20GST%20%7C%20TDS-blue?style=flat-square)](#)

InfluencerIQ is a high-fidelity, investor-ready prototype of an enterprise-grade influencer matching platform and campaign CRM. Designed from a VC founder perspective, it solves creator campaign mismatches, anti-fraud tracking, and financial reconciliation hurdles.

It employs a dual GTM strategy: offering agency-grade algorithmic weight overrides (**Advanced Mode**) alongside a simplified vernacular interface (**Easy Mode**) optimized for local Indian MSMEs.

---

## 💎 Key Highlights & GTM Strategy

### 1. Vernacular Access & AI Voice Briefing (Hinglish/Hindi Toggle)
* **Zero Language Barrier**: Local shopkeepers can switch the matching engine between English and **Hinglish/Hindi** annotations.
* **Conversational Briefing**: Includes a simulated **AI Voice Brief** assistant. A user clicks the mic and speaks naturally (*"Jaipur me sweet shop ke liye food bloggers chahiye, budget 10k"*). The system transcribes, processes, and immediately auto-fills category (Restaurant), location, budget, and demographics.

### 2. Indian Financial Intelligence & Escrow Protection
* **TDS & GST Compliant Invoices**: Automates accounting by injecting an 18% GST ledger breakdown and calculating a **1% TDS deduction (Section 194C)** with integrated Individual PAN verification status checks.
* **Razorpay Secure UPI Checkout**: Simulates a secure Razorpay gateway interface allowing instant payments using Google Pay, PhonePe, Paytm, or a mock QR code.
* **Trust Escrow Lock**: Payments are held in a secure Escrow pool. Payout is locked until content goes online. Once verified, the creator's masked coordinates (email, phone) are decrypted (DPDP Act 2023 compliant privacy toggles).

### 3. VC Diligence & System Architecture Hub
* **Interactive System Topology Map**: Built a visual, inspectable infrastructure panel representing the production architecture (React SPA -> AWS API Gateway & Lambda -> pgvector DB RDS / SQS Queue worker pools / headles Playwright scrapers / Razorpay webhooks).
* **Live Scale Load Simulator**: Trigger simulated spikes to test system telemetry. Live charts fluctuate to reflect active SQS message queues, pgvector query latency (avg 32ms), CPU server loads, and rotating proxy pool node health.

---

## ⚙️ The Core Matching Engine

The discovery engine matches creators against campaign parameters using a transparent **Congruence Match Model** (scoring 0–100) based on five weighted dimensions:

$$\text{Match Score} = (0.30 \times \text{Audience Fit}) + (0.25 \times \text{Engagement Quality}) + (0.20 \times \text{Category Fit}) + (0.15 \times \text{Authenticity}) + (0.10 \times \text{History})$$

### Score Components
1. **Audience Fit (30% weight)**: Computes demographic alignment across age brackets, gender leanness, and top-3 geographical audience hotspots.
2. **Engagement Quality (25% weight)**: Normalizes creator engagement stats against platform-specific follower tier benchmarks (Nano creators benchmarked higher than Macro).
3. **Category Fit (20% weight)**: Checks direct tag matches or related niche tags (e.g. tech overlapping with gadgets/gaming).
4. **Authenticity (15% weight)**: Maps directly to the creator's verified genuine follower index.
5. **Historical Performance (10% weight)**: Averages past campaign outcomes (defaulting to 70 if no history is recorded).

### Audience Overlap Discount
When combining multiple creators into a campaign budget, the CRM applies an **Audience Overlap Discount** to prevent overstating unique reach:

$$\text{Adjusted Reach} = \left(\sum \text{Individual Reach}\right) \times \text{Overlap Factor}$$

Where the overlap factor scales based on the size of the shortlist:

$$\text{Overlap Factor} = \max\left(0.75, 1 - (N - 1) \times 0.05\right)$$

---

## 🛠️ Tech Stack & Architecture

```text
influencer-iq/
├── src/
│   ├── components/            # React UI Components
│   │   ├── AdminConsole.tsx       # System Diligence & Scale Simulator
│   │   ├── CampaignBriefForm.tsx  # Bilingual Form & AI Voice assistant
│   │   ├── ComparisonDrawer.tsx   # Side-by-side creator analysis
│   │   ├── CrmPipeline.tsx        # shortlists, post status & escrow releases
│   │   ├── Dashboard.tsx          # Main layout & tenant state coordinator
│   │   ├── InfluencerCard.tsx     # Visual creator profiles & yield forecasts
│   │   └── MatchInsightsModal.tsx # Radar charts, GST/TDS billing invoice
│   ├── data/
│   │   └── mockInfluencers.ts     # Curated & generated dataset (150 seeds)
│   ├── types/
│   │   └── index.ts               # Core TypeScript definitions
│   └── utils/
│       └── matchingAlgorithm.ts   # Core math models & ROI calculators
├── dist/                      # Static assets build output
└── index.html                 # App index and font load declarations
```

---

## 🚀 How to Run Locally

### 1. Prerequisite Checklist
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 2. Install Dependencies
Navigate to the project directory and install required npm packages:
```bash
npm install
```

### 3. Launch Development Server
Start the hot-reloading local development server:
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser to interact with the application.

### 4. Run Unit Tests
Execute the Vitest suite to verify algorithm calculations and GST/TDS tax deductions:
```bash
npx vitest run
```

### 5. Build for Production
Verify compilation sanity and bundle assets:
```bash
npm run build
```

---

## 🛡️ Enterprise & Regulatory Security
* **DPDP Act 2023 Compliance**: Direct creator email and phone numbers are encrypted at rest and blurred on the UI. They are only decrypted and displayed once the campaign status advances to `Contracted` or higher.
* **Razorpay Cryptographic Handshake**: Webhooks receive and parse signature signatures using HMAC-SHA256 tokens before releasing escrow funds.
* **VPC Isolation**: The scraper worker ECS container pool runs inside a private subnet, outbound routing through NAT Gateways and rotating residential proxies to enforce access safety.
