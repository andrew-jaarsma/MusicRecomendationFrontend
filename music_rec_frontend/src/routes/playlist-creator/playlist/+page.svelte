<script>
    import { playlist } from '$lib/index.js'
</script>

<h1>New Playlist</h1>

<div class="catalog-grid">
    {#each playlist as item}
        <div class="grid-item">
            <h2>{item.title}</h2>
            <p>{item.artist}</p>
            <a href="{item.spotifyUrl}">See on Spotify</a>
        </div>
    {/each}
</div>