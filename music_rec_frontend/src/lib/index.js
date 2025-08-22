import { redirect} from "@sveltejs/kit"

let username = ''
let password = ''
let email = ''

function login() {
    alert('Logging in with username: ' + username + ' and password: ' + password);
    throw redirect(308, '/catalog');
}

function signup() {
    alert('Signing up with username: ' + username + ', password: ' + password + ', and email: ' + email);
    throw redirect(308, '/catalog');
}

function continueAsGuest() {
    alert('Continuing as guest');
    throw redirect(308, '/catalog');
}