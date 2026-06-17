<script lang="ts">
import { defineComponent, type PropType } from "vue";
import type Mortgage from "../types/Mortgage";
import { store } from "../store";

export default defineComponent({
	name: "AppMortgageCard",
	data() {
		return {
			store,
		};
	},

	methods: {
		removeSelectedMortgages(itemIndex:number) {
			store.selectedIndices.splice(itemIndex, 1)
			this.setSelectedMortgages();
		},
		
		setSelectedMortgages() {
			store.selectedMortgages = Array.from(store.selectedIndices).map(index => store.storedData[Number(index)]);
		}
	},

	props: {
		mortgage: {
			type: Object as PropType<Mortgage>,
			required: true,
		},
		index: {
			type: Number,
			required: true,
		}
	},
});
</script>

<template>
	<div
		class="bg-(--accent-bg)/40 border border-(--accent)/20 rounded-xl p-4 text-(--text) flex flex-col justify-between hover:border-(--accent)/40 transition-all duration-200">
		<div>
			<div class="flex justify-between items-center">
				<button class="text-xs font-semibold text-(--accent) bg-(--accent-bg) p-1 rounded-md border border-(--accent)/20">
					<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" @click="removeSelectedMortgages(index)" class="lucide lucide-x-icon lucide-x text-sm cursor-pointer"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
				</button>
				<span
					class="text-xs font-semibold uppercase tracking-widest text-(--accent) bg-(--accent-bg) px-3 py-1 rounded-md border border-(--accent)/20">
					{{ mortgage.interest_rate ? "Fixed" : "Variable" }} {{ mortgage.annual_rate }}% Rate
				</span>
			</div>

			<div class="my-4 border-t border-(--accent)/20"></div>
			
			<div class="flex flex-col gap-y-3.5">
				<div class="flex justify-between text-xs">
					<span class="">Principal:</span><span class="font-semibold text-(--text-h)">€ {{ mortgage.principal
						}}</span>
				</div>
				
				<div class="flex justify-between text-xs">
					<span class="">Duration:</span><span class="font-semibold text-(--text-h)">{{ mortgage.duration }}
						years</span>
					</div>
					
					<div class="flex justify-between text-xs">
						<span class="">Payment Frequency:</span><span class="font-semibold text-(--text-h)">{{
							mortgage.payment_frequency }} / year</span>
				</div>
			</div>

			<div class="my-4 border-t border-(--accent)/20"></div>

			<div class="flex flex-col gap-y-3.5">
				<div class="flex justify-between items-baseline">
					<span class="text-xs">Repayment:</span><span class="text-lg font-bold text-(--accent)">€ {{
						mortgage.results?.monthly_payment }}</span>
				</div>

				<div class="flex justify-between text-xs">
					<span>Total Repaid:</span><span class="font-semibold text-(--text-h)">€ {{
						mortgage.results?.total_paid }}</span>
				</div>

				<div class="flex justify-between text-xs">
					<span>Total Interest:</span><span class="font-semibold text-(--text-h)">€ {{
						mortgage.results?.total_interest }}</span>
				</div>
			</div>
		</div>
	</div>
</template>

<style></style>