import { DATABASE_URL } from '$app/env/private';
import { neon } from '@neondatabase/serverless';

const sql = neon(DATABASE_URL);

export async function getExercises() {
	return await sql`SELECT * FROM "Exercises"`;
}

export async function updateExerciseNotes(id: number, notes: string | null) {
	const exercises = await sql`
		UPDATE "Exercises"
		SET notes = ${notes}
		WHERE id = ${id}
		RETURNING *
	`;

	return exercises[0] ?? null;
}