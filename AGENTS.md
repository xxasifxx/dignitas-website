# Architecture decisions

- Model Dignitas as a consortium network with reusable transaction primitives; this keeps new verticals independent without duplicating trust infrastructure.
- Keep legacy public and NFC routes resolvable during migration; printed tags and inbound links are durable commercial assets.
- Treat the six practices as shared export infrastructure rather than the top-level product taxonomy; visitors enter by role or intent.- Prospectus chapters are registered in src/components/prospectus/registry.ts and served at /prospectus/:chapter; chapters are reached by navigation, not by scrolling one long page.
