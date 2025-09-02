import { writable, get } from 'svelte/store'
import {goto } from "$app/navigation"

export const firstName = writable('')
export const lastName  = writable('')

export const email    = writable('')
export const password = writable('')

export const genre = writable('')
export let playlist = writable()

export let jwt
export let accessToken

//TODO: Replace all urls with .env references oce you get it working.

export async function login() {
    const data = {
        Email:    get(email),
        Password: get(password)
    }

    try {
        console.log("Attempting...")

        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/users/login', {
            method: 'OPTIONS',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        console.log("Response received: " + await response)

        if(!response.ok) alert('Failed to login!')

        const res = await response.json()
        jwt = JSON.parse(res.body).token
        console.log("JWT: ", jwt)

        goto("/catalog", { replaceState: true })
    } catch (error) {
        await alert('Error during login:' + error + '!')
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
        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/users/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        if(!response.ok) alert('Failed to sign up!')
        
        await response.json()
        goto("/login", { replaceState: true })
    } catch (error) {
        alert('Error during signup:' + error + '!')
    }
}

export function signupDirect() {
    goto("/signup", { replaceState: true })
}

export function continueAsGuest() {
    alert('Continuing as guest')
    goto("/playlist-creator", { replaceState: true })
}

export async function generatePlaylist() {
    try {
        console.log("Attempting...")

        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/Artists/', {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + jwt
            },
        })

        console.log("Response received: " + await response)

        if(!response.ok) alert('Failed to create access token!')

        const res = await response.json()
        accessToken = res.accessToken

        console.log("Token: ", accessToken)
    } catch (error) {
        alert('Error while creating access token:' + error + '!')
    }

    const data = {
        genre: get(genre),
        accessToken: accessToken
    }

    try {
        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/users/songs/playlist', {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + jwt,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        if(!response.ok) alert('Failed to create playlist!')

        const res = await response.json()
        console.log("Response: ", res)
        console.log("Body:", res.body)
        console.log("Playlist: ", res.body.playlist)

        playlist = res.body.playlist
        console.log(playlist)
        goto("/playlist-creator/playlist", { replaceState: true })
    } catch (error) {
        alert('Error during playlist creation:' + error + '!')
    }
}