<script lang="ts">
import { defineComponent } from 'vue';
import { store } from '../common/stores/store';
import AppMortgageCard from './AppMortgageCard.vue';

export default defineComponent({
	name: 'AppCompairsonPanel',
	data() {
		return {
			store,
		}
	},

	components: {
		AppMortgageCard,
	}
});
</script>

<template>
	<div class="bg-(--bg) border border-(--accent)/20 rounded-3xl overflow-hidden backdrop-blur-md h-full mt-8 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
		<AppMortgageCard v-for="(mortgage, index) in store.selectedMortgages" :key="index" :mortgage="mortgage" :index="index" />
	</div>
</template>	

<style>

</style>