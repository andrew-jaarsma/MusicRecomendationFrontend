import { writable, get } from 'svelte/store'
import { goto } from '$app/navigation'

// To connect to the backend.
const AWS_URL = `https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime`

// For creating an  account, your first and last name are needed.
export const firstName = writable('')
export const lastName  = writable('')

// For account creation and login. An email is sent to the provided address upon signup.
export const email    = writable('')
export const password = writable('')


export const genre   = writable('')
export const plyName = writable('')

export let playlist  = writable() // The information for a newly generated playlist.
export let playlists = writable() // A collection of all the playlists for the user account.

export let jwt         // For authentication.
export let writableJWT = writable()
export let accessToken // To access the Spotify API.

/**
 * Collects the login data and sends an OPTIONS request to the login endpoint.
 * If successful, a JWT will be sent back.
 * @returns {Promise<void>}
 * @author Andrew Jaarsma
 */
export async function login() {
    const data = {
        Email:    get(email),
        Password: get(password)
    }

    try {
        console.log("Attempting Login...")

        const response = await fetch(`${AWS_URL}/users/login`, {
            method: 'OPTIONS',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        await response // Waits for the response to finish the fetch.

        if(!response.ok) {
            alert('Failed to Login!')
            console.log("Login response not OK!")
        }

        const res = await response.json()
        jwt = JSON.parse(res.body).token
        writableJWT = jwt

        if(jwt !== undefined && jwt !== null) {
            console.log("Successful login!")
            await goto("/catalog", { replaceState: true })
        }
        else {
            alert('Login Failed! Retry in a few seconds.')
            console.log('Cannot login! JWT undefined or null!')
        }
    } catch (error) {
        await alert('Error during login: ' + error)
        console.log("Fatal error when logging in! " + error)
    }
}

/**
 * Collects to signup information and sends a POST request to the register endpoint.
 * If successful, the user will be sent back to the login page to access their new account.
 * @returns {Promise<void>}
 * @author Andrew Jaarsma
 */
export async function signup() {
    const data = {
        FirstName: get(firstName),
        LastName:  get(lastName),
        Email:     get(email),
        Password:  get(password)
    }

    try {
        console.log("Attempting Signup...")

        const response = await fetch(`${AWS_URL}/users/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })

        if(!response.ok) {
            alert('Failed to Signup!')
            console.log("Signup response not OK!")
        }

        console.log("Successful signup!")
        await goto("/login", { replaceState: true })
    } catch (error) {
        await alert('Error during signup: ' + error)
        console.log("Fatal error when signing up! " + error)
    }
}

export async function updateFirstName() {
    const body = {
        FirstName: get(firstName)
    }

    await updateInformation(body)
}

export async function updateLastName() {
    const body = {
        LastName: get(lastName)
    }

    await updateInformation(body)
}

export async function updateEmail() {
    const body = {
        Email: get(email)
    }

    await updateInformation(body)
}

export async function updatePassword() {
    const body = {
        Password: get(password)
    }

    await updateInformation(body)
}

async function updateInformation(body) {
    try {
        const response = await fetch(`${AWS_URL}/users`, {
            method: 'PUT',
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + jwt,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        })
        await response

        if(!response.ok) {
            alert('Failed to Update User!')
            console.log("Update response not OK!")
        }

        console.log("Successfully updated the user!")

        jwt = null
        writableJWT = null

        await goto('/login', { replaceState: true })
    } catch (error) {
        alert('Error while updating user:' + error)
        console.log("Fatal error while updating user! " + error)
    }
}

export async function deleteAccount() {
    const body = {
        FirstName: get(firstName),
        Email: get(email)
    }

    try {
        const response = await fetch(`${AWS_URL}/users`, {
            method: 'DELETE',
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + jwt
            },
            body: JSON.stringify(body)
        })
        await response

        if(!response.ok) {
            alert('Failed to Delete User!')
            console.log("Delete response not OK!")
        }

        console.log("Successfully deleted the user!")

        jwt = null
        writableJWT = null

        await goto('/login', { replaceState: true })
    } catch (error) {
        alert('Error while deleting user:' + error)
        console.log("Fatal error while deleting user! " + error)
    }
}

/**
 * Sends the user to the signup page.
 * @author Andrew Jaarsma
 */
export async function signupDirect() {
    console.log("Redirecting to signup...")
    await goto("/signup", { replaceState: true })
}

export async function generatePlaylist() {
    try {
        console.log("Requesting Access Token...")

        const response = await fetch(`${AWS_URL}/Artists`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + jwt
            },
        })
        await response

        if(!response.ok) {
            alert('Failed to Create Access Token!')
            console.log("Access response not OK!")
        }

        const res = await response.json()
        accessToken = res.accessToken

        console.log("Successfully received access token!")
    } catch (error) {
        alert('Error while creating access token:' + error)
        console.log("Fatal error while requesting access token! " + error)
    }

    const data = {
        genre: get(genre),
        accessToken: accessToken
    }

    try {
        console.log("Generating Playlist...")

        const response = await fetch(`${AWS_URL}/users/songs/playlist`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + jwt,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        if(!response.ok) {
            alert('Failed to Create Playlist!')
            console.log("Creation response not OK!")
        }

        const res = await response.json()
        playlist = res.playlist

        console.log("Successfully created the playlist!")
        await goto("/playlist-creator/playlist", { replaceState: true })
    } catch (error) {
        alert('Error during playlist creation:' + error)
        console.log("Fatal error while creating playlist! " + error)
    }
}

export async function savePlaylist() {
    const data = {
        name: get(plyName),
        playlist: JSON.stringify(playlist)
    }

    console.log("Attempting save...")

    try {
        const response = await fetch(`${AWS_URL}/users/songs/playlist/Save`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + jwt,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        if(!response.ok) alert('Failed to save playlist!')

        await response.json()
        await goto("/catalog", { replaceState: true })
    } catch (error) {
        alert('Error while saving playlist: ' + error + '!')
    }
}

export async function getPlaylists() {
    playlists = null

    try {
        const response = await fetch(`${AWS_URL}/users/songs/playlist/Save`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + jwt
            }
        })

        if(!response.ok) alert('Failed to get playlists!')

        playlists = await response.json()
    } catch (error) {
        alert('Error while retrieving the playlists: ' + error + "!")
    }
}

export async function viewPlaylist(vPlaylist) {
    playlist = vPlaylist
    await goto('/catalog/view', { replaceState: true })
}