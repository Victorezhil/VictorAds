# VictorAds - Production Security, Privacy, Ads.txt & Legal System

VictorAds is a production-grade web application architecture built with Next.js 14, React, Tailwind CSS, Firebase (Authentication, Firestore, Storage, Cloud Functions), and Razorpay Webhook Payment verification.

## Key Features

- **Pre-Build Secret Protection**: Automated scanner (`npm run scan:secrets`) checking source code for exposed API keys, private keys, database passwords, and credentials before production builds.
- **Default-Deny Firebase Security Rules**: Production `firestore.rules` and `storage.rules` protecting user privacy and preventing client-side state mutation of billing, revenue, and admin roles.
- **Ads.txt & App-Ads.txt Diagnostics**: Public IAB compliant `/ads.txt` and `/app-ads.txt` with an admin diagnostic inspector at `/admin/ads-txt`.
- **Comprehensive Legal & Compliance Pages**:
  - Privacy Policy (21 Sections)
  - Terms of Service (22 Sections)
  - Cookie Policy & Preference Manager (`ConsentManager`)
  - Refund Policy
  - Advertising Policy
  - 9-Step Account Deletion Workflow (`/delete-account`)
  - Personal Data JSON Export (`/data-export`)
  - Security Overview (`/security`)
  - Report Abuse Form with Rate Limiting (`/report-abuse`)
  - Copyright / DMCA Policy (`/copyright`)
  - Third-Party Services Registry (`/third-party-services`)
  - Open Source Licenses (`/licenses`)

## Quick Start

```bash
# Install dependencies
npm install

# Run pre-build secret scan
npm run scan:secrets

# Run production readiness checker
npm run check:production

# Start development server
npm run dev

# Run unit tests
npm test

# Build for production
npm run build
```

## Security & Privacy Notice

No real production secrets or credentials are saved in Git. Configure environment variables in `.env.local` or host runtime settings as documented in `.env.example`.
