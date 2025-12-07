<script lang="ts">
	interface Props {
		thumbnail: string;
		repoName: string;
		repoUrl: string;
		description: string;
	}

	let { thumbnail, repoName, repoUrl, description }: Props = $props();
</script>

<a
	href={repoUrl}
	target="_blank"
	rel="noopener noreferrer"
	class="group block rounded-lg border border-bd900 dark:border-bd200 bg-bg100 dark:bg-bg200 overflow-hidden transition-all hover:shadow-lg hover:border-pm500"
>
	<div class="aspect-video overflow-hidden">
		<img
			src={thumbnail}
			alt={repoName}
			class="w-full h-full object-cover transition-transform group-hover:scale-105"
		/>
	</div>
	<div class="p-4">
		<h3 class="font-semibold text-tx50 group-hover:text-pm500 transition-colors">
			{repoName}
		</h3>
		<p class="mt-2 text-sm text-tx300">
			{description}
		</p>
	</div>
</a>
