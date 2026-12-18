import { DATABASE_URL } from '$app/env/private';
import { neon } from '@neondatabase/serverless';

const sql = neon(DATABASE_URL);

export async function getNutritionPresets() {
	return await sql`SELECT * FROM "Meal_Presets" ORDER BY name`;
}

export async function addNutritionPreset(name: string, cal_total: number, protein_total: number) {
	const rows = await sql`
		INSERT INTO "Meal_Presets" (name, cal_total, protein_total)
		VALUES (${name}, ${cal_total}, ${protein_total})
		RETURNING *
	`;
	return rows[0];
}

export async function deleteNutritionPreset(id: number) {
	const rows = await sql`DELETE FROM "Meal_Presets" WHERE meal_preset_id = ${id} RETURNING *`;
	return rows[0] ?? null;
}
