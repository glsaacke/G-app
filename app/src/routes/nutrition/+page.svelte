<script>
    import type { DailyNutrition } from
    import type { Presets }

    let dailyNutrition = $state<DailyNutrition[]>([])
    let presets = $state<Presets[]>([])
    let modalActive = $state(false);

    function getAllDailyNutrition(){
        const results = await fetch('/api/dailyNutrition', { method: 'GET' });
        let exercises: Exercise[] = await results.json();
    }

    function getAllPresets(){
        const results = await fetch('/api/exercises', { method: 'GET' });
        let exercises: Exercise[] = await results.json();
    }
</script>

{#if modalActive}
    <div class="modal-underlay"></div>
{/if}

<div class="content-container card">Nutrition</div>
<div class="card">
    <h2>Daily Numbers</h2>
    <p>{dailyNutrition[0].cal_total}</p>
    <p>{dailyNutrition[0].protein_total}</p>
    <button class="daily-add-button" onclick={() => modalActive = true}>+</button>
</div>

<!-- TODO: lift this into a new component -->
<div class="add-nutrition-modal">
    <h2>Add/Subtract</h2>
    <p>Cal: {dailyNutrition[0].cal_total}</p>
    <p>Protein: {dailyNutrition[0].protein_total}</p>

    {#each preset in presets}
        <div class="preset-container"></div>

</div>

<style>

.daily-add-button{
    border: 1px solid var(--primary)

}

.add-nutrition-modal {
    z-index: 2;
}

</style>