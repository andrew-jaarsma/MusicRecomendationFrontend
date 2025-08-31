<script>
    import { genre, generatePlaylist } from "$lib"
</script>

<div class="container">
    <label for="genre">Genre:</label>
    <input id="genre" type="text" bind:value={$genre} />

    <button class="login" on:click={generatePlaylist}>Generate Playlist</button>
</div>