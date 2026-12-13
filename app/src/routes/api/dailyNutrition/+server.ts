import { json } from '@sveltejs/kit';
import { getDailyNutrition } from '#lib/server/dailyNutrition.ts';

export async function GET(): Promise<Response> {
    return json(await getDailyNutrition());
}