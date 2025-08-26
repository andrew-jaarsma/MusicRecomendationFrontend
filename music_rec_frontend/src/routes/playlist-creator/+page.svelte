<script>
    import { genre, generatePlaylist } from "$lib"
</script>

<div class="container">
    <label for="mood">Mood:</label>
    <input id="mood" type="text" bind:value={$genre} />

    <button class="login" on:click={generatePlaylist} />
</div>