<script lang="ts">
import { defineComponent } from 'vue';
import { store } from '../store';

export default defineComponent({
	name: 'AppMortgageHistory',

	data() {
		return {
			store,
		}
	},

	methods: {
		deleteItem(itemIndex:number) {
			const history = store.storedData;
			history.splice(itemIndex, 1)
			
			localStorage.setItem('mortgageHistory', JSON.stringify(history));
		},

		deleteHistory() {
			store.storedData = [];
			localStorage.removeItem('mortgageHistory');
		},

		selectMortgage(index:number) {
			if (store.selectedIndices.includes(index)) {
				store.selectedIndices.splice(index, 1)
			} else {store.selectedIndices.push(index)}

			this.setSelectedMortgages();
		},

		setSelectedMortgages() {
			store.selectedMortgages = Array.from(store.selectedIndices).map(index => store.storedData[Number(index)]);
		}
	}
});
</script>

<template>
	<div class="lg:col-span-7 bg-(--bg) border border-(--accent)/20 rounded-3xl overflow-hidden backdrop-blur-md h-full mt-8">
		<div v-if="store.storedData.length != 0">
			<div class="px-6 py-6 flex items-center justify-between">
				<div>
					<h2 class="text-lg font-bold text-(--text-h) tracking-wide">History</h2>
					<p class="text-sm">Select items to compare them side-by-side</p>
				</div>

				<button class="bg-(--accent) text-white py-2 px-4 rounded-lg uppercase text-sm font-bold cursor-pointer tracking-wide" @click="deleteHistory">Delete All</button>

			</div> 
			<div class="overflow-x-auto">
				<table class="w-full text-sm border-collapse">
					<thead class="uppercase text-xs px-6">
						<tr class="bg-(--accent-bg)">
							<th class="px-4 py-2 text-start w-0">Compare</th>
							<th class="px-4 py-2 text-start">Principal</th>
							<th class="px-4 py-2 text-start">Interest</th>
							<th class="px-4 py-2 text-start">Duration</th>
							<th class="px-4 py-2 text-start">Frequency</th>
							<th class="px-4 py-2 text-start">Rate</th>
							<th class="px-4 py-2 text-start">Payment</th>
							<th class="px-4 py-2 text-start w-0">Action</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="(mortgage, index) in store.storedData" :key="index" class="border-y border-(--accent)/20 first:border-t-0 last:border-b-0">
							<td class="px-4 py-3 text-nowrap text-center"><input type="checkbox" name="selectedMortgage" :id="`mortgage-${index}`" :checked="store.selectedIndices.includes(index)" @change="selectMortgage(index)"></td>
							<td class="px-4 py-3 text-nowrap">€ {{ mortgage.principal }}</td>
							<td class="px-4 py-3 text-nowrap">{{ mortgage.annual_rate }}%</td>
							<td class="px-4 py-3 text-nowrap">{{ mortgage.duration }} years</td>
							<td class="px-4 py-3 text-nowrap">{{ mortgage.payment_frequency }} months / year</td>
							<td class="px-4 py-3 text-nowrap">
								<span class="text-xs font-semibold uppercase tracking-widest text-(--accent) bg-(--accent-bg) px-3 py-1 rounded-md border border-(--accent)/20">
									{{ mortgage.interest_rate ? "Fixed" : "Variable" }}
								</span>
							</td>
							<td class="px-4 py-3 text-nowrap">€ {{ mortgage.results?.monthly_payment }}</td>
							<td class="px-4 py-3 text-nowrap text-center flex items-center justify-center">
								<div class="p-1 text-(--accent) hover:bg-(--accent)/20 rounded">
									<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" @click="deleteItem(index)" class="lucide lucide-x-icon lucide-x text-sm cursor-pointer"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
								</div>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</div>
		<div v-else class="px-6 py-6 flex items-center justify-center">No simulations saved yet</div>
	</div>
</template>	

<style>

</style>