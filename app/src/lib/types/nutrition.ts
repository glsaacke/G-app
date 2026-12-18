export type DailyNutrition = {
	daily_nutrition_id: number;
	date: string;
	cal_total: number;
	protein_total: number;
};

export type MealPreset = {
	meal_preset_id: number;
	name: string;
	cal_total: number;
	protein_total: number;
};
