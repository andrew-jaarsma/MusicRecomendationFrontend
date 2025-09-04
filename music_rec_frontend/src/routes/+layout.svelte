<script> import { jwt } from '$lib/index.js' </script>

<nav>
    {#if jwt !== undefined && jwt !== null }
        <a href="/account"          sveltekit:prefetch>Account</a>
        <a href="/catalog"          sveltekit:prefetch>Catalog</a>
        <a href="/playlist-creator" sveltekit:prefetch>Create Playlist</a>
    {:else }
        <a href="/login"  sveltekit:prefetch>Login</a>
        <a href="/signup" sveltekit:prefetch>Sign Up</a>
    {/if}
</nav>

<slot />