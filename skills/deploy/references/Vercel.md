# Vercel

Identify team, project, source SHA, deployment ID, framework preset, build settings and environment. A deployment URL and the production hostname can serve different revisions. Check automatic production-branch promotion and the project's protection and approval settings before changing them.

- Keep Preview, staging, and Production inputs distinct. Check build-time versus runtime environment variables, build region and runtime selection where supported. Promoting a Preview creates a Production build and can assign production domains when it succeeds. To verify before routing traffic, create a staged Production deployment (for example, `vercel deploy --prod --skip-domain`), verify that deployment at its own URL, then promote that exact deployment with authority.
- Preserve the deployment ID and supported rollback target. A rollback or re-alias may restore an earlier build and its configuration snapshot; it does not restore databases, caches or external state. Confirm compatibility. Instant Rollback disables automatic production-domain assignment; verify the active deployment and how the next fix will reach it.
- Separate build queue and build time from request cold start, execution, and upstream latency. Scope builds to affected workspaces when safe, reuse reproducible build caches, and profile region or cache changes through representative cold and warm traffic. Review public versus personalized cache behavior.

Verify the requested environment's hostname, deployment identity, one affected route and a relevant auth or data request. For production acceptance, check the actual production domain. Compare errors or latency to the baseline. Scope preview results to the preview deployment.
