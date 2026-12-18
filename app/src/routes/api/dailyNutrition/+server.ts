import { json } from '@sveltejs/kit';
import { getDailyNutrition, updateDailyNutrition } from '#lib/server/dailyNutrition.js';

export async function GET(): Promise<Response> {
	return json(await getDailyNutrition());
}

export async function POST({ request }): Promise<Response> {
	const { cal, protein } = await request.json();
	if (!Number.isFinite(cal) || !Number.isFinite(protein)) {
		return json({ error: 'cal and protein must be numbers' }, { status: 400 });
	}
	return json(await updateDailyNutrition(Math.round(cal), Math.round(protein)));
}
