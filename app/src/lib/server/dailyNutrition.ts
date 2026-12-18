import { DATABASE_URL } from '$app/env/private';
import { neon } from '@neondatabase/serverless';

const sql = neon(DATABASE_URL);

export async function getDailyNutrition() {
	return await sql`SELECT * FROM "Daily_Nutrition" WHERE date = CURRENT_DATE`;
}

// Adds (or subtracts, with negative values) to today's totals, creating the row if needed.
export async function updateDailyNutrition(cal: number, protein: number) {
	const updated = await sql`
		UPDATE "Daily_Nutrition"
		SET cal_total = GREATEST(cal_total + ${cal}, 0),
			protein_total = GREATEST(protein_total + ${protein}, 0)
		WHERE date = CURRENT_DATE
		RETURNING *
	`;
	if (updated[0]) return updated[0];

	const inserted = await sql`
		INSERT INTO "Daily_Nutrition" (date, cal_total, protein_total)
		VALUES (CURRENT_DATE, GREATEST(${cal}, 0), GREATEST(${protein}, 0))
		RETURNING *
	`;
	return inserted[0];
}
