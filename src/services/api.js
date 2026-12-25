import * as aerolabApi from "./aerolabApi";
import * as demoApi from "./demoApi";

// ? The Aerolab API no longer responds, so the demo data is the default
const api = import.meta.env.VITE_USE_AEROLAB_API === "true" ? aerolabApi : demoApi;

export const {
	getUser,
	postPoints,
	getProducts,
	postRedeem,
	getProductsHistory
} = api;
