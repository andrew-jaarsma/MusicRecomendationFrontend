<script>
    import { firstName, lastName, password, email, signup } from '$lib/index.js'
</script>

<div class="container">
    <label for="firstname">First Name</label>
    <input id="firstname" type="text" bind:value={$firstName} />

    <label for="lastname">Last Name</label>
    <input id="lastname" type="text" bind:value={$lastName} />

    <label for="email">Email</label>
    <input id="email" type="email" bind:value={$email} />

    <label for="password">Password</label>
    <input id="password" type="password" bind:value={$password} />

    <button class="signup" on:click={signup}>Sign Up</button>
    <a href="/login">Back to Login</a>
</div>