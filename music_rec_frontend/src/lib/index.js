import { writable } from 'svelte/store';
import { redirect } from '@sveltejs/kit';

export const username = writable('');
export const password = writable('');
export const email = writable('');

export function login() {
    username.subscribe(value => alert('Logging in with username: ' + value));
    password.subscribe(value => alert(' and password: ' + value));
    throw redirect(308, '/catalog');
}

export function signup() {
    username.subscribe(u => password.subscribe(p => email.subscribe(e => {
        alert(`Signing up with username: ${u}, password: ${p}, and email: ${e}`);
        throw redirect(308, '/catalog');
    })));
}

export function continueAsGuest() {
    alert('Continuing as guest');
    throw redirect(308, '/catalog');
}