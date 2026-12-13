import { DATABASE_URL } from '$app/env/private';
import { neon } from '@neondatabase/serverless';

const sql = neon(DATABASE_URL);

export async function getDailyNutrition() {
    return await sql`SELECT * FROM "daily_nutrition"`;
}

export async function updateDailyNutrition(){
    
}