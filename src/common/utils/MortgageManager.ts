import { store } from "../stores/store";
import type Mortgage from "../types/Mortgage";
import { saveToLocalStorage } from "./HistoryManager";

export const calculateMortgage = (P: number, r: number, n: number, f: number) => {
	// Formula: M = P · [ r(1 + r)ⁿ / ((1 + r)ⁿ − 1) ]
	r = r / 100 / 12;
	n = n * f;

	// Monthly Payment
	let M: number = P * ((r * (1 + r) ** n) / ((1 + r) ** n - 1));
	M = Number(Math.round(M));

	// Total Paid
	let totalPaid = Number(Math.round((M * n)))

	// Interest Cost
	let totalInterest = Number(Math.round(totalPaid - P));

	const simulationResults: Mortgage = {
		principal: store.principalAmount,
		annual_rate: store.annualRate,
		duration: store.durationYears,
		payment_frequency: store.paymentFrequency,
		interest_rate: store.isRateFixed,
		results: {
			monthly_payment: M,
			total_paid: totalPaid,
			total_interest: totalInterest,
		},
	};

	store.calculationResults = simulationResults;

	saveToLocalStorage(store.calculationResults);
};

export const setRateFixed = (value: boolean) => {
	store.isRateFixed = value;
};
