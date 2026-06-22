---
name: Enterprise Frontend Pages
description: 9 new admin pages + AdminLayout nav groups + App.tsx routes for enterprise features
---

# Enterprise Frontend Pages

**Pages created in artifacts/zebvix/src/pages/admin/:**
- crm.tsx — CRM customer table with lifecycle, risk, value scoring
- bi-dashboard.tsx — BI KPIs, trading/user/wallet analytics, charts
- support-tickets.tsx — Ticket management + Knowledge Base tab
- campaigns.tsx — Campaign CRUD + email template browser
- marketing.tsx — Banners/popups manager + Announcements
- loyalty.tsx — Loyalty levels + reward points leaderboard + achievements
- referral-engine.tsx — Referral tree, commissions, rules CRUD
- seo.tsx — Per-page SEO meta/OG/Twitter card editor
- promotions.tsx — Promo codes + promotion rules

**AdminLayout navigation groups added:** CRM & Support, Business Intelligence, Marketing & Growth (with 6 sub-items)

**App.tsx routes added:** /admin/crm, /admin/bi-dashboard, /admin/support-tickets, /admin/campaigns, /admin/marketing, /admin/loyalty, /admin/referral-engine, /admin/seo, /admin/promotions
