<script>
    import { username, password, login } from '$lib/index.js';
</script>

<div class="container">
    <label for="username">Username</label>
    <input id="username" type="text" bind:value={$username} />

    <label for="password">Password</label>
    <input id="password" type="password" bind:value={$password} />

    <button class="login" on:click={login}>Login</button>

    <form method="get" action="/signup">
        <button type="submit">Sign Up</button>
    </form>

    <a href="/catalog">Continue as Guest</a>
</div>