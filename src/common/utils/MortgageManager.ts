import { store } from "../stores/store";
import type Mortgage from "../types/Mortgage";
import { saveToLocalStorage } from "./HistoryManager";

export const calculateMortgage = (P:number, r:number, n:number, f:number) => {
	// Formula: M = P · [ r(1 + r)ⁿ / ((1 + r)ⁿ − 1) ]
	r = (r / 100) / 12
	n = n * f

	let M: number = P * (r * (1 + r) ** n / ((1 + r) ** n - 1));
	M = Number(M.toFixed(2));

	let  totalPaid = Number((M * n).toFixed(2))
	let  totalInterest = Number((totalPaid - P).toFixed(2));

	const simulationResults:Mortgage = {
		principal: store.principalAmount,
		annual_rate: store.annualRate,
		duration: store.durationYears,
		payment_frequency: store.paymentFrequency,
		interest_rate: store.isRateFixed,
		results: {
			monthly_payment: M, 
			total_paid: totalPaid, 
			total_interest: totalInterest
		},
	}

	store.calculationResults = simulationResults;

	saveToLocalStorage(store.calculationResults);
}

export const setRateFixed = (value:boolean) => {
	store.isRateFixed = value;
}