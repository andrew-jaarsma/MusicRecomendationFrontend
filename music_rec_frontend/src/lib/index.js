import { writable } from 'svelte/store'
import { redirect } from '@sveltejs/kit'

export const username = writable('')
export const password = writable('')
export const email    = writable('')

export const mood  = writable('')
export const style = writable('')

//export let playlist = writable()

export function login() {
    //username.subscribe(value => alert('Logging in with username: ' + value));
    //password.subscribe(value => alert(' and password: ' + value));
    throw redirect(308, '/catalog');
}

export async function signup() {
    const data = {
        username: username,
        email: email,
        password: password
    }

    try {
        const response = await fetch('https://lkrsym390e.execute-api.us-west-1.amazonaws.com/testing/User', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        if(!response.ok) alert('Failed to sign up')
        
        const result = await response.json()
        throw redirect(308, '/login')
    } catch (error) {
        alert('Error during signup:' + error)
    }
}

export function signupDirect() {
    throw redirect(308, "/signup")
}

export function continueAsGuest() {
    alert('Continuing as guest')
    throw redirect(308, '/playlist-creator')
}

export function generatePlaylist() {
    //playlist = null
}