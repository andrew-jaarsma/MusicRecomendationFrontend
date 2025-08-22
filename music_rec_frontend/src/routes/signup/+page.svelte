<script>
    import { username, password, email, signup } from '$lib/index.js';
</script>

<div class="container">
    <label for="username">Username</label>
    <input id="username" type="text" bind:value={$username} />

    <label for="confirm-username">Confirm Username</label>
    <input id="confirm-username" type="text" bind:value={$username} />

    <label for="password">Password</label>
    <input id="password" type="password" bind:value={$password} />

    <label for="confirm-password">Confirm Password</label>
    <input id="confirm-password" type="password" bind:value={$password} />

    <label for="email">Email</label>
    <input id="email" type="email" bind:value={$email} />

    <label for="email">Confirm Email</label>
    <input id="email" type="email" bind:value={$email} />

    <button class="signup" on:click={signup}>Sign Up</button>

    <a href="/login">Back to Login</a>
</div>