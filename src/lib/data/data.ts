// Shape of the CV data, so a typo or missing field fails `npm run check` instead of rendering blank.
export interface Skill {
	name: string;
}
export interface Banner {
	badge: { text: string };
	title: string;
	subtitle: string;
	description: string;
	image: { src: string; alt: string; width: number; height: number };
	tags: string[];
	liveStatus?: {
		heading: string;
		badgeBase: string;
		apps: string[];
		dashboard: { url: string; text: string };
	};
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
	};
	homelabProject: Banner;
	koodAchievement: Banner;
	summary: string;
	/** Headline numbers shown under the intro on the home page. */
	highlights: { value: string; label: string }[];
	coreCompetencies: { title: string; skills: Skill[] }[];
	experience: {
		title: string;
		company: string;
		logo?: string;
		location: string;
		period: string;
		achievements: string[];
	}[];
	technicalSkills: Record<string, { skills: Skill[] }>;
	education: {
		institution: string;
		degree: string;
		location: string;
		period: string;
		distinction?: string;
		details: string[];
	}[];
	languages: { lang: string; level: string }[];
	certifications: string[];
	certificationsPage: {
		name: string;
		issuer: string;
		date: string;
		description: string;
		imageUrl: string;
		pdfUrl: string;
		tags: string[];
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
	}[];
}

export const personalInfo: PersonalInfo = {
	basic: {
		name: 'Paul Korp',
		title: 'DevOps Enthusiast',
		subtitle: 'GitOps-oriented Full-Stack Web Developer',
		email: 'paul.m.korp@gmail.com',
		location: 'Tallinn, Estonia',
		github: 'github.com/pakorp',
		linkedin: 'linkedin.com/in/paul-korp-6b5709167/'
	},

	homelabProject: {
		badge: {
			text: 'HOMELAB PROJECT'
		},
		title: 'Homelab Infrastructure',
		subtitle: 'OPNSense Router + Proxmox K3s Cluster',
		description:
			'Built a production-grade homelab to develop enterprise DevOps skills. Designed and deployed a high-availability K3s cluster across 3 Proxmox nodes, BGP peering with WAN point for ingress routes. Implemented GitOps-centric workflows with IaC: orchestration, automated provisioning, and ArgoCD with Helm charts as cluster building blocks. Achieved automated, version-controlled infrastructure that demonstrates an understanding of scalable cloud-native architectures.',
		image: {
			src: '/img/homelab-diagram.webp',
			alt: 'Homelab network architecture diagram',
			width: 3000,
			height: 1795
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
			}
		}
	},

	koodAchievement: {
		badge: {
			text: 'TOP ACHIEVEMENT'
		},
		title: 'Graduated #1 at kood/Jõhvi',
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
		{ value: '3 nodes', label: 'HA K3s cluster on Proxmox, run with GitOps' },
		{ value: '~€250k', label: 'in losses prevented through root cause analysis' }
	],

	coreCompetencies: [
		{
			title: 'DevOps & Orchestration',
			skills: [
				{ name: 'K8s (Kubernetes)' },
				{ name: 'K3s (Kubernetes)' },
				{ name: 'ArgoCD' },
				{ name: 'Docker' },
				{ name: 'High Availability Design' },
				{ name: 'Containerization' }
			]
		},
		{
			title: 'Infrastructure as Code',
			skills: [
				{ name: 'Terraform' },
				{ name: 'Ansible' },
				{ name: 'Declarative Provisioning' },
				{ name: 'Cloud Architecture' }
			]
		},
		{
			title: 'Cloud & Virtualization',
			skills: [
				{ name: 'GCP' },
				{ name: 'Proxmox VE' },
				{ name: 'KVM/QEMU' },
				{ name: 'Xen Hypervisor' },
				{ name: 'VirtualBox' }
			]
		},
		{
			title: '8D Problem Solving',
			skills: [
				{ name: 'Root Cause Analysis' },
				{ name: 'Blameless Postmortem' },
				{ name: 'Failure Mode and Effects Analysis' }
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
			skills: [
				{ name: 'Go' },
				{ name: 'Python' },
				{ name: 'JavaScript&Node.js' },
				{ name: 'SvelteKit&Tailwind' },
				{ name: 'Java' }
			]
		},
		'CI/CD & Version Control': {
			skills: [{ name: 'GitHub' }, { name: 'GitHub Actions' }, { name: 'GitLab CI/CD' }]
		},
		'Operating Systems': {
			skills: [{ name: 'Headless Linux (Debian, Ubuntu Server)' }, { name: 'Windows' }]
		},
		'Design Patterns': {
			skills: [
				{ name: 'RESTful APIs' },
				{ name: 'OOP' },
				{ name: 'IaC' },
				{ name: 'HA Systems' },
				{ name: 'DRY' }
			]
		},
		'Databases & Diagramming': {
			skills: [{ name: 'PostgreSQL' }, { name: 'MermaidJS' }, { name: 'ERDs' }]
		}
	},

	education: [
		{
			institution: 'Tallinn University of Technology (TalTech)',
			degree: "Hardware Development and Programming (Bachelor's)",
			location: 'Estonia',
			period: '2026 - Present',
			details: ['Studying alongside my role at CARIAD']
		},
		{
			institution: 'kood/Jõhvi',
			degree: 'Full-Stack Web Developer /w DevOps Specialization',
			location: 'Estonia',
			period: '2024 - 2025',
			distinction: 'Graduated #1 of Batch 4',
			details: [
				'Completed Golang, Node.js, and DevOps specialization modules',
				'Hands-on experience with Kubernetes and Google Cloud Platform'
			]
		},
		{
			institution: 'Tallinn University of Technology (TalTech)',
			degree: 'IT-Systems Development',
			location: 'Estonia',
			period: '2018',
			details: ['Completed various courses']
		}
	],

	languages: [
		{ lang: 'English', level: 'C2 (Native)' },
		{ lang: 'Estonian', level: 'C2 (Native)' },
		{ lang: 'Russian', level: 'B1 (Intermediate)' }
	],

	certifications: [
		'ITIL 4 Foundation (PeopleCert, 2026)',
		'CISCO Networking Experience (TalTech)',
		'DevOps Specialization (kood/Jõhvi)',
		'Full-Stack Web Development (kood/Jõhvi)'
	],

	certificationsPage: [
		{
			name: 'Go Module Certificate',
			issuer: 'kood/Jõhvi',
			date: '2024',
			description: 'Comprehensive Web Development course for Golang',
			imageUrl: '/img/certs/Go Module Certificate.webp',
			pdfUrl: '/img/certs/Go Module Certificate.pdf',
			tags: ['Golang', 'Go templates', 'Docker', 'PostgreSQL']
		},
		{
			name: 'DevOps Specialization',
			issuer: 'kood/Jõhvi',
			date: '2025',
			description:
				'Advanced DevOps practices including ArgoCD, Helm charts, IaC - provisioning and orchestration and GitOps-centric workflows',
			imageUrl: '/img/certs/DevOps Module Certificate.webp',
			pdfUrl: '/img/certs/DevOps Module Certificate.pdf',
			tags: ['Kubernetes', 'Terraform', 'Ansible', 'GitOps']
		},
		{
			name: 'JavaScript&NodeJS',
			issuer: 'kood/Jõhvi',
			date: '2025',
			description: 'Full-Stack Web Developer Training',
			imageUrl: '/img/certs/JavaScript Module Certificate.webp',
			pdfUrl: '/img/certs/JavaScript Module Certificate.pdf',
			tags: ['JavaScript&Node.js', 'React', 'WebSocketIO']
		},
		{
			name: 'Kood/Jõhvi Batch Graduation',
			issuer: 'kood/Jõhvi',
			date: '2025',
			description:
				'Full-stack style training featuring Go/JavaScript, Node.js, React, and modern web technologies',
			imageUrl: '/img/certs/Paul Martin Korp Batch 4 Graduation Diploma.webp',
			pdfUrl: '/img/certs/Paul Martin Korp Batch 4 Graduation Diploma.pdf',
			tags: ['Go', 'JavaScript', 'Node.js', 'React']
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
			tags: ['Next.js', 'TypeScript', 'Jira & Confluence APIs', 'AI', 'Change management']
		},
		{
			name: 'Homelab Infrastructure (WIP)',
			description:
				'Enterprise-grade homelab featuring OPNSense router and K3s cluster on Proxmox VE9 across 3 nodes. Implements GitOps principles, orchestration and provisioning. Cluster uses Helm charts and ArgoCD as a foundation.',
			imageUrl: '/img/homelab-diagram.webp',
			// status.vilde.dev is behind Authentik (private); the public view is the Grafana dashboard.
			liveUrl: 'https://metrics.vilde.dev/',
			// githubUrl: "https://github.com/pakorp/vilde-homelab" (private for now)
			tags: ['Kubernetes', 'Terraform', 'Ansible', 'Proxmox', 'OPNSense']
		},
		{
			name: 'Portfolio Website',
			description:
				'Responsive portfolio. Features dynamic routing, component-based architecture, and optimized performance with static site generation.',
			imageUrl: '/img/portfolio.svg',
			liveUrl: 'https://vilde.dev',
			githubUrl: 'https://github.com/pakorp/pakorp.github.io',
			tags: ['SvelteKit', 'TypeScript', 'TailwindCSS', 'Responsive Design']
		}
	]
};
