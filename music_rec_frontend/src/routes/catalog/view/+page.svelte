<script> import { playlist } from '$lib' </script>

<div class="catalog-grid">
    {#each playlist.songs as item}
        <div class="grid-item">
            <h2>{item.title}</h2>
            <p>{item.artist}</p>
            <a href="{item.spotifyUrl}">See on Spotify</a>
        </div>
    {/each}
</div>