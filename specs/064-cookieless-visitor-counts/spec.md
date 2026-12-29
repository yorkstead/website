# Feature: Cookieless visitor counts

- **Spec ID:** 064-cookieless-visitor-counts
- **Date:** 2026-12-28
- **Status:** Review. Written with the implementation at Brandon's direct request, outside the usual orchestrator handoff; not yet reviewed by the orchestrator.
- **Owner:** Brandon York

## Problem
Brandon wants today's unique visitors and contact-form starts for yorkstead.com on a phone widget that reads PostHog. The site sends PostHog nothing.

## Decision needed
Spec 055 removed analytics and `AGENTS.md` says not to re-add them. Merging this makes a narrow exception. If Brandon accepts it, `AGENTS.md` should record the exception; this change leaves that file alone.

## Requirements
- Count page views and unique daily visitors, with no cookies, browser storage or person profiles.
- Send one `contact_form_started` event per page load when a visitor first focuses a contact form field. Never send field contents.
- Mask advertising click ids. Keep autocapture, session recording, surveys, feature flags and external scripts off.
- Allow only the configured PostHog origin in `connect-src`. Leave `script-src` unchanged.
- With either environment variable missing, the site behaves as it does today.
- Say what is counted on the privacy page.

## Non-goals
Dashboards, a database, server-side events, form-submission tracking, and events for the nonprofit form.

## Known limits
- The daily hash can count people behind one address with the same browser as one visitor, and the same person again on another day or device.
- Ad blockers can hide some visits.
