<script>
    import { mood, style, generatePlaylist } from "$lib"
</script>

<div class="container">
    <label for="mood">Mood:</label>
    <input id="mood" type="text" bind:value={$mood} />

    <label for="style">Style: </label>
    <input id="style" type="text" bind:value={$style} />

    <button class="login" on:click={generatePlaylist} />
</div>