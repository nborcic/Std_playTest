<script lang="ts">
	import { TableWindowDetails } from './details';

	interface Task {
		id: string;
		name: string;
		cpu: number;
		memory: number;
		status: 'running' | 'queued' | 'completed';
		priority: number;
	}

	const topTasks: Task[] = [
		{ id: '1', name: 'Data Processing Pipeline', cpu: 87, memory: 92, status: 'running', priority: 9 },
		{ id: '2', name: 'Machine Learning Training', cpu: 76, memory: 88, status: 'running', priority: 8 },
		{ id: '3', name: 'Database Index Rebuild', cpu: 65, memory: 45, status: 'running', priority: 7 },
		{ id: '4', name: 'Video Encoding Job', cpu: 58, memory: 72, status: 'running', priority: 6 },
		{ id: '5', name: 'Log Aggregation Service', cpu: 45, memory: 38, status: 'running', priority: 5 },
	];

	function getStatusColor(status: Task['status']): string {
		switch (status) {
			case 'running':
				return 'bg-green-500';
			case 'queued':
				return 'bg-yellow-500';
			case 'completed':
				return 'bg-gray-500';
			default:
				return 'bg-gray-500';
		}
	}

	function getPriorityColor(priority: number): string {
		if (priority >= 8) return 'text-red-600 font-bold';
		if (priority >= 6) return 'text-orange-600 font-semibold';
		return 'text-blue-600';
	}
</script>

<main class="flex h-full w-full flex-col bg-white p-4">
	<div class="mb-4 flex items-center justify-between border-b border-gray-200 pb-2">
		<h2 class="text-xl font-bold text-gray-800">{TableWindowDetails.meta.title}</h2>
		<span class="text-sm text-gray-500">Top 5 Most Demanding</span>
	</div>

	<div class="flex-1 overflow-y-auto">
		<div class="space-y-2">
			{#each topTasks as task, index}
				<div
					class="rounded-lg border border-gray-200 bg-gray-50 p-4 shadow-sm transition-shadow hover:shadow-md"
				>
					<div class="mb-2 flex items-center justify-between">
						<div class="flex items-center gap-3">
							<div
								class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700"
							>
								#{index + 1}
							</div>
							<div>
								<h3 class="font-semibold text-gray-800">{task.name}</h3>
								<div class="flex items-center gap-2 text-xs text-gray-500">
									<span class="flex items-center gap-1">
										<span class="h-2 w-2 rounded-full {getStatusColor(task.status)}"></span>
										{task.status}
									</span>
									<span>•</span>
									<span class="{getPriorityColor(task.priority)}">Priority: {task.priority}/10</span>
								</div>
							</div>
						</div>
					</div>

					<div class="grid grid-cols-2 gap-4">
						<!-- CPU Usage -->
						<div>
							<div class="mb-1 flex items-center justify-between text-xs text-gray-600">
								<span>CPU Usage</span>
								<span class="font-semibold">{task.cpu}%</span>
							</div>
							<div class="h-2 w-full overflow-hidden rounded-full bg-gray-200">
								<div
									class="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all"
									style="width: {task.cpu}%"
								></div>
							</div>
						</div>

						<!-- Memory Usage -->
						<div>
							<div class="mb-1 flex items-center justify-between text-xs text-gray-600">
								<span>Memory Usage</span>
								<span class="font-semibold">{task.memory}%</span>
							</div>
							<div class="h-2 w-full overflow-hidden rounded-full bg-gray-200">
								<div
									class="h-full bg-gradient-to-r from-purple-500 to-purple-600 transition-all"
									style="width: {task.memory}%"
								></div>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</main>
