<script lang="ts">
import { defineComponent } from "vue";
import AppMortgageResults from "./AppMortgageResults.vue";
import AppForm from "./AppForm.vue";
import { store } from "../common/stores/store";
import AppMortgageHistory from "./AppMortgageHistory.vue";
import AppComparisonPanel from "./AppComparisonPanel.vue";

export default defineComponent({
	name: 'AppMain',
	
	data() {
		return {
			store,
		};
	},

	components: {
		AppForm,
		AppMortgageResults,
		AppMortgageHistory,
		AppComparisonPanel,
	},
	
});
</script>

<template>
	<div class="container pb-8">
		<h1 class="text-4xl font-semibold text-center my-8 text-(--text-h)">
			Mortgage Calculation
		</h1>
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
			<div
				class="lg:col-span-5 bg-(--accent-bg)/40 border border-(--accent)/20 p-6 md:p-8 rounded-3xl backdrop-blur-md"
			>
				<h2 class="text-lg font-bold text-(--text-h) mb-6 tracking-wide">
					Estimator Parameters
				</h2>

				<!-- Form -->
				<AppForm />

			</div>
			<div class="lg:col-span-7 bg-(--bg) border border-(--accent)/20 rounded-3xl p-6 md:p-8 backdrop-blur-md h-full">

				<!-- Results Panel -->
				<AppMortgageResults 
					v-if="store.calculationResults"
					:results="store.calculationResults"
				/>
			</div>
		</div>

		<!-- History Panel -->
		<AppMortgageHistory />

		<!-- Comparison Panel -->
		<AppComparisonPanel v-if="store.selectedMortgages.length > 0" />
	</div>
</template>
