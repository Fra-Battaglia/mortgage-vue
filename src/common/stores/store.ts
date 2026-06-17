import { reactive } from "vue";
import type Mortgage from "../types/Mortgage";

export const store = reactive({
	principalAmount: 200000,
	annualRate: 3.5,
	durationYears: 30,
	paymentFrequency: 12,
	isRateFixed: true,

	calculationResults: null as null | Mortgage,

	storedData: JSON.parse(localStorage.getItem('mortgageHistory') || '[]') as Mortgage[],

	selectedIndices: [] as Number[],
	selectedMortgages: [] as Mortgage[],
})