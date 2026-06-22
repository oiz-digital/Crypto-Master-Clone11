---
name: Enterprise API Routes
description: 8 new admin route files for enterprise features in artifacts/api-server/src/routes/
---

# Enterprise API Routes

**Route files added:**
- admin-crm.ts → /v1/admin/crm
- admin-bi.ts → /v1/admin/bi
- admin-campaigns.ts → /v1/admin/campaigns (also templates/email, templates/sms, templates/push)
- admin-marketing.ts → /v1/admin/marketing (banners, announcements, seo)
- admin-loyalty.ts → /v1/admin/loyalty (levels, points, achievements)
- admin-referral-engine.ts → /v1/admin/referral (tree, commissions, rules)
- admin-support-tickets.ts → /v1/admin/support-tickets (departments, tickets, messages, kb/articles)
- admin-promotions.ts → /v1/admin/promotions (rules, codes, usages)

**All routes protected with requireAdmin middleware.**
