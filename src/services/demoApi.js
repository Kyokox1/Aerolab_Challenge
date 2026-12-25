import { demoProducts } from "./demoProducts";

// ? Imitates the Aerolab API and keeps the points and history in the browser
const STORAGE_KEY = "aerolab-demo";
const INITIAL_STATE = { points: 3000, history: [] };

const readState = () => {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
		return { ...INITIAL_STATE, ...saved };
	} catch {
		return INITIAL_STATE;
	}
};

const saveState = (state) =>
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

const wait = () => new Promise((resolve) => setTimeout(resolve, 300));

export const getUser = async () => {
	await wait();
	return { name: "Demo User", points: readState().points };
};

export const postPoints = async (amount) => {
	await wait();
	const state = readState();
	const points = state.points + amount;
	saveState({ ...state, points });
	return { message: "Points Added", "New Points": points };
};

export const getProducts = async () => {
	await wait();
	return demoProducts;
};

export const postRedeem = async (productId) => {
	await wait();
	const state = readState();
	const product = demoProducts.find(({ _id }) => _id === productId);
	if (!product || product.cost > state.points)
		throw new Error("The product could not be redeemed");

	const redeemed = { productId, createDate: new Date().toISOString() };
	saveState({
		points: state.points - product.cost,
		history: [
			{ ...redeemed, _id: `${Date.now()}`.slice(-8) },
			...state.history
		]
	});
	return { message: "You've redeem the product successfully" };
};

export const getProductsHistory = async () => {
	await wait();
	return readState().history.flatMap(({ productId, ...order }) => {
		const product = demoProducts.find(({ _id }) => _id === productId);
		return product ? [{ ...product, ...order }] : [];
	});
};
