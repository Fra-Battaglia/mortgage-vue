<script lang="ts">
import { defineComponent, type PropType } from "vue";
import { store } from "../common/stores/store";
import type Mortgage from "../common/types/Mortgage";
import { removeSelectedMortgage, setSelectedMortgages } from "../common/utils/ComparisonManager";

export default defineComponent({
	name: "AppMortgageCard",
	data() {
		return {
			store,
		};
	},

	methods: {
		removeSelectedMortgage,
		setSelectedMortgages,
	},

	props: {
		mortgage: {
			type: Object as PropType<Mortgage>,
			required: true,
		},
		index: {
			type: Number,
			required: true,
		},
	},
});
</script>

<template>
	<div class="bg-(--bg) border border-(--accent) rounded-xl p-4 text-(--text) flex flex-col justify-between hover:border-(--accent) transition-all duration-200">
		<div>
			<div class="flex justify-between items-center">
				<button class="text-xs font-semibold text-(--accent) hover:bg-(--accent) hover:text-(--bg) p-1 rounded-md">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="1em"
						height="1em"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						@click="removeSelectedMortgage(index)"
						class="lucide lucide-x-icon lucide-x text-sm cursor-pointer">
						<path d="M18 6 6 18" />
						<path d="m6 6 12 12" />
					</svg>
				</button>
				<span
					class="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-md border text-(--bg)"
					:class="mortgage.interest_rate ? 'border-(--success) dark:text-(--success) bg-(--success-bg)' : 'border-(--warning) dark:text-(--warning) bg-(--warning-bg)'">
					{{ mortgage.interest_rate ? "Fixed" : "Variable" }} Rate {{ mortgage.annual_rate }}%
				</span>
			</div>

			<div class="my-4 border-t border-(--accent)/50"></div>

			<div class="flex flex-col gap-y-3.5">
				<div class="flex justify-between text-xs">
					<span class="">Principal:</span><span class="font-semibold text-(--text-h)">€ {{ mortgage.principal }}</span>
				</div>

				<div class="flex justify-between text-xs">
					<span class="">Duration:</span><span class="font-semibold text-(--text-h)">{{ mortgage.duration }} years</span>
				</div>

				<div class="flex justify-between text-xs">
					<span class="">Payment Frequency:</span><span class="font-semibold text-(--text-h)">{{ mortgage.payment_frequency }} / year</span>
				</div>
			</div>

			<div class="my-4 border-t border-(--accent)/50"></div>

			<div class="flex flex-col gap-y-3.5">
				<div class="flex justify-between items-baseline">
					<span class="text-xs">Repayment:</span><span class="text-lg font-bold text-(--accent)">€ {{ mortgage.results?.monthly_payment.toFixed(2) }}</span>
				</div>

				<div class="flex justify-between text-xs">
					<span>Total Repaid:</span><span class="font-semibold text-(--text-h)">€ {{ mortgage.results?.total_paid }}</span>
				</div>

				<div class="flex justify-between text-xs">
					<span>Total Interest:</span><span class="font-semibold text-(--text-h)">€ {{ mortgage.results?.total_interest }}</span>
				</div>
			</div>
		</div>
	</div>
</template>

<style></style>
