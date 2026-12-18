import { json } from '@sveltejs/kit';
import { addNutritionPreset, getNutritionPresets } from '#lib/server/nutritionPresets.js';

export async function GET(): Promise<Response> {
	return json(await getNutritionPresets());
}

export async function POST({ request }): Promise<Response> {
	const { name, cal_total, protein_total } = await request.json();
	if (typeof name !== 'string' || !name.trim() || !Number.isFinite(cal_total) || !Number.isFinite(protein_total)) {
		return json({ error: 'name, cal_total and protein_total are required' }, { status: 400 });
	}
	return json(await addNutritionPreset(name.trim(), Math.round(cal_total), Math.round(protein_total)));
}
