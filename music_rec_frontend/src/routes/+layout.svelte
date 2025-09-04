<script> import { writableJWT } from '$lib/index.js' </script>

<nav>
    {#if $writableJWT !== undefined && $writableJWT !== null }

    {:else }
    {/if}

    <a href="/account"          sveltekit:prefetch>Account</a>
    <a href="/catalog"          sveltekit:prefetch>Catalog</a>
    <a href="/playlist-creator" sveltekit:prefetch>Create Playlist</a>

    <a href="/login"  sveltekit:prefetch>Login</a>
    <a href="/signup" sveltekit:prefetch>Sign Up</a>
</nav>

<slot />