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
    <div class ="exercise-container-top-bar">
        <button class="exercise-button" style="background-color: var(--AccentTealLight);" onclick={() => expanded = false}>{exercise.name} ^</button>
    </div>
    <div class="exercise-body">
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
        <div class="exercise-notes-container">
            <h3>Notes</h3>
            <input type="text" bind:value={exercise.notes} />
            <button onclick={saveNotes}>Save</button>
        </div>
    </div>
</div>
{/if}


<style>
    .exercise-container, .exercise-container-expanded {
        background-color: var(--background-exercise);
        width: 100%;
        border: 1px solid var(--border-light);
        border-radius: 8px;
        border-top: 4px solid var(--card-border-light);
        border-left: 6px solid var(--card-border-light);
        border-bottom: 4px solid var(--card-border-dark);
        border-right: 4px solid var(--card-border-dark);
    }
    .exercise-container {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
    }

    .exercise-container-expanded {
        border-left: 6px solid var(--AccentTeal);
    }

    .exercise-container-top-bar {
        background-color: var(--AccentTealLight);
        padding: 10px 0;
        border-radius: 4px;
    }

    .exercise-body {
        display: flex;
        width: 100%;
        padding: 20px 0;
    }

    .exercise-details-container {
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding-left: 20px;
        width: 45%
    }

    .exercise-notes-container {
        display: flex;
        flex-direction: column;
        gap: 5px;
        width: 55%;
        border-left: 1px solid var(--Primary);
        padding-left: 20px;
    }

    .exercise-notes-container input {
        background-color: var(--TanDark);
        border: 1px solid var(--AccentBrown);
        border-radius: 4px;
        width: 60%;
        padding: 10px 5px;
        box-shadow: 0.5px 0.5px 2px 2px #b0b0b0 inset;
    }

    .exercise-notes-container button {
        width: 10%;
        background-color: var(--background-exercise);
        border: 1px solid #2E2E2C;
        border-radius: 4px;
    }

    .exercise-notes-container button:hover {
        background-color: var(--AccentTealLight)
    }

    .exercise-button {
        border: none;
        background-color: transparent;
        cursor: pointer;
        font-weight: bold;
        padding-left: 10px;
    }

    .exercise-chips-container span {
        padding: 4px 8px;
        border-radius: 8px;
        color: var(--text-inverse);
    }

</style>