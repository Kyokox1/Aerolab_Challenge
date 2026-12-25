// ? Simple drawings, so the demo does not depend on external images
const DRAWINGS = {
	Phones: (c) =>
		`<rect x="92" y="35" width="66" height="130" rx="10" fill="#333"/><rect x="97" y="45" width="56" height="106" rx="3" fill="${c}"/><circle cx="125" cy="158" r="4" fill="#999"/>`,
	Laptops: (c) =>
		`<rect x="60" y="50" width="130" height="85" rx="6" fill="#333"/><rect x="67" y="57" width="116" height="71" fill="${c}"/><path d="M40 138h170l-8 12H48z" fill="#999"/>`,
	Audio: (c) =>
		`<path d="M70 120v-20a55 55 0 0 1 110 0v20" fill="none" stroke="#333" stroke-width="10"/><rect x="57" y="105" width="28" height="48" rx="12" fill="${c}"/><rect x="165" y="105" width="28" height="48" rx="12" fill="${c}"/>`,
	Cameras: (c) =>
		`<rect x="95" y="50" width="50" height="22" rx="5" fill="#555"/><rect x="55" y="65" width="140" height="85" rx="10" fill="#333"/><circle cx="125" cy="107" r="32" fill="#999"/><circle cx="125" cy="107" r="23" fill="${c}"/>`,
	Gaming: (c) =>
		`<path d="M75 70h100c30 0 40 75 18 75-14 0-22-22-34-22H91c-12 0-20 22-34 22-22 0-12-75 18-75z" fill="${c}"/><path d="M80 88v24M68 100h24" stroke="#fff" stroke-width="7"/><circle cx="160" cy="108" r="6" fill="#fff"/><circle cx="174" cy="93" r="6" fill="#fff"/>`,
	"Smart Home": (c) =>
		`<rect x="85" y="45" width="80" height="110" rx="26" fill="#333"/><ellipse cx="125" cy="58" rx="34" ry="8" fill="${c}"/><path d="M95 90h60M95 105h60M95 120h60" stroke="#666" stroke-width="4"/>`,
	"Monitors & TV": (c) =>
		`<rect x="45" y="42" width="160" height="95" rx="6" fill="#333"/><rect x="52" y="49" width="146" height="81" fill="${c}"/><path d="M118 137h14v14h28v8H90v-8h28z" fill="#999"/>`,
	Drones: (c) =>
		`<path d="M70 70l110 65M180 70L70 135" stroke="#333" stroke-width="8"/><rect x="100" y="85" width="50" height="35" rx="10" fill="${c}"/><g fill="#999"><ellipse cx="70" cy="66" rx="30" ry="6"/><ellipse cx="180" cy="66" rx="30" ry="6"/><ellipse cx="70" cy="131" rx="30" ry="6"/><ellipse cx="180" cy="131" rx="30" ry="6"/></g>`
};

const draw = (category, color) =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 200">${DRAWINGS[category](color)}</svg>`
	)}`;

const PRODUCTS = [
	["Phone Mini 64GB", "Phones", 800, "#0ad4fa"],
	["Wireless Headphones", "Audio", 350, "#ff8800"],
	["Ultralight Laptop 13\"", "Laptops", 1900, "#7bdcb5"],
	["Compact Camera 4K", "Cameras", 900, "#5b8def"],
	["Classic Gamepad", "Gaming", 200, "#a3009a"],
	["Smart Speaker", "Smart Home", 250, "#0ad4fa"],
	["LED TV 43\"", "Monitors & TV", 1300, "#5b8def"],
	["Mini Drone", "Drones", 600, "#ff8800"],
	["Phone Pro 256GB", "Phones", 1500, "#a3009a"],
	["Studio Headphones", "Audio", 700, "#5b8def"],
	["Gaming Laptop 15\"", "Laptops", 2800, "#ff5a5f"],
	["Mirrorless Camera", "Cameras", 2200, "#7bdcb5"],
	["Pro Gamepad", "Gaming", 450, "#0ad4fa"],
	["Smart Speaker Max", "Smart Home", 500, "#ff8800"],
	["Curved Monitor 27\"", "Monitors & TV", 1100, "#a3009a"],
	["Camera Drone 4K", "Drones", 2500, "#5b8def"],
	["Phone Lite 32GB", "Phones", 400, "#ff8800"],
	["Kids Headphones", "Audio", 150, "#7bdcb5"],
	["Student Laptop 14\"", "Laptops", 1200, "#5b8def"],
	["Action Camera", "Cameras", 650, "#ff5a5f"],
	["Retro Gamepad", "Gaming", 300, "#ff5a5f"],
	["Smart Speaker Mini", "Smart Home", 120, "#7bdcb5"],
	["Portable Monitor 15\"", "Monitors & TV", 750, "#0ad4fa"],
	["Racing Drone", "Drones", 1400, "#a3009a"]
];

export const demoProducts = PRODUCTS.map(([name, category, cost, color], i) => ({
	_id: `demo-${i + 1}`,
	name,
	category,
	cost,
	img: { url: draw(category, color) }
}));
