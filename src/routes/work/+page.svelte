<script lang="ts">
	import SectionHead from '$lib/components/SectionHead.svelte';

	const jobs = [
		{
			co: 'PT. SayaKaya Lahir Batin',
			role: 'Backend Engineer',
			period: 'may 2026 → now',
			location: 'Jakarta, ID',
			blurb:
				'Investment platform. Django back office by day, and the Go order service rewrite (Zagreus) — layered architecture with a transactional unit-of-work pattern, repositories sharing a single sqlx.Tx for atomic writes and full mockability.',
			wins: [
				'Built a Cooperation Agreement management system from scratch — status lifecycle, bulk-reject workflow, signed PDF delivery over email',
				'Killed N+1 queries and added composite indexes on transactions — back office noticeably faster',
				'Initiated the Zagreus order service rewrite in Go (handler → service → repository, unit-of-work over sqlx.Tx)'
			],
			stack: ['go', 'rust', 'typescript', 'django', 'postgresql']
		},
		{
			co: 'Depoguna Bangunan Online (Djabesmen Co.)',
			role: 'Backend Engineer',
			period: 'feb 2024 → apr 2026',
			location: 'Jakarta, ID',
			blurb:
				'Building materials e-commerce. Event-driven backend on Kafka, a 7-microservice system for automated data transfer, and the long march of migrating a Laravel monolith to Go.',
			wins: [
				'Re-engineered the manager application from Laravel to Go — infra costs from $25K to $16K/month (~36%)',
				'Designed the Kafka pipeline for automated store onboarding — hundreds of stores, thousands of invoices monthly from bulk Excel uploads',
				'Implemented OpenSearch as the search database — query times from 5s to <1s',
				'Wired the microservices together with gRPC, plus an FTP watchdog triggering DTO processing'
			],
			stack: ['go', 'kafka', 'grpc', 'mongodb', 'mysql', 'rabbitmq', 'opensearch']
		},
		{
			co: 'Aturjadwal.com',
			role: 'Backend Engineer · freelance',
			period: 'jul 2023 → apr 2026',
			location: 'Jakarta, ID',
			blurb:
				'Scheduling platform. Designed and built the complete backend — 81 REST endpoints across booking, payment (Midtrans) and user management.',
			wins: [
				'Architected a Redis caching layer over MongoDB — API response times from 800ms to 120ms (~85%)',
				'Set up the full AWS infrastructure: ECS, ECR, S3, CloudFront, Route 53, Nginx as reverse proxy',
				'Engineered CI/CD with GitHub Actions + Docker — ~8-minute pipeline from push to ECS deploy'
			],
			stack: ['go', 'gin', 'mongodb', 'redis', 'docker', 'aws']
		},
		{
			co: 'PT. Vidio Dot Com',
			role: 'Test Engineer Intern',
			period: 'aug 2022 → dec 2022',
			location: 'Jakarta, ID',
			blurb:
				'End-to-end testing for new features on the web app. Finding bugs, reporting them, and automating myself out of the boring parts.',
			wins: [
				'Automated internal testing with LambdaTest — 10% reduction in testing time',
				'Worked with the dev team to chase down and resolve stability issues'
			],
			stack: ['python', 'robotframework', 'jenkins', 'lambdatest']
		},
		{
			co: 'PT. Super Giga Generasi (Fotoyu)',
			role: 'Mobile Engineer Intern',
			period: 'jul 2021 → dec 2021',
			location: 'Jakarta, ID',
			blurb:
				'Built and maintained the Forky mobile app in React Native, then helped migrate it to native Android.',
			wins: [
				'Migrated Forky from React Native to native Kotlin',
				'Shipped features across 5+ cross-functional teams'
			],
			stack: ['typescript', 'react-native', 'kotlin']
		}
	];
</script>

<svelte:head><title>Work — faiz.sh</title></svelte:head>

<SectionHead
	path="~/work"
	cmd="git log --oneline --author=faiz"
	title="Work history"
	subtitle="Backend engineering in Go — event-driven systems, search infrastructure, and APIs built test-first. Started in testing and mobile, found home on the server."
/>

<div class="flex flex-col gap-6">
	{#each jobs as job (job.co)}
		<article class="overflow-hidden rounded-md border border-line bg-bg-2">
			<header
				class="flex items-center justify-between border-b border-line bg-bg-3 px-4.5 py-3.5 font-mono text-sm"
			>
				<div class="flex items-center gap-2.5">
					<span class="text-accent">●</span>
					<span class="text-fg-2">commit</span>
					<span class="text-fg-0">{job.period}</span>
				</div>
				<span class="text-fg-3">{job.location}</span>
			</header>

			<div class="grid grid-cols-[1fr_1.4fr] gap-6 p-6">
				<div>
					<div class="mb-1 font-display text-xl tracking-[-0.01em]">{job.role}</div>
					<div class="mb-3.5 font-mono text-sm text-fg-2">@ {job.co}</div>
					<div class="flex flex-wrap gap-1.5">
						{#each job.stack as tech (tech)}
							<span class="tag">{tech}</span>
						{/each}
					</div>
				</div>

				<div>
					<p class="mb-3.5 leading-[1.65] text-fg-1">{job.blurb}</p>
					<div class="mb-2 font-mono text-xs text-fg-3"># wins</div>
					<ul class="flex flex-col gap-1.5">
						{#each job.wins as win (win)}
							<li class="flex gap-2.5 text-fg-1">
								<span class="shrink-0 font-mono text-accent">+</span><span>{win}</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</article>
	{/each}
</div>

<div class="mt-12 text-center">
	<button class="btn">$ curl -O résumé.pdf</button>
</div>
