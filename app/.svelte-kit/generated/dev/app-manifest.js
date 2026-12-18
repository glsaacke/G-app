// empty during dev
export const immutable = [];
export const prerendered = [];

export const assets = [
	{"path":"icons/gIcon-192.png"},
	{"path":"icons/gIcon-512.png"},
	{"path":"manifest.webmanifest"},
	{"path":"robots.txt"}
];

export const routes = [
	{"id":"/","page":true,"endpoint":false},
	{"id":"/api/dailyNutrition","page":false,"endpoint":true},
	{"id":"/api/exercises","page":false,"endpoint":true},
	{"id":"/api/exercises/[id]","page":false,"endpoint":true},
	{"id":"/api/nutritionPresets","page":false,"endpoint":true},
	{"id":"/api/nutritionPresets/[id]","page":false,"endpoint":true},
	{"id":"/api/workouts/week","page":false,"endpoint":true},
	{"id":"/nutrition","page":true,"endpoint":false},
	{"id":"/workouts","page":true,"endpoint":false}
];