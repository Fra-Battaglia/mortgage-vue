<script lang="ts">
import { defineComponent } from "vue";
import { store } from "../store";
import type Mortgage from "../types/Mortgage";

export default defineComponent({
	name: 'AppForm',

	data() {
		return {
			principalAmount: store.principalAmount,
			annualRate: store.annualRate,
			durationYears: store.durationYears,
			paymentFrequency: store.paymentFrequency,
			isRateFixed: store.isRateFixed,
			
			calculationResults: store.calculationResults,

			// storedData: JSON.parse(localStorage.getItem('mortgageHistory') || '[]'),
		}
	},

	methods: {
		calculateMortgage(P:number, r:number, n:number, f:number) {
			// Formula: M = P · [ r(1 + r)ⁿ / ((1 + r)ⁿ − 1) ]
			r = (r / 100) / 12
			n = n * f

			let M: number = P * (r * (1 + r) ** n / ((1 + r) ** n - 1));
			M = Number(M.toFixed(2));

			let  totalPaid = Number((M * n).toFixed(2))
			let  totalInterest = Number((totalPaid - P).toFixed(2));

			const simulationResults:Mortgage = {
				principal: this.principalAmount,
				annual_rate: this.annualRate,
				duration: this.durationYears,
				payment_frequency: this.paymentFrequency,
				interest_rate: this.isRateFixed,
				results: {
					monthly_payment: M, 
					total_paid: totalPaid, 
					total_interest: totalInterest
				},
			}

			store.calculationResults = simulationResults;

			this.saveToLocalStorage(store.calculationResults);
		},

		setRateFixed(value:boolean) {
			this.isRateFixed = value;
		},

		saveToLocalStorage(mortgageCalculation:Mortgage) {
			store.storedData = [...store.storedData, mortgageCalculation];
			localStorage.setItem('mortgageHistory', JSON.stringify(store.storedData));
		},
	}


});

</script>

<template>
	<form class="space-y-6" @submit.prevent="calculateMortgage(principalAmount, annualRate, durationYears, paymentFrequency)">
		<div class="flex flex-col w-full">
			<label
				for="input-principal-amount"
				class="block text-sm font-semibold text-(--text) mb-1.5"
				>Principal Amount</label
			>
			<div class="relative rounded-lg">
				<div
					class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
				>
					<span class="text-(--text) sm:text-sm">€</span>
				</div>
				<input
					id="input-principal-amount"
					class="block w-full rounded-lg bg-(--code-bg)/40 border-(--border) text-(--text-h) placeholder-(--text) focus:border-(--accent) focus:ring-(--accent) sm:text-sm transition-all duration-200 py-2.5 pl-8 pr-4 border"
					aria-invalid="false"
					type="number"
					min="1000"
					max="10000000"
					placeholder="200,000"
					required
					v-model="principalAmount"
				/>
			</div>
		</div>
		<div class="grid grid-cols-2 gap-4">
			<div class="flex flex-col w-full">
				<label
					for="input-annual-rate"
					class="block text-sm font-semibold text-(--text) mb-1.5"
					>Annual Rate</label
				>
				<div class="relative rounded-lg">
					<input
						id="input-annual-rate"
						class="block w-full rounded-lg bg-(--code-bg)/40 border-(--border) text-(--text-h) placeholder-(--text) focus:border-(--accent) focus:ring-(--accent) sm:text-sm transition-all duration-200 py-2.5 pl-4 pr-12 border"
						aria-invalid="false"
						type="number"
						min="0.1"
						max="25"
						step="0.05"
						placeholder="3.5"
						required
						v-model="annualRate"
					/>
					<div
						class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
					>
						<span class="text-(--text) sm:text-sm">%</span>
					</div>
				</div>
			</div>
			<div class="flex flex-col w-full">
				<label
					for="input-duration"
					class="block text-sm font-semibold text-(--text) mb-1.5"
					>Duration</label
				>
				<div class="relative rounded-lg">
					<input
						id="input-duration"
						class="block w-full rounded-lg bg-(--code-bg)/40 border-(--border) text-(--text-h) placeholder-(--text) focus:border-(--accent) focus:ring-(--accent) sm:text-sm transition-all duration-200 py-2.5 pl-4 pr-12 border"
						aria-invalid="false"
						type="number"
						min="1"
						max="40"
						step="1"
						placeholder="30"
						required
						v-model="durationYears"
					/>
					<div
						class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
					>
						<span class="text-(--text) sm:text-sm">Years</span>
					</div>
				</div>
			</div>
		</div>
		<div class="flex flex-col w-full">
			<label
				for="installments-select"
				class="block text-sm font-semibold text-(--text) mb-1.5"
				>Payment Frequency</label
			>
			<select
				id="installments-select"
				class="block w-full rounded-lg bg-(--code-bg)/40 border border-(--border) text-(--text-h) placeholder-(--text) focus:border-(--accent) focus:ring-(--accent) sm:text-sm py-2.5 px-3 transition-all duration-200"
				v-model="paymentFrequency"
			>
				<option :value=12 selected>
					Monthly (12/year)
				</option>
				<!-- <option :value=24>Semi-Monthly (24/year)</option>
				<option :value=26>Bi-Weekly (26/year)</option>
				<option :value=52>Weekly (52/year)</option> -->
			</select>
		</div>
		<div class="flex flex-col w-full">
			<span
				class="block text-sm font-semibold text-(--text) mb-2"
				id="toggle-interest-rate-flag-label"
				>Interest Rate</span
			>
			<div
				class="flex items-center space-x-3 bg-(--code-bg)/40 border border-(--border) p-1.5 rounded-lg w-fit"
			>
				<button
					type="button"
					role="switch"
					:aria-checked="isRateFixed"
					aria-labelledby="toggle-interest-rate-flag-label"
					:class="`px-4 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${isRateFixed ? 'bg-(--accent) text-white' : 'text-(--text) hover:text-(--text-h)'}`"
					@click="setRateFixed(true)"
				>
					Fixed</button
				><button
					type="button"
					role="switch"
					:aria-checked="!isRateFixed"
					aria-labelledby="toggle-interest-rate-flag-label"
					:class="`px-4 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${!isRateFixed ? 'bg-(--accent) text-white' : 'text-(--text) hover:text-(--text-h)'} `"
					@click="setRateFixed(false)"
				>
					Variable
				</button>
			</div>
		</div>
		<button
			type="submit"
			class="w-full bg-(--accent) text-white font-bold text-sm tracking-wider uppercase py-3.5 px-4 rounded-xl shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-(--accent) focus:ring-offset-2 focus:ring-offset-(--bg) cursor-pointer"
		>
			Calculate Simulation
		</button>
	</form>
</template>

<style>

</style>