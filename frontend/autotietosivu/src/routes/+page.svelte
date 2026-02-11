<script>
  export let data;
  let cars = data.cars || [];

  let showAddForm = false;

  // Lomakemuuttujat
  let newBrand = "";
  let newModel = "";
  let newYear = "";
  let newFuel = "";
  let newImage = "";
  let newDetails = "";

  // Suodatus
  let filterBrand = "";
  let filterYear = "";
  let filterFuel = "";

  // Kommentit ja laajennus
  let commentText = {};
  let expanded = {};

  function toggleExpand(id) {
    expanded[id] = !expanded[id];
  }

  function addCar() {
    if (!newBrand || !newModel || !newYear || !newFuel) return;

    // Luo uusi auto-objekti
    const car = {
      id: Date.now(),
      brand: newBrand,
      model: newModel,
      year: newYear,
      fuel: newFuel,
      image: newImage || "https://via.placeholder.com/220x120.png?text=Auto",
      details: newDetails,
      comments: []
    };

    // Päivitä cars kokonaan, jotta Svelte renderöi uudelleen
    cars = [...cars, car];

    // Tyhjennä lomake
    newBrand = newModel = newYear = newFuel = newImage = newDetails = "";
    showAddForm = false;
  }

  function deleteCar(id) {
    cars = cars.filter(car => car.id !== id);
    delete expanded[id];
    delete commentText[id];
  }

  function addComment(car) {
    if (!commentText[car.id]) return;

    // Luo uusi array, jotta kommentti renderöityy heti
    car.comments = [...car.comments, commentText[car.id]];
    commentText[car.id] = "";

    // Pakota Svelte renderöimään auto-objekti uudelleen
    cars = [...cars];
  }

  $: filteredCars = cars.filter(car =>
    (!filterBrand || car.brand.toLowerCase().includes(filterBrand.toLowerCase())) &&
    (!filterYear || car.year == filterYear) &&
    (!filterFuel || car.fuel.toLowerCase().includes(filterFuel.toLowerCase()))
  );
</script>

<style>
  body { font-family: Arial, sans-serif; background: #f0f2f5; margin:0; }
  h1 { text-align: center; margin-top: 20px; color: #1976d2; }
  .top-bar { display:flex; justify-content:center; margin:16px 0; }
  button { padding:8px 16px; border:none; border-radius:6px; background:#1976d2; color:white; cursor:pointer; font-size:14px; }
  button:hover { background:#0d47a1; }

  /* Modal */
  .modal-background { position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center; }
  .modal { background:white; padding:20px; border-radius:8px; width:320px; }
  input, textarea { width:100%; padding:6px 8px; margin:6px 0; border-radius:4px; border:1px solid #ccc; }
  textarea { resize: vertical; }

  /* Kortit */
  .grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:16px; padding:0 20px 20px; }
  .car-card { background:white; border-radius:8px; box-shadow:0 2px 6px rgba(0,0,0,0.1); cursor:pointer; transition:transform 0.1s; overflow:hidden; }
  .car-card:hover { transform:translateY(-2px); }
  .car-image { width:100%; height:120px; object-fit:cover; border-bottom:1px solid #eee; }
  .car-info { padding:8px; font-size:14px; }
  .details { padding:8px; border-top:1px solid #eee; background:#fafafa; font-size:13px; }
  .comment-input { display:flex; gap:6px; margin-top:6px; }
  ul { margin-top:6px; padding-left:20px; }
  .filter-section { display:flex; justify-content:center; gap:8px; margin-bottom:16px; }
  .filter-section input { width:120px; }
</style>

<h1>Autotietosivu</h1>

<div class="top-bar">
  <button on:click={() => showAddForm = true}>Lisää auto</button>
</div>

{#if showAddForm}
  <div class="modal-background" on:click={() => showAddForm = false}>
    <div class="modal" on:click|stopPropagation>
      <h3>Lisää uusi auto</h3>
      <input placeholder="Merkki" bind:value={newBrand} />
      <input placeholder="Malli" bind:value={newModel} />
      <input placeholder="Vuosi" type="number" bind:value={newYear} />
      <input placeholder="Polttoaine" bind:value={newFuel} />
      <input placeholder="Kuva URL" bind:value={newImage} />
      <textarea placeholder="Lisätietoja autosta..." rows="3" bind:value={newDetails}></textarea>
      <button on:click={addCar}>Tallenna</button>
      <button on:click={() => showAddForm = false} style="background:#ccc;color:#000;margin-left:6px;">Peruuta</button>
    </div>
  </div>
{/if}

<div class="filter-section">
  <input placeholder="Merkki" bind:value={filterBrand} />
  <input placeholder="Vuosi" type="number" bind:value={filterYear} />
  <input placeholder="Polttoaine" bind:value={filterFuel} />
</div>

<div class="grid">
  {#each filteredCars as car (car.id)}
    <div class="car-card" on:click={() => toggleExpand(car.id)}>
      <img class="car-image" src={car.image} alt="{car.brand} {car.model}" />
      <div class="car-info">
        <strong>{car.brand} {car.model}</strong><br>
        {car.fuel} - {car.year}
      </div>

      {#if expanded[car.id]}
        <div class="details" on:click|stopPropagation>
          {#if car.details}
            <p><strong>Lisätiedot:</strong> {car.details}</p>
          {/if}
          <button on:click={() => deleteCar(car.id)}>Poista auto</button>

          <h4>Kommentit</h4>
          <ul>
            {#each car.comments as comment}
              <li>{comment}</li>
            {/each}
          </ul>

          <div class="comment-input">
            <input placeholder="Kirjoita kommentti..." bind:value={commentText[car.id]} />
            <button on:click={() => addComment(car)}>Lisää</button>
          </div>
        </div>
      {/if}
    </div>
  {/each}
</div>
