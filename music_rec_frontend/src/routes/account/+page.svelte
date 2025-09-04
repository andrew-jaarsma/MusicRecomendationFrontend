<script>
    import { firstName, lastName, password, email, updateFirstName, updateLastName, updateEmail, updatePassword, deleteAccount } from '$lib/index.js'
</script>

<br>
<br>
<br>
<br>
<br>
<br>

<div class="container">
    <label for="firstname">New First Name:</label>
    <input id="firstname" type="text" bind:value={$firstName} />

    <button class="login" on:click={updateFirstName}>Update First Name</button>

    <label for="lastname">New Last Name:</label>
    <input id="lastname" type="text" bind:value={$lastName} />

    <button class="login" on:click={updateLastName}>Update Last Name</button>

    <label for="email">Email:</label>
    <input id="email" type="email" bind:value={$email} />

    <button class="login" on:click={updateEmail}>Update Email</button>

    <label for="password">New Password:</label>
    <input id="password" type="password" bind:value={$password} />

    <button class="login" on:click={updatePassword}>Update Password</button>

    <br>
    <br>
    <br>

    <label for="firstname2">New First Name:</label>
    <input id="firstname2" type="text" bind:value={$firstName} />

    <label for="email2">Email:</label>
    <input id="email2" type="email" bind:value={$email} />

    <button class="delete" on:click={deleteAccount}>Delete Account</button>
</div>