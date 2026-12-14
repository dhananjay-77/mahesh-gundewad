# Deploy the static site on Vercel

The build uses Node.js 24, the committed pnpm lockfile and npm run build. next.config.mjs enables static export and directory URLs. vercel.json uses the Other preset and publishes out/. There are no application functions, server credentials or external runtime services.

## GitHub deployment

1. Check all files against the content guide and confirm the advocate's permission for public release. Review the [Vercel Hobby plan](https://vercel.com/docs/plans/hobby). Hobby is limited to personal, non-commercial use. A professional practice website may require a different plan or host.
2. Create or use the intended GitHub repository. Commit the source, public assets, documentation, package.json, pnpm-lock.yaml and vercel.json. Keep generated archives, out/, .next/ and node_modules/ out of Git. No GitHub remote is preconfigured.
3. In [Vercel's GitHub integration](https://vercel.com/docs/deployments/git/vercel-for-github), import that repository. Grant access only as needed. Select the project root, Node 24 and the Other preset. Keep the build command npm run build and output directory out. Use the locked pnpm version for installation. If needed, enable Corepack in the build environment or set the install command to npx --yes pnpm@11.25.0 install --frozen-lockfile.
4. Configure the production branch, usually main. Confirm Vercel system variables are exposed to the build or set the verified domain directly in src/data/site-config.ts. No manual backend variables are necessary.
5. Review a preview deployment before merging. Check /, /mr/, /profile/, /education/, /experience/, both article languages, /gallery/, /contact/, the PDFs and a missing URL. Confirm the build publishes static files only. Do not add a catch-all rewrite to index.html.
6. Connect the verified domain and HTTPS in Vercel. Rebuild for production and follow SEO-SETUP.md. Pushes to the connected production branch trigger automatic deployments. Other branches can produce previews. Review preview access settings separately.
7. Keep the previous working deployment available for rollback. To reverse a bad content change, revert the commit and redeploy.

The local out/ folder has localhost metadata until built for a real production origin. Uploading that preview unchanged would publish the wrong canonical URLs. Always build from source on Vercel.
