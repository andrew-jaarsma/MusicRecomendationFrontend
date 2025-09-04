<script>
    import { firstName, lastName, password, email, updateName, updateEmail, updatePassword, deleteAccount } from '$lib/index.js'
</script>

<div class="container">
    <label for="firstname">New First Name:</label>
    <input id="firstname" type="text" bind:value={$firstName} />

    <label for="lastname">New Last Name:</label>
    <input id="lastname" type="text" bind:value={$lastName} />

    <button class="login" on:click={updateName}>Update Name</button>

    <br>

    <label for="email">Email:</label>
    <input id="email" type="email" bind:value={$email} />

    <button class="login" on:click={updateEmail}>Update Email</button>

    <br>

    <label for="password">New Password:</label>
    <input id="password" type="password" bind:value={$password} />

    <button class="login" on:click={updatePassword}>Update Password</button>

    <br>
    <br>
    <br>

    <button class="delete" on:click={deleteAccount}>Delete Account</button>
</div>