<script> import {playlist, plyName, savePlaylist} from '$lib/index.js' </script>

<div class="container">
    <label for="name">Playlist Name</label>
    <input id="name" type="text" bind:value={$plyName} />

    <button class="login" on:click={savePlaylist}>Save Playlist</button>

    <div class="catalog-grid">
        {#each playlist as item}
            <div class="grid-item">
                <h2>{item.title}</h2>
                <p>{item.artist}</p>
                <a href="{item.spotifyUrl}">See on Spotify</a>
            </div>
        {/each}
    </div>
</div>