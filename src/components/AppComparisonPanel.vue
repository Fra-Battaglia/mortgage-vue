<script lang="ts">
import { defineComponent } from "vue";
import { store } from "../common/stores/store";
import AppMortgageCard from "./AppMortgageCard.vue";

export default defineComponent({
	name: "AppCompairsonPanel",
	data() {
		return {
			store,
		};
	},

	components: {
		AppMortgageCard,
	},
});
</script>

<template>
	<div class="bg-(--accent-bg) border border-(--accent) rounded-3xl overflow-hidden backdrop-blur-md h-full mt-8">
		<div class="px-6 py-6 flex items-center justify-between">
			<div>
				<h2 class="text-lg font-bold text-(--text-h) tracking-wide">Compare your options</h2>
				<!-- <p class="text-sm">Select items to compare them side-by-side</p> -->
			</div>
		</div>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6 md:p-8 pt-0 md:pt-0">
			<AppMortgageCard v-for="(mortgage, index) in store.selectedMortgages" :key="index" :mortgage="mortgage" :index="index" />
		</div>
	</div>
</template>

<style></style>
