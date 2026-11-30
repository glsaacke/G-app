import { json } from '@sveltejs/kit';
import { updateExerciseNotes } from '#lib/server/exercises.js';
import type { RequestEvent } from './$types';

export async function PATCH({ params, request }: RequestEvent): Promise<Response> {
	const { notes } = await request.json();
	const exercise = await updateExerciseNotes(Number(params.id), notes);

	return exercise ? json(exercise) : json({ error: 'Exercise not found' }, { status: 404 });
}
