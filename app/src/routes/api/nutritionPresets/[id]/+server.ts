import { json } from '@sveltejs/kit';
import { deleteNutritionPreset } from '#lib/server/nutritionPresets.js';

export async function DELETE({ params }): Promise<Response> {
	const deleted = await deleteNutritionPreset(Number(params.id));
	return deleted ? json(deleted) : json({ error: 'Not found' }, { status: 404 });
}
