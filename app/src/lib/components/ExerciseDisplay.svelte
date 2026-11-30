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
    <button class="exercise-button" onclick={() => expanded = true}>{exercise.name}</button>
</div>
{/if}
{#if expanded}
<div class="exercise-container-expanded">
    <button class="exercise-button" onclick={() => expanded = false}>{exercise.name} (Expanded)</button>
    <p>Category: {exercise.category}</p>
    <p>Primary: {exercise.primary}</p>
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
    }

    .exercise-container-expanded {
        background-color: #f9f9f9;
        width: 100%;
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 8px;
    }

    .exercise-button {
        border: none;
        background-color: transparent;
        cursor: pointer;
        font-weight: bold;
    }

</style>