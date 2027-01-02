// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const SITE = process.env.SITE ?? 'http://localhost:4321';
const BASE = (process.env.BASE ?? '/').replace(/\/?$/, '/');
const OG_IMAGE = new URL(`${BASE}og.png`, SITE).href;

// Google Analytics (GA4) tag, only when the docs workflow passes
// GA_MEASUREMENT_ID (a repository variable). Forks and local builds get none.
/** @param {string | undefined} id */
function analytics(id) {
	if (!id || !/^G-[A-Z0-9]+$/.test(id)) return [];
	return [
		{ tag: 'script', attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${id}` } },
		{
			tag: 'script',
			content: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`
		}
	];
}

// Published to GitHub Pages as a project site: https://<owner>.github.io/<repo>/.
// The Pages workflow sets SITE and BASE from the repository, so forks publish
// under their own owner and name without editing this file.
export default defineConfig({
	site: SITE,
	base: BASE,
	integrations: [
		starlight({
			title: 'file-vault',
			description: 'End-to-end encrypted, self-destructing file sharing you host on Google Cloud.',
			logo: { src: './src/assets/logo.svg' },
			favicon: '/favicon.svg',
			customCss: ['./src/styles/theme.css'],
			components: { SocialIcons: './src/components/SocialIcons.astro' },
			head: [
				{
					tag: 'script',
					attrs: { src: `${BASE}zoom.js`, defer: true }
				},
				{ tag: 'meta', attrs: { property: 'og:image', content: OG_IMAGE } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{
					tag: 'meta',
					attrs: {
						property: 'og:image:alt',
						content: 'file-vault: end-to-end encrypted file sharing with expiring, limited-use links. Self-hosted on Google Cloud Run, open source.'
					}
				},
				{ tag: 'meta', attrs: { name: 'twitter:image', content: OG_IMAGE } },
				...analytics(process.env.GA_MEASUREMENT_ID)
			],
			social: process.env.REPO_URL
				? [{ icon: 'github', label: 'GitHub', href: process.env.REPO_URL }]
				: [],
			editLink: process.env.REPO_URL
				? { baseUrl: `${process.env.REPO_URL}/edit/main/docs/` }
				: undefined,
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'How it works', slug: 'guides/how-it-works' },
						{ label: 'Security model', slug: 'guides/security' }
					]
				},
				{
					label: 'Self-hosting',
					items: [
						{ label: 'Deploy on Google Cloud', slug: 'self-hosting/gcp' },
						{ label: 'Load balancer and DNS', slug: 'self-hosting/load-balancer' },
						{ label: 'Configuration', slug: 'self-hosting/configuration' }
					]
				},
				{
					label: 'Development',
					items: [{ label: 'Local development', slug: 'development/local' }]
				},
				{
					label: 'Reference',
					items: [
						{ label: 'HTTP API', slug: 'reference/api' },
						{ label: 'Encryption format', slug: 'reference/encryption-format' }
					]
				}
			]
		})
	]
});
