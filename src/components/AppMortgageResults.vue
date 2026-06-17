<script lang="ts">
import { defineComponent, type PropType } from "vue";
import type Mortgage from "../common/types/Mortgage";

export default defineComponent({
	props: {
		results: {
			type: Object as PropType<Mortgage>,
			required: true,
		},
	},
});
</script>

<template>
	<div class="flex flex-col justify-between h-full">
		<div>
			<div class="flex items-center justify-between mb-6">
				<h2 class="text-(--text-h) capitalize text-lg font-bold">Calculation Result</h2>
				<div class="flex items-center gap-2">
					<span class="text-(--text) font-medium text-sm">Interest Rate:</span>
					<span
					class="text-xs font-semibold uppercase tracking-widest text-(--accent) bg-(--accent-bg) px-3 py-1 rounded-md border border-(--accent)/20">
							{{ results.interest_rate ? "Fixed" : "Variable" }}
						</span>
				</div>
			</div>
			<div class="space-y-1">
				<p class="text-(--text) text-xs font-semibold uppercase tracking-wider">
					Estimated Payment - Monthly (12/year)
				</p>
				<p class="text-4xl md:text-5xl font-extrabold text-(--text-h) tracking-tight">
					€ {{ results.results?.monthly_payment }}
				</p>
			</div>
		</div>
		<div class="grid grid-cols-3 gap-4 border-t border-b border-(--accent)/20 py-6 my-2">
			<div>
				<span class="block text-(--text) text-xxs font-bold uppercase tracking-wider mb-1">Principal</span><span
					class="text-sm md:text-md font-bold text-(--text-h)">€ {{ results.principal }}</span>
			</div>
			<div>
				<span class="block text-(--text) text-xxs font-bold uppercase tracking-wider mb-1">Total
					Repaid</span><span class="text-sm md:text-md font-bold text-(--text-h)">€ {{
						results.results?.total_paid }}</span>
			</div>
			<div>
				<span class="block text-(--text) text-xxs font-bold uppercase tracking-wider mb-1">Interest
					Cost</span><span class="text-sm md:text-md font-bold text-(--accent)">€ {{
						results.results?.total_interest }}</span>
			</div>
		</div>
		<div class="bg-(--bg) rounded-2xl p-4 border border-(--accent)">
			<h4 class="text-xs font-bold text-(--text-h) uppercase tracking-wider mb-2">
				Parameters Verified
			</h4>
			<ul class="text-xs text-(--text) space-y-1.5">
				<li>
					• Duration set to
					<strong class="text-(--text-h)">{{ results.duration }} years</strong>
					(total of
					<strong class="text-(--text-h)">{{ results.duration * 12 }} periodic payments</strong>)
				</li>
				<li>
					• Interest calculation structured based on annual base rate of
					<strong class="text-(--text-h)">{{ results.annual_rate }}%</strong>
				</li>
				<li>
					• Configured as a
					<strong class="text-(--text-h) capitalize">{{ results.interest_rate ? "Fixed" : "Variable" }}
						rate</strong>
					schedule
				</li>
			</ul>
		</div>
	</div>
</template>
