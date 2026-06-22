---
name: Enterprise DB Schema
description: Enterprise tables added to lib/db/src/schema/enterprise.ts and exported via index.ts
---

# Enterprise DB Schema

**Why:** Prompt 9 enterprise upgrade required CRM, campaigns, loyalty, referral, support, SEO, analytics tables.

**Tables created:**
- CRM: crm_customers, crm_notes, crm_tags, crm_customer_tags, crm_segments, crm_segment_members, customer_events
- Support: support_departments, support_tickets, support_ticket_messages, knowledge_base_articles
- Campaigns: campaigns, campaign_logs, email_templates, sms_templates, push_templates
- Marketing: marketing_banners, announcements, seo_settings
- Loyalty: loyalty_levels, reward_points, reward_transactions, achievements, user_achievements
- Referral: referral_tree, referral_commission_rules, referral_commissions
- Promotions: promotion_rules, promo_codes, promo_code_usages
- Analytics: business_metrics, analytics_reports

**How to apply:** After any schema change run `pnpm --filter @workspace/db run push` then restart api-server workflow.
