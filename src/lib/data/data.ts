import type { IconName } from '#lib/components/icons/icons.ts';

// Shape of the CV data, so a typo or missing field fails `npm run check` instead of rendering blank.
// This file is content only: colours are named here (a card tone, a chip colour) and turned into
// Tailwind classes by the components (see `#lib/components/styles.ts`).
// Lists are static and rendered in order, so components key them by position: two entries may
// share a name (e.g. two TalTech degrees).

/** Colour scheme of a gradient card. */
export type Tone = 'ocean' | 'blue' | 'teal' | 'sunset' | 'amber' | 'ember';
/** Colour of a skill chip: a Tailwind palette name and shade, dark enough for its label (WCAG AA). */
export type ChipColor =
	| 'blue-600'
	| 'blue-700'
	| 'orange-700'
	| 'sky-700'
	| 'purple-600'
	| 'cyan-700'
	| 'red-600'
	| 'indigo-600'
	| 'green-500'
	| 'green-700'
	| 'gray-800'
	| 'teal-700'
	| 'yellow-500';
/** Background tint of a technical-skills group. */
export type Tint = 'green' | 'amber' | 'sky' | 'teal' | 'gold';

export interface Skill {
	name: string;
	color: ChipColor;
}
export interface Banner {
	tone: Tone;
	badge: { icon: IconName; text: string };
	title: string;
	subtitle: string;
	description: string;
	/** `zoom`: the image links to its full-size file. */
	image: { src: string; alt: string; width: number; height: number; zoom?: boolean };
	tags: string[];
	liveStatus?: {
		heading: string;
		badgeBase: string;
		apps: string[];
		dashboard: { url: string; text: string };
		/** A page of this site, shown next to the dashboard link. */
		more: { route: '/how-its-run'; text: string };
	};
}
/** One line of a panel on the "How this site is run" page; `href` points at the file that enforces it. */
export interface Practice {
	text: string;
	detail?: string;
	href?: string;
}
export interface HowItsRun {
	intro: string;
	pipeline: { title: string; detail: string }[];
	/** No `tone`: a plain dark panel, for text-heavy content where a gradient would cost contrast. */
	panels: { title: string; tone?: Tone; note?: string; items: Practice[] }[];
}
export interface PersonalInfo {
	basic: {
		name: string;
		title: string;
		subtitle: string;
		email: string;
		location: string;
		github: string;
		linkedin: string;
		/** The CV as a PDF. Not in static/: `npm run build` renders the /cv page to it (scripts/make-cv.mjs). */
		cvUrl: string;
	};
	homelabProject: Banner;
	koodAchievement: Banner;
	summary: string;
	/** Headline numbers shown under the intro on the home page. */
	highlights: { value: string; label: string }[];
	coreCompetencies: { icon: string; title: string; skills: Skill[] }[];
	experience: {
		title: string;
		company: string;
		logo?: string;
		location: string;
		period: string;
		achievements: string[];
	}[];
	technicalSkills: Record<string, { tint: Tint; skills: Skill[] }>;
	education: {
		institution: string;
		background?: string;
		degree: string;
		location: string;
		period: string;
		distinction?: string;
		details: string[];
	}[];
	languages: { lang: string; level: string; flag: string }[];
	certifications: string[];
	howItsRun: HowItsRun;
	certificationsPage: {
		name: string;
		issuer: string;
		/** The year; the certificates page filters on it. */
		date: string;
		description: string;
		imageUrl: string;
		pdfUrl: string;
		/** Broad subjects for the certificates page filter, unlike the detailed `tags` on the card. */
		topics: string[];
		tags: string[];
		tone: Tone;
	}[];
	projectsPage: {
		name: string;
		description: string;
		/** Preview image; projects without one (e.g. internal tools) list `features` instead. */
		imageUrl?: string;
		features?: string[];
		/** Shown instead of links for work that can't be linked publicly, e.g. "Internal · CARIAD". */
		context?: string;
		liveUrl?: string;
		githubUrl?: string;
		tags: string[];
		tone: Tone;
	}[];
}

const REPO = 'https://github.com/pakorp/pakorp.github.io';
const file = (path: string) => `${REPO}/blob/main/${path}`;

export const personalInfo: PersonalInfo = {
	basic: {
		name: 'Paul Korp',
		title: 'DevOps Enthusiast',
		subtitle: 'GitOps-oriented Full-Stack Web Developer',
		email: 'paul.m.korp@gmail.com',
		location: 'Tallinn, Estonia',
		github: 'github.com/pakorp',
		linkedin: 'linkedin.com/in/paul-korp-6b5709167/',
		cvUrl: '/Paul-Korp-CV.pdf'
	},

	homelabProject: {
		tone: 'ocean',
		badge: {
			icon: 'chip',
			text: 'HOMELAB PROJECT'
		},
		title: '🔧 Homelab Infrastructure',
		subtitle: 'OPNSense Router + Proxmox K3s Cluster',
		description:
			'Built a production-grade homelab to develop enterprise DevOps skills. Designed and deployed a 7-node K3s cluster on Proxmox with a separate 10GbE storage host, BGP peering with WAN point for ingress routes. Implemented GitOps-centric workflows with IaC: orchestration, automated provisioning, and ArgoCD with Helm charts as cluster building blocks. Achieved automated, version-controlled infrastructure that demonstrates an understanding of scalable cloud-native architectures.',
		image: {
			src: '/img/homelab-diagram.webp',
			alt: 'Homelab network architecture diagram',
			width: 3000,
			height: 1546,
			zoom: true
		},
		tags: ['OPNSense', 'Proxmox VE', 'K3s', 'Kubernetes', 'Network Architecture'],
		// Live ArgoCD sync/health badges served by the cluster itself (badges.vilde.dev only
		// exposes /api/badge) and the public read-only Grafana dashboard.
		liveStatus: {
			heading: 'Live from the cluster',
			badgeBase: 'https://badges.vilde.dev/api/badge',
			apps: ['portfolio', 'argocd', 'kube-prometheus-stack', 'longhorn', 'cert-manager', 'vault'],
			dashboard: {
				url: 'https://metrics.vilde.dev/',
				text: 'Open the live dashboard'
			},
			more: { route: '/how-its-run', text: 'See how this site is run' }
		}
	},

	koodAchievement: {
		tone: 'amber',
		badge: {
			icon: 'star',
			text: 'TOP ACHIEVEMENT'
		},
		title: '🏆 Graduated #1 at kood/Jõhvi',
		subtitle: 'Batch 4 - Full-Stack Developer with DevOps Specialization',
		description:
			'Invested thousands of hours to rank #1 among 90+ developers during intensive 18-month training, completing most bonus tasks. Engineered a full-stack web forum with JWT and OAuth, real-time AJAX updates. Developed a Canvas-free multiplayer game engine, implementing optimizations for a smooth experience. Migrated a k8s cluster to GCP, deploying and setting up a prod and test environment.',
		image: {
			src: '/img/koodJresults.png',
			alt: 'kood/Jõhvi Batch 4 results',
			width: 408,
			height: 306
		},
		tags: ['Go', 'NodeJS&JavaScript', 'React', 'Terraform&Ansible', 'Kubernetes']
	},

	summary:
		'Versatile and motivated, with years of experience. Passionate about building reliable, scalable systems. Always pushing myself further.',

	highlights: [
		{ value: '1000s', label: 'of stakeholders in the release programme I help govern' },
		{ value: '#1', label: 'of 90+ developers in kood/Jõhvi Batch 4' },
		{ value: '7 nodes', label: 'K3s cluster on Proxmox, run with GitOps' },
		{ value: '~€250k', label: 'in losses prevented through root cause analysis' }
	],

	coreCompetencies: [
		{
			icon: '☸️',
			title: 'DevOps & Orchestration',
			skills: [
				{ name: 'K8s (Kubernetes)', color: 'blue-600' },
				{ name: 'K3s (Kubernetes)', color: 'blue-600' },
				{ name: 'ArgoCD', color: 'orange-700' },
				{ name: 'Docker', color: 'sky-700' },
				{ name: 'High Availability Design', color: 'purple-600' },
				{ name: 'Containerization', color: 'cyan-700' }
			]
		},
		{
			icon: '🔧',
			title: 'Infrastructure as Code',
			skills: [
				{ name: 'Terraform', color: 'purple-600' },
				{ name: 'Ansible', color: 'red-600' },
				{ name: 'Declarative Provisioning', color: 'indigo-600' },
				{ name: 'Cloud Architecture', color: 'cyan-700' }
			]
		},
		{
			icon: '☁️',
			title: 'Cloud & Virtualization',
			skills: [
				{ name: 'GCP', color: 'blue-600' },
				{ name: 'Proxmox VE', color: 'orange-700' },
				{ name: 'KVM/QEMU', color: 'red-600' },
				{ name: 'Xen Hypervisor', color: 'blue-700' },
				{ name: 'VirtualBox', color: 'sky-700' }
			]
		},
		{
			icon: '⚙️',
			title: '8D Problem Solving',
			skills: [
				{ name: 'Root Cause Analysis', color: 'blue-600' },
				{ name: 'Blameless Postmortem', color: 'orange-700' },
				{ name: 'Failure Mode and Effects Analysis', color: 'red-600' }
			]
		}
	],

	experience: [
		{
			title: 'IT Services Change & Release Specialist (Digital Services)',
			company: 'CARIAD Estonia AS',
			logo: '/img/firms/cariad.webp',
			location: 'Estonia',
			period: 'January 2026 - Present',
			achievements: [
				'Coordinate change management activities for enterprise automotive infrastructure releases serving thousands of stakeholders',
				'Build and maintain the team’s own Change & Release Toolkit: a Jira- and Confluence-based web app with AI-assisted ticket review, information monitoring and deployment planning',
				'Moderate Change Advisory Board meetings and change review boards, ensuring cross-functional alignment',
				'Review and assure quality of change tickets for completeness, compliance, and implementation readiness',
				'Support major release execution across environments, validating governance and process standards',
				'Maintain audit-ready documentation with full traceability and version control',
				'Collaborate with DevOps teams, business units, and external vendors on release planning and deployment'
			]
		},
		{
			title: 'Quality Technician',
			company: 'Stoneridge Electronics',
			logo: '/img/firms/stoneridge.png',
			location: 'Estonia',
			period: 'April 2025 - December 2025',
			achievements: [
				'Identified faulty supplier components through Root Cause Analysis, preventing ~€250,000 in potential losses over 16 months',
				'Proposed process changes based on RCAs that reduced rework cases by ~90% and increased FPQ',
				'Resolved systemic MES/PLC-related defects via RCA, reducing rework to operator and supplier concerns',
				'Documented rework cases, analyzing failure modes and root causes with FMEA methodology',
				'Collected, analyzed and shared QA metrics (FAN charts, MIS reports) for continuous improvement',
				'Performed corrective actions to restore products to functional specifications',
				'Supported 8D corrective action development and ERP database management (JD Edwards, Oracle)'
			]
		},
		{
			title: 'Electronic Device Assembler',
			company: 'Stoneridge Electronics',
			logo: '/img/firms/stoneridge.png',
			location: 'Estonia',
			period: 'February 2025 - May 2025',
			achievements: [
				'Assembled electronics for Renault, Volvo Trucks Wings modules and DAF Chassis modules',
				'Reported faults and provided detailed troubleshooting information',
				'Resolved assembly operation station issues leading to increased productivity'
			]
		},
		{
			title: 'Logistics Specialist',
			company: 'Coop Eesti',
			logo: '/img/firms/coop.png',
			location: 'Estonia',
			period: 'May 2024 - February 2025',
			achievements: [
				'Managed warehouse receiving operations in multilingual environment (Estonian, Russian)',
				'Operated T3 forklift for goods re-palletizing and warehouse management'
			]
		},
		{
			title: 'Technician - Drink Canning Specialist',
			company: 'CANNERY OÜ',
			logo: '/img/firms/cannery.webp',
			location: 'Estonia',
			period: 'May 2023 - January 2024',
			achievements: [
				'Developed and implemented production processes with line setup and technical maintenance',
				'Maintained mechanical reliability of drink mixing manufacturing lines',
				'Performed preventative maintenance, calibrations, and troubleshooting',
				'Managed inventory and logistics for production support'
			]
		}
	],

	technicalSkills: {
		'Programming Languages': {
			tint: 'green',
			skills: [
				{ name: 'Go', color: 'green-700' },
				{ name: 'Python', color: 'green-700' },
				{ name: 'JavaScript&Node.js', color: 'green-500' },
				{ name: 'SvelteKit&Tailwind', color: 'green-500' },
				{ name: 'Java', color: 'green-700' }
			]
		},
		'CI/CD & Version Control': {
			tint: 'amber',
			skills: [
				{ name: 'GitHub', color: 'gray-800' },
				{ name: 'GitHub Actions', color: 'blue-600' },
				{ name: 'GitLab CI/CD', color: 'teal-700' }
			]
		},
		'Operating Systems': {
			tint: 'sky',
			skills: [
				{ name: 'Headless Linux (Debian, Ubuntu Server)', color: 'yellow-500' },
				{ name: 'Windows', color: 'blue-600' }
			]
		},
		'Design Patterns': {
			tint: 'teal',
			skills: [
				{ name: 'RESTful APIs', color: 'green-700' },
				{ name: 'OOP', color: 'purple-600' },
				{ name: 'IaC', color: 'indigo-600' },
				{ name: 'HA Systems', color: 'red-600' },
				{ name: 'DRY', color: 'indigo-600' }
			]
		},
		'Databases & Diagramming': {
			tint: 'gold',
			skills: [
				{ name: 'PostgreSQL', color: 'green-700' },
				{ name: 'MermaidJS', color: 'purple-600' },
				{ name: 'ERDs', color: 'teal-700' }
			]
		}
	},

	education: [
		{
			institution: 'Tallinn University of Technology (TalTech)',
			background: '/img/education/taltech.png',
			degree: "Hardware Development and Programming (Bachelor's)",
			location: 'Estonia',
			period: '2026 - Present',
			details: ['Studying alongside my role at CARIAD']
		},
		{
			institution: 'kood/Jõhvi',
			background: '/img/education/bugnotafeature.jpeg',
			degree: 'Full-Stack Web Developer /w DevOps Specialization',
			location: 'Estonia',
			period: '2024 - 2025',
			distinction: '🏆 Graduated Top 1 of Batch 4',
			details: [
				'Completed Golang, Node.js, and DevOps specialization modules',
				'Hands-on experience with Kubernetes and Google Cloud Platform'
			]
		},
		{
			institution: 'Tallinn University of Technology (TalTech)',
			background: '/img/education/taltech.png',
			degree: 'IT-Systems Development',
			location: 'Estonia',
			period: '2018',
			details: ['Completed various courses']
		}
	],

	languages: [
		{ lang: 'English', level: 'C2 (Native)', flag: '🇬🇧' },
		{ lang: 'Estonian', level: 'C2 (Native)', flag: '🇪🇪' },
		{ lang: 'Russian', level: 'B1 (Intermediate)', flag: '🇷🇺' }
	],

	certifications: [
		'ITIL 4 Foundation (PeopleCert, 2026)',
		'CISCO Networking Experience (TalTech)',
		'DevOps Specialization (kood/Jõhvi)',
		'Full-Stack Web Development (kood/Jõhvi)'
	],

	howItsRun: {
		intro:
			'This site is also a working example of how I like to deliver software: small changes, automated checks, signed history, and a deploy I can trace from a commit to a running pod. It is a one-person repository, so the process is deliberately lean, and the practices listed below link to the file or report behind them.',
		pipeline: [
			{
				title: 'Branch and pull request',
				detail:
					'Every change is a short-lived branch and a pull request into main. The branch ruleset forbids pushing to main directly.'
			},
			{
				title: 'Checks',
				detail:
					'Type check, lint, unit and end-to-end tests, accessibility checks and Lighthouse floors run before the push and again in CI.'
			},
			{
				title: 'Squash merge',
				detail:
					'The pull request title is a Conventional Commit and becomes the one signed commit on main, so the log reads as a changelog.'
			},
			{
				title: 'Publish',
				detail:
					'The verified build, not a rebuild, goes to GitHub Pages and into an nginx container image on GHCR.'
			},
			{
				title: 'Roll out',
				detail:
					'ArgoCD image-updater in my k3s homelab picks up the new image, usually within the hour. The home page shows the cluster status live.'
			}
		],
		panels: [
			{
				title: 'Quality gates',
				tone: 'blue',
				items: [
					{
						text: 'One command (npm run verify) runs the same checks in the pre-push hook and in CI',
						href: file('.github/workflows/ci.yml')
					},
					{
						text: 'Type check, ESLint and Prettier on every file',
						href: file('eslint.config.js')
					},
					{
						text: 'Unit tests (Vitest) and end-to-end tests (Playwright) in a real browser',
						href: file('e2e')
					},
					{
						text: 'axe-core accessibility checks on every page, against WCAG 2.1 A and AA',
						href: file('e2e/a11y.test.ts')
					},
					{
						text: 'Lighthouse score floors on every page: a regression fails the build',
						href: file('scripts/lighthouse.mjs')
					},
					{
						text: 'A test that fails on any console, Content-Security-Policy or network error',
						href: file('e2e/health.test.ts')
					}
				]
			},
			{
				title: 'Supply chain and security',
				tone: 'teal',
				items: [
					{
						text: 'Every GitHub Action pinned to a commit SHA, the Docker base image to a digest',
						href: file('docs/adr/0002-pin-the-base-image-by-digest.md')
					},
					{
						text: 'Dependabot for npm, Actions and Docker, with security updates on',
						href: file('.github/dependabot.yml')
					},
					{
						text: 'CodeQL on every change, dependency review on pull requests, and a weekly npm audit',
						href: file('.github/workflows/codeql.yml')
					},
					{
						text: 'OpenSSF Scorecard, public and rerun on every push to main',
						href: 'https://scorecard.dev/viewer/?uri=github.com/pakorp/pakorp.github.io'
					},
					{
						text: 'Signed commits required, secret scanning with push protection, private vulnerability reporting',
						href: file('SECURITY.md')
					},
					{
						text: 'A Content-Security-Policy generated at build time, and security headers from nginx',
						href: file('deploy/security-headers.conf')
					}
				]
			},
			{
				title: 'Scope and decisions',
				note: 'Required reviews, a merge queue and deployment approvers are off on purpose: there is one author and the site is static. Each decision is written down with the reason and what would change it.',
				items: [
					{
						text: 'ADR 0001: how much process this repository carries',
						detail: 'What is applied, what is left out, and when to revisit each.',
						href: file('docs/adr/0001-repository-process-scope.md')
					},
					{
						text: 'ADR 0002: pin the base image by digest',
						detail: 'Why a first Scorecard run reversed an earlier decision.',
						href: file('docs/adr/0002-pin-the-base-image-by-digest.md')
					},
					{
						text: 'ADR 0003: quality standards',
						detail: 'What "done" means for a change, and which checks enforce it.',
						href: file('docs/adr/0003-quality-standards.md')
					},
					{
						text: 'ADR 0004: check the live site',
						detail: 'How the live site says which commit it runs, and what is checked daily.',
						href: file('docs/adr/0004-check-the-live-site.md')
					}
				]
			}
		]
	},

	certificationsPage: [
		{
			name: 'Go Module Certificate',
			issuer: 'kood/Jõhvi',
			date: '2024',
			description: 'Comprehensive Web Development course for Golang',
			imageUrl: '/certs/go-module-certificate.webp',
			pdfUrl: '/certs/go-module-certificate.pdf',
			topics: ['Go'],
			tags: ['Golang', 'Go templates', 'Docker', 'PostgreSQL'],
			tone: 'blue'
		},
		{
			name: 'DevOps Specialization',
			issuer: 'kood/Jõhvi',
			date: '2025',
			description:
				'Advanced DevOps practices including ArgoCD, Helm charts, IaC - provisioning and orchestration and GitOps-centric workflows',
			imageUrl: '/certs/devops-module-certificate.webp',
			pdfUrl: '/certs/devops-module-certificate.pdf',
			topics: ['DevOps'],
			tags: ['Kubernetes', 'Terraform', 'Ansible', 'GitOps'],
			tone: 'teal'
		},
		{
			name: 'JavaScript&NodeJS',
			issuer: 'kood/Jõhvi',
			date: '2025',
			description: 'Full-Stack Web Developer Training',
			imageUrl: '/certs/javascript-module-certificate.webp',
			pdfUrl: '/certs/javascript-module-certificate.pdf',
			topics: ['JavaScript'],
			tags: ['JavaScript&Node.js', 'React', 'WebSocketIO'],
			tone: 'sunset'
		},
		{
			name: 'Kood/Jõhvi Batch Graduation',
			issuer: 'kood/Jõhvi',
			date: '2025',
			description:
				'Full-stack style training featuring Go/JavaScript, Node.js, React, and modern web technologies',
			imageUrl: '/certs/batch-4-graduation-diploma.webp',
			pdfUrl: '/certs/batch-4-graduation-diploma.pdf',
			topics: ['Go', 'JavaScript'],
			tags: ['Go', 'JavaScript', 'Node.js', 'React'],
			tone: 'amber'
		}
	],

	projectsPage: [
		{
			name: 'Change & Release Toolkit',
			context: 'Internal tool · CARIAD',
			description:
				"A web app I'm building for my Change & Release team in the Volkswagen Group ecosystem. It sits on top of Jira and Confluence and replaces several older scripts with one app and one login. It uses AI, among other things, to help with daily work: reviewing change tickets, monitoring information and planning deployments.",
			features: [
				'AI-assisted review of change tickets for completeness and readiness',
				'Information monitoring across Jira and Confluence',
				'A Jira dashboard that follows each change from evaluation to review',
				'A change calendar with release freezes, checked during ticket validation',
				'A ticket creator that turns upstream change notices into Jira tickets',
				'Generated Confluence reports and the weekly digest'
			],
			tags: ['Next.js', 'TypeScript', 'Jira & Confluence APIs', 'AI', 'Change management'],
			tone: 'ember'
		},
		{
			name: 'Homelab Infrastructure (WIP)',
			description:
				'Enterprise-grade homelab featuring OPNSense router and 7-node K3s cluster on Proxmox VE9. Implements GitOps principles, orchestration and provisioning. Cluster uses Helm charts and ArgoCD as a foundation.',
			imageUrl: '/img/homelab-diagram.webp',
			// status.vilde.dev is behind Authentik (private); the public view is the Grafana dashboard.
			liveUrl: 'https://metrics.vilde.dev/',
			// githubUrl: "https://github.com/pakorp/vilde-homelab" (private for now)
			tags: ['Kubernetes', 'Terraform', 'Ansible', 'Proxmox', 'OPNSense'],
			tone: 'teal'
		},
		{
			name: 'Portfolio Website',
			description:
				'Responsive portfolio. Features dynamic routing, component-based architecture, and optimized performance with static site generation.',
			imageUrl: '/img/portfolio.svg',
			liveUrl: 'https://vilde.dev',
			githubUrl: 'https://github.com/pakorp/pakorp.github.io',
			tags: ['SvelteKit', 'TypeScript', 'TailwindCSS', 'Responsive Design'],
			tone: 'blue'
		}
	]
};
