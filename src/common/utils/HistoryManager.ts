import { store } from "../stores/store";
import type Mortgage from "../types/Mortgage";
import { setSelectedMortgages } from "./ComparisonManager";

export const saveToLocalStorage = (mortgageCalculation: Mortgage) => {
	store.storedData = [...store.storedData, mortgageCalculation];
	localStorage.setItem("mortgageHistory", JSON.stringify(store.storedData));
};

export const deleteItem = (itemIndex: number) => {
	store.storedData = store.storedData.filter((_, i) => i !== itemIndex);

	const indexPosition = store.selectedIndices.indexOf(itemIndex);
	if (indexPosition >= 0) {
		store.selectedIndices.splice(indexPosition, 1);
	}

	store.selectedIndices = store.selectedIndices.map((index) => (Number(index) > itemIndex ? Number(index) - 1 : Number(index)));

	setSelectedMortgages();

	localStorage.setItem("mortgageHistory", JSON.stringify(store.storedData));
};

export const deleteHistory = () => {
	store.storedData = [];
	store.selectedIndices = [];
	store.selectedMortgages = [];
	localStorage.removeItem("mortgageHistory");
};
