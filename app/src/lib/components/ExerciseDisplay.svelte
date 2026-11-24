<script lang="ts">
    import type { Exercise } from '#lib/types/exercise.js';

    let { exercise }: { exercise: Exercise } = $props();
    let expanded = $state(false);
</script>

{#if !expanded}
<div class="exercise-container">
    <button class="exercise-button" on:click={() => expanded = true}>{exercise.name}</button>
</div>
{/if}
{#if expanded}
<div class="exercise-container-expanded">
    <button class="exercise-button" on:click={() => expanded = false}>{exercise.name} (Expanded)</button>
    <p>{exercise.category}</p>
    <p>{exercise.primary}</p>
    <p>{exercise.notes}</p>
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