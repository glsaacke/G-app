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
            <span class="iso" style="background-color: #8EFF82;">Iso</span>
        {/if}
        {#if exercise.speed}
            <span class="speed" style="background-color: #82F9FF;">Speed</span>
        {/if}
        {#if exercise.finisher}
            <span class="finisher" style="background-color: #829BFF;">Finisher</span>
        {/if}
    </div>
</div>
{/if}
{#if expanded}
<div class="exercise-container-expanded">
    <button class="exercise-button" onclick={() => expanded = false}>{exercise.name} ^</button>
    <div class="exercise-details-container">
        <p>Category: {exercise.category}</p>
        <p>Primary: {exercise.primary}</p>
        {#if exercise.secondary}
            <p>Secondary: {exercise.secondary}</p>
        {/if}
        {#if exercise.tertiary}
            <p>Tertiary: {exercise.tertiary}</p>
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
        background-color: #f9f9f9;
        width: 100%;
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 8px;
        display: flex;
        justify-content: space-between;
    }

    .exercise-container-expanded {
        background-color: #f9f9f9;
        width: 100%;
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 8px;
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
        color: white;
    }

</style>