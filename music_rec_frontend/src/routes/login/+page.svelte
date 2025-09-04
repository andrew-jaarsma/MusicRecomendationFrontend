<script> import { email, password, login, signupDirect } from '$lib/index.js' </script>

<div class="container">
    <label for="email">Email</label>
    <input id="email" type="text" bind:value={$email} />

    <label for="password">Password</label>
    <input id="password" type="password" bind:value={$password} />

    <button class="login" on:click={login}>Login</button>
    <button class="signup" on:click={signupDirect}>Sign Up</button>
</div>