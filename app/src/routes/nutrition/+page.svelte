<script lang="ts">
    import { onMount } from 'svelte';
    import type { DailyNutrition, MealPreset } from '#lib/types/nutrition.js';

    let dailyNutrition = $state<DailyNutrition | null>(null);
    let presets = $state<MealPreset[]>([]);
    let modalActive = $state(false);

    let manualCal = $state(0);
    let manualProtein = $state(0);
    let portion = $state<Record<number, number>>({});

    let newName = $state('');
    let newCal = $state(0);
    let newProtein = $state(0);

    let cal = $derived(dailyNutrition?.cal_total ?? 0);
    let protein = $derived(dailyNutrition?.protein_total ?? 0);

    onMount(async () => {
        const [daily, p] = await Promise.all([getDailyNutrition(), getPresets()]);
        dailyNutrition = daily[0] ?? null;
        presets = p;
    });

    async function getDailyNutrition(): Promise<DailyNutrition[]> {
        const results = await fetch('/api/dailyNutrition', { method: 'GET' });
        return await results.json();
    }

    async function getPresets(): Promise<MealPreset[]> {
        const results = await fetch('/api/nutritionPresets', { method: 'GET' });
        return await results.json();
    }

    async function adjustTotals(calDelta: number, proteinDelta: number) {
        const results = await fetch('/api/dailyNutrition', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cal: calDelta, protein: proteinDelta })
        });
        if (results.ok) dailyNutrition = await results.json();
    }

    async function applyManual(sign: 1 | -1) {
        await adjustTotals(sign * manualCal, sign * manualProtein);
        manualCal = 0;
        manualProtein = 0;
    }

    async function applyPreset(preset: MealPreset) {
        const fraction = portion[preset.meal_preset_id] ?? 1;
        await adjustTotals(preset.cal_total * fraction, preset.protein_total * fraction);
    }

    async function addPreset() {
        if (!newName.trim()) return;
        const results = await fetch('/api/nutritionPresets', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: newName, cal_total: newCal, protein_total: newProtein })
        });
        if (results.ok) {
            presets = [...presets, await results.json()].sort((a, b) => a.name.localeCompare(b.name));
            newName = '';
            newCal = 0;
            newProtein = 0;
        }
    }

    async function deletePreset(id: number) {
        const results = await fetch(`/api/nutritionPresets/${id}`, { method: 'DELETE' });
        if (results.ok) presets = presets.filter((p) => p.meal_preset_id !== id);
    }
</script>

{#if modalActive}
    <div class="modal-underlay" role="presentation" onclick={() => (modalActive = false)}></div>
{/if}

<div class="content-container card">Nutrition</div>
<div class="card">
    <h2>Daily Numbers</h2>
    <p>Cal: {cal}</p>
    <p>Protein: {protein}</p>
    <button class="daily-add-button" onclick={() => (modalActive = true)}>+</button>
</div>

<!-- TODO: lift this into a new component -->
{#if modalActive}
    <div class="add-nutrition-modal card">
        <h2>Add/Subtract</h2>
        <p>Cal: {cal}</p>
        <p>Protein: {protein}</p>

        <div class="manual">
            <input type="number" bind:value={manualCal} placeholder="Cal" />
            <input type="number" bind:value={manualProtein} placeholder="Protein" />
            <button onclick={() => applyManual(1)}>Add</button>
            <button onclick={() => applyManual(-1)}>Subtract</button>
        </div>

        <h3>Presets</h3>
        {#each presets as preset (preset.meal_preset_id)}
            {@const fraction = portion[preset.meal_preset_id] ?? 1}
            <div class="preset-container">
                <span>{preset.name} ({Math.round(preset.cal_total * fraction)} cal, {Math.round(preset.protein_total * fraction)} g)</span>
                <input
                    type="range"
                    min="0.25"
                    max="2"
                    step="0.25"
                    value={fraction}
                    oninput={(e) => (portion[preset.meal_preset_id] = Number(e.currentTarget.value))}
                />
                <span>{fraction}x</span>
                <button onclick={() => applyPreset(preset)}>Add</button>
                <button onclick={() => deletePreset(preset.meal_preset_id)}>Delete</button>
            </div>
        {/each}

        <h3>New preset</h3>
        <div class="manual">
            <input type="text" bind:value={newName} placeholder="Name" />
            <input type="number" bind:value={newCal} placeholder="Cal" />
            <input type="number" bind:value={newProtein} placeholder="Protein" />
            <button onclick={addPreset}>Save preset</button>
        </div>

        <button onclick={() => (modalActive = false)}>Close</button>
    </div>
{/if}

<style>
.daily-add-button {
    border: 1px solid var(--primary);
}

.add-nutrition-modal {
    z-index: 2;
    position: fixed;
    top: 10%;
    left: 50%;
    transform: translateX(-50%);
    max-height: 80vh;
    overflow-y: auto;
}

.modal-underlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1;
}

.preset-container,
.manual {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    flex-wrap: wrap;
}
</style>
