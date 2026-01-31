<script lang="ts">
	import { SystemStatsDetails } from './details';

	interface SystemMetric {
		label: string;
		value: number;
		unit: string;
		color: string;
		icon: string;
	}

	const systemMetrics = {
		cpu: { label: 'CPU Usage', value: 68, unit: '%', color: 'blue', icon: '⚡' },
		memory: { label: 'Memory', value: 76, unit: '%', color: 'purple', icon: '💾' },
		disk: { label: 'Disk Usage', value: 54, unit: '%', color: 'green', icon: '💿' },
		network: { label: 'Network', value: 42, unit: '%', color: 'orange', icon: '🌐' },
	};

	const systemInfo = {
		uptime: '12d 4h 32m',
		processes: 247,
		users: 3,
		loadAverage: '2.34, 1.89, 1.45',
	};

	function getColorClasses(color: string) {
		const colors: Record<string, { bg: string; text: string; bar: string }> = {
			blue: { bg: 'bg-blue-100', text: 'text-blue-700', bar: 'bg-blue-500' },
			purple: { bg: 'bg-purple-100', text: 'text-purple-700', bar: 'bg-purple-500' },
			green: { bg: 'bg-green-100', text: 'text-green-700', bar: 'bg-green-500' },
			orange: { bg: 'bg-orange-100', text: 'text-orange-700', bar: 'bg-orange-500' },
		};
		return colors[color] || colors.blue;
	}
</script>

<main class="flex h-full w-full flex-col bg-white p-4">
	<div class="mb-4 flex items-center justify-between border-b border-gray-200 pb-2">
		<h2 class="text-xl font-bold text-gray-800">{SystemStatsDetails.meta.title}</h2>
		<span class="text-xs text-gray-500">Live</span>
	</div>

	<div class="flex-1 overflow-y-auto">
		<!-- System Metrics Grid -->
		<div class="mb-4 grid grid-cols-2 gap-3">
			{#each Object.entries(systemMetrics) as [key, metric]}
				{@const colors = getColorClasses(metric.color)}
				<div class="rounded-lg border border-gray-200 bg-gray-50 p-3">
					<div class="mb-2 flex items-center justify-between">
						<div class="flex items-center gap-2">
							<span class="text-lg">{metric.icon}</span>
							<span class="text-sm font-medium text-gray-700">{metric.label}</span>
						</div>
						<span class="text-sm font-bold {colors.text}">{metric.value}{metric.unit}</span>
					</div>
					<div class="h-2 w-full overflow-hidden rounded-full bg-gray-200">
						<div
							class="h-full {colors.bar} transition-all"
							style="width: {metric.value}%"
						></div>
					</div>
				</div>
			{/each}
		</div>

		<!-- System Information -->
		<div class="space-y-2 rounded-lg border border-gray-200 bg-gray-50 p-3">
			<h3 class="mb-3 text-sm font-semibold text-gray-700">System Information</h3>
			
			<div class="space-y-2 text-sm">
				<div class="flex items-center justify-between">
					<span class="text-gray-600">Uptime</span>
					<span class="font-semibold text-gray-800">{systemInfo.uptime}</span>
				</div>
				<div class="flex items-center justify-between">
					<span class="text-gray-600">Running Processes</span>
					<span class="font-semibold text-gray-800">{systemInfo.processes}</span>
				</div>
				<div class="flex items-center justify-between">
					<span class="text-gray-600">Active Users</span>
					<span class="font-semibold text-gray-800">{systemInfo.users}</span>
				</div>
				<div class="flex items-center justify-between">
					<span class="text-gray-600">Load Average</span>
					<span class="font-mono text-xs font-semibold text-gray-800">{systemInfo.loadAverage}</span>
				</div>
			</div>
		</div>

		<!-- Quick Stats -->
		<div class="mt-3 grid grid-cols-3 gap-2">
			<div class="rounded-lg border border-gray-200 bg-blue-50 p-2 text-center">
				<div class="text-lg font-bold text-blue-700">1.2TB</div>
				<div class="text-xs text-gray-600">Total Storage</div>
			</div>
			<div class="rounded-lg border border-gray-200 bg-green-50 p-2 text-center">
				<div class="text-lg font-bold text-green-700">2.4GHz</div>
				<div class="text-xs text-gray-600">CPU Speed</div>
			</div>
			<div class="rounded-lg border border-gray-200 bg-purple-50 p-2 text-center">
				<div class="text-lg font-bold text-purple-700">16GB</div>
				<div class="text-xs text-gray-600">RAM Total</div>
			</div>
		</div>
	</div>
</main>
