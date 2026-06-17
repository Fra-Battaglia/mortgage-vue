import { store } from "../stores/store";

export const selectMortgage = (index: number) => {
	const position = store.selectedIndices.indexOf(index);
	if (position >= 0) {
		store.selectedIndices.splice(position, 1);
	} else {
		store.selectedIndices.push(index);
	}

	setSelectedMortgages();
};

export const setSelectedMortgages = () => {
	store.selectedMortgages = Array.from(store.selectedIndices).map((index) => store.storedData[Number(index)]);
};

export const removeSelectedMortgage = (itemIndex: number) => {
	store.selectedIndices.splice(itemIndex, 1);
	setSelectedMortgages();
};
