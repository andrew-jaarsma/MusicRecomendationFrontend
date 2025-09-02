<script>
    import { email, password, login, signupDirect, continueAsGuest } from '$lib/index.js'
</script>

<div class="container">
    <label for="username">Email</label>
    <input id="username" type="text" bind:value={$email} />

    <label for="password">Password</label>
    <input id="password" type="password" bind:value={$password} />

    <button class="login" on:click={login}>Login</button>
    <button class="signup" on:click={signupDirect}>Sign Up</button>

    <!--button class="guest" on:click={continueAsGuest}>Continue as Guest</button-->
</div>