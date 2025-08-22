# Music Recommendation Frontend

This is a Svelte frontend for a web service which can generate and store custom music playlists.
This frontend connects to our serverless functions using an API Gateway.

The frontend is composed of 5 main pages:
- **Login Page**: Allows users to log in using their account credentials, make a new account, or
temporarily continue as a guest.
- **Signup Page**: Allows users to create a new account by providing a username, email, and password.
- **Catalog Page**: Displays the user's playlists in a grid format, allowing them to create
playlists, select a previous playlist to view, link an existing playlist to their Spotify account,
or delete a playlist.
- **Playlist View Page**: Displays the selected playlist, allowing users to view and organize the
songs.
- **Playlist Creation Page**: Allows users to create a new playlist by selecting a genre, mood,
and number of songs.