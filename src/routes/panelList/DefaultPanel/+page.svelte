<script lang="ts">
	import { DefaultWindowDetails } from './DefaultWindowDetails';
</script>

<main class="relative flex h-full w-full items-center justify-center bg-gray-50">
	<div
		class="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-red-400 bg-gray-100"
		style="width: {DefaultWindowDetails.rect.w}%; height: {DefaultWindowDetails.rect.h}%;"
	>
		<!-- Red crossed diagonal lines -->
		<div class="absolute inset-0 flex items-center justify-center">
			<div class="absolute h-full w-full">
				<!-- Diagonal line from top-left to bottom-right -->
				<div
					class="absolute left-0 top-0 h-full w-1 origin-top-left rotate-45 bg-red-500"
					style="transform: translateX(50%) translateY(-50%) rotate(45deg); width: 2px;"
				></div>
				<!-- Diagonal line from top-right to bottom-left -->
				<div
					class="absolute right-0 top-0 h-full w-1 origin-top-right -rotate-45 bg-red-500"
					style="transform: translateX(-50%) translateY(-50%) rotate(-45deg); width: 2px;"
				></div>
			</div>
		</div>

		<!-- Cross pattern overlay -->
		<div class="absolute inset-0 opacity-20">
			<svg class="h-full w-full" xmlns="http://www.w3.org/2000/svg">
				<defs>
					<pattern id="crossPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
						<line x1="0" y1="0" x2="40" y2="40" stroke="red" stroke-width="2" />
						<line x1="40" y1="0" x2="0" y2="40" stroke="red" stroke-width="2" />
					</pattern>
				</defs>
				<rect width="100%" height="100%" fill="url(#crossPattern)" />
			</svg>
		</div>

		<!-- Default indicator badge -->
		<div
			class="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-2 rounded-lg bg-red-500/90 px-6 py-4 shadow-lg"
		>
			<div class="flex items-center gap-2">
				<svg
					class="h-6 w-6 text-white"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
					/>
				</svg>
				<span class="text-lg font-bold text-white">DEFAULT LAYOUT</span>
			</div>
			<p class="text-sm text-red-100">{DefaultWindowDetails.meta.title}</p>
		</div>

		<!-- Corner indicators -->
		<div class="absolute left-2 top-2 rounded bg-red-500 px-2 py-1 text-xs font-semibold text-white">
			DEFAULT
		</div>
		<div class="absolute bottom-2 right-2 rounded bg-red-500 px-2 py-1 text-xs font-semibold text-white">
			{DefaultWindowDetails.id}
		</div>
	</div>
</main>

