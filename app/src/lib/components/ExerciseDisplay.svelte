<script lang="ts">
    import type { Exercise } from '#lib/types/exercise.js';

    let { exercise }: { exercise: Exercise } = $props();
    let expanded = $state(false);
    let editingNotes = $state(false);
    let notes = $state(exercise.notes);
    let notesInput = $state('');

    function startEditingNotes() {
        notesInput = notes ?? '';
        editingNotes = true;
    }

    async function saveNotes() {
        const response = await fetch(`/api/exercises/${exercise.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ notes: notesInput })
        });

        if (response.ok) {
            notes = (await response.json()).notes;
            editingNotes = false;
        }
    }
</script>

{#if !expanded}
<div class="exercise-container">
    <button class="exercise-button" onclick={() => expanded = true}>{exercise.name} v</button>
    <div class="exercise-chips-container">
        {#if exercise.isolated}
            <span class="iso" style="background-color: var(--chip-iso);">Iso</span>
        {/if}
        {#if exercise.speed}
            <span class="speed" style="background-color: var(--chip-speed);">Speed</span>
        {/if}
        {#if exercise.finisher}
            <span class="finisher" style="background-color: var(--chip-finisher);">Finisher</span>
        {/if}
    </div>
</div>
{/if}
{#if expanded}
<div class="exercise-container-expanded">
    <button class="exercise-button" style="background-color: var(--AccentTealLight); border: 1px dashed red;" onclick={() => expanded = false}>{exercise.name} ^</button>
    <div class="exercise-details-container">
        <p>Category: {exercise.category}</p>
        <p>Primary: {exercise.primary} - {exercise.primary_points}</p>
        {#if exercise.secondary}
            <p>Secondary: {exercise.secondary} - {exercise.secondary_points}</p>
        {/if}
        {#if exercise.tertiary}
            <p>Tertiary: {exercise.tertiary} - {exercise.tertiary_points}</p>
        {/if}
    </div>
    {#if editingNotes}
        <input type="text" bind:value={notesInput} />
        <button onclick={saveNotes}>Save</button>
    {:else}
        <button onclick={startEditingNotes}>Notes: {notes}</button>
    {/if}
</div>
{/if}


<style>
    .exercise-container {
        background-color: var(--background-exercise);
        width: 100%;
        padding: 10px;
        border: 1px solid var(--border-light);
        border-radius: 8px;
        display: flex;
        justify-content: space-between;
    }

    .exercise-container-expanded {
        background-color: var(--background-exercise);
        width: 100%;
        padding: 10px;
        border: 1px solid var(--border-light);
        border-radius: 8px;
        border-left: 4px solid var(--AccentTeal);
    }

    .exercise-details-container {
        display: flex;
        flex-direction: column;
        gap: 5px;
        margin: 20px 0px;
    }

    .exercise-button {
        border: none;
        background-color: transparent;
        cursor: pointer;
        font-weight: bold;
    }

    .exercise-chips-container span {
        padding: 4px 8px;
        border-radius: 8px;
        color: var(--text-inverse);
    }

</style>