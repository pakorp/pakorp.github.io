<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Banner from '#lib/components/Banner.svelte';
	import Experience from '#lib/components/ExperienceTimeline.svelte';
	import Education from '#lib/components/Education.svelte';
	import LanguagesList from '#lib/components/LanguagesList.svelte';
	import TechnicalSkills from '#lib/components/TechnicalSkills.svelte';

	const { name, title, subtitle } = personalInfo.basic;
</script>

<Seo title="{name} | {title}" description="{name}: {subtitle}. {personalInfo.summary}" />

<Hero />
<Banner banner={personalInfo.homelabProject} />
<Banner banner={personalInfo.koodAchievement} circles={1} />
<TechnicalSkills />
<Experience />
<div class="grid gap-12 lg:grid-cols-3">
	<Education />
	<LanguagesList />
</div>
