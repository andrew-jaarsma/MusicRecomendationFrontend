<script>
    import {getPlaylists} from "$lib";

    const playlists = [
        { id: 1, name: "Chill Vibes", date: "2023-10-01", image: "chill-vibes.jpg" },
        { id: 2, name: "Workout Hits", date: "2023-09-15", image: "workout-hits.jpg" },
        { id: 3, name: "Top 50", date: "2023-10-05", image: "top-50.jpg" },
    ]

    getPlaylists()
</script>

<h1>Catalog</h1>

<div class="catalog-grid">
    {#each playlists as playlist}
        <div class="grid-item">
            <img src={`/images/${playlist.image}`} alt={playlist.name} />
            <h2>{playlist.name}</h2>
            <p>Created on: {playlist.date}</p>
        </div>
    {/each}
</div>