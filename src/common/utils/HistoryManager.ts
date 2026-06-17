import { store } from "../stores/store";
import type Mortgage from "../types/Mortgage";

export const saveToLocalStorage = (mortgageCalculation:Mortgage) => {
	store.storedData = [...store.storedData, mortgageCalculation];
	localStorage.setItem('mortgageHistory', JSON.stringify(store.storedData));
}

export const deleteItem = (itemIndex:number) => {
	store.storedData.filter((_, i) => i !== itemIndex);
	localStorage.setItem('mortgageHistory', JSON.stringify(store.storedData));
}

export const deleteHistory = () => {
	store.storedData = [];
	localStorage.removeItem('mortgageHistory');
}