import { writable, get } from 'svelte/store'
import { redirect } from '@sveltejs/kit'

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

        console.log("Response recieved: " + response)

        if(!response.ok) alert('Failed to login!')

        jwt = await response.json()
        console.log("Login response: ", jwt)



        throw redirect(308, '/catalog')
    } catch (error) {
        alert('Error during login:' + error + '!')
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
        throw redirect(308, '/login')
    } catch (error) {
        alert('Error during signup:' + error + '!')
    }
}

export function signupDirect() {
    throw redirect(308, "/signup")
}

export function continueAsGuest() {
    alert('Continuing as guest')
    throw redirect(308, '/playlist-creator')
}

export async function generatePlaylist() {
    try {
        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/Artists/', {
            method: 'GET',
            withCredentials: true,
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + get(jwt),
                'Content-Type': 'application/json'
            },
        })

        if(!response.ok) alert('Failed to sign up!')

        accessToken = await response.json()
    } catch (error) {
        alert('Error during signup:' + error + '!')
    }

    const data = {
        genre: genre,
        accessToken: accessToken
    }

    try {
        const response = await fetch('https://jn511kj1o6.execute-api.us-east-2.amazonaws.com/MusicTime/users/songs/playlist', {
            method: 'GET',
            withCredentials: true,
            credentials: 'include',
            headers: {
                'Authorization': 'Bearer ' + get(jwt),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        if(!response.ok) alert('Failed to sign up!')

        playlist = await response.json()
        console.log(playlist)
    } catch (error) {
        alert('Error during signup:' + error + '!')
    }
}