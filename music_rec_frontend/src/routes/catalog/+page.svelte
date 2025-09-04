<script>
    import {playlists, getPlaylists, viewPlaylist} from '$lib'
    getPlaylists()
</script>

<h1>Catalog</h1>

<div class="catalog-grid">
    {#each playlists as playlist}
        <div class="grid-item">
            <h2>{playlist.name}</h2>
            <p>Created on: {playlist.createdAt}</p>
            <button class="login" on:click={() => viewPlaylist(playlist)}>View Playlist</button>
        </div>
    {/each}
</div>