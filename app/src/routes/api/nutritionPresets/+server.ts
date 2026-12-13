import { json } from '@sveltejs/kit';
import { getNutritionPresets } from '#lib/server/nutritionPresets.ts';

export async function GET(): Promise<Response> {
    return json(await getNutritionPresets());
}