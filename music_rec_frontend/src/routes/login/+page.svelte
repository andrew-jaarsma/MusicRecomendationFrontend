<h1>Login</h1>
<div class="login-container">
    <label for="username">Username</label>
    <input id="username" type="text" bind:value={username} />

    <label for="password">Password</label>
    <input id="password" type="password" bind:value={password} />

    <button class="login" on:click={login}>Login</button>
    <button class="signup" on:click={signup}>Sign Up</button>

    <a on:click={continueAsGuest}>Continue as Guest</a>
</div>

<script>
    let username = '';
    let password = '';

    function login() {
        console.log('Logging in with', username, password);
    }

    function signup() {
        console.log('Redirecting to signup');
    }

    function continueAsGuest() {
        console.log('Continuing as guest');
    }
</script>
