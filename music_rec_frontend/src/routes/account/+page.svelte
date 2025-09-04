<script>
    import { firstName, lastName, password, email, updateInformation, deleteAccount } from '$lib/index.js'
</script>

<div class="container">
    <label for="firstname">New First Name:</label>
    <input id="firstname" type="text" bind:value={$firstName} />

    <label for="lastname">New Last Name:</label>
    <input id="lastname" type="text" bind:value={$lastName} />

    <label for="email">Email:</label>
    <input id="email" type="email" bind:value={$email} />

    <label for="password">New Password:</label>
    <input id="password" type="password" bind:value={$password} />

    <button class="login" on:click={updateInformation}>Update Information</button>

    <br>
    <br>
    <br>

    <label for="firstname2">New First Name:</label>
    <input id="firstname2" type="text" bind:value={$firstName} />

    <label for="email2">Email:</label>
    <input id="email2" type="email" bind:value={$email} />

    <button class="delete" on:click={deleteAccount}>Delete Account</button>
</div>