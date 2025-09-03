import { writable, get } from 'svelte/store'
import {goto } from "$app/navigation"

export const firstName = writable('')
export const lastName  = writable('')

export const email    = writable('')
export const password = writable('')

export const genre = writable('')
export let playlist = writable()
export const plyName = writable('')

export let playlists = writable()

export let jwt
export let accessToken

//TODO: Replace all urls with .env references once you get it working.

export async function login() {
    const data = {
        Email:    get(email),
        Password: get(password)
    }

    try {
        console.log("Attempting Login...")

        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/users/login', {
            method: 'OPTIONS',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        await response

        if(!response.ok) {
            alert('Failed to Login!')
            console.log("Login response not OK!")
        }

        const res = await response.json()
        jwt = JSON.parse(res.body).token

        if(jwt !== undefined && jwt !== null) {
            console.log("Successful login!")
            goto("/catalog", { replaceState: true })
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

export async function signup() {
    const data = {
        FirstName: get(firstName),
        LastName:  get(lastName),
        Email:     get(email),
        Password:  get(password)
    }

    try {
        console.log("Attempting Signup...")

        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/users/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        if(!response.ok) {
            alert('Failed to Signup!')
            console.log("Signup response not OK!")
        }

        console.log("Successful signup!")
        goto("/login", { replaceState: true })
    } catch (error) {
        await alert('Error during signup: ' + error)
        console.log("Fatal error when signing up! " + error)
    }
}

export function signupDirect() {
    console.log("Redirecting to signup...")
    goto("/signup", { replaceState: true })
}

export function continueAsGuest() {
    alert('Continuing as guest. Redirecting to playlist creator...')
    goto("/playlist-creator", { replaceState: true })
}

export async function generatePlaylist() {
    try {
        console.log("Requesting Access Token...")

        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/Artists/', {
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

        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/users/songs/playlist', {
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
        goto("/playlist-creator/playlist", { replaceState: true })
    } catch (error) {
        alert('Error during playlist creation:' + error)
        console.log("Fatal error while creating playlist! " + error)
    }
}

export async function savePlaylist() {
    console.log('Name: ', get(plyName))
    console.log('Playlist: ', JSON.stringify(get(playlist)))

    const data = {
        name: get(plyName),
        playlist: JSON.stringify(get(playlist))
    }

    console.log("Attempting save...")

    try {
        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/users/songs/playlist/Save', {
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
        goto("/catalog", { replaceState: true })
    } catch (error) {
        alert('Error while saving playlist: ' + error + '!')
    }
}

export async function getPlaylists() {
    try {
        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/users/songs/playlist/Save', {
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