# Spotify Playlist Manager

> [!IMPORTANT]
> Due to changes to the Spotify Web API, applications in development mode can only be accessed by users added to the app's allowlist.
>
> Users who are not on the allowlist will see demo data instead of live Spotify data. The demo is based on a snapshot of real public Spotify playlists, so the playlists shown in the application may differ from their current contents on Spotify. The demo includes  link directly to Spotify.

A React and TypeScript web application that enhances Spotify playlist management by allowing users to create, edit, organize, and bulk remove tracks from their playlists.

### Why I Built This
I frequently add songs I enjoy—or discover through Shazam—to my Spotify playlists. Over time, my playlists grew to hundreds of tracks, making them difficult to organize.

Although Spotify allows playlist editing, it doesn't provide an easy way to select multiple tracks and remove them in bulk. This project uses the Spotify Web API to add those missing playlist management features.

## Setup

1. [Register a Spotify App](https://developer.spotify.com/dashboard/applications) and add Redirect URI as `http://127.0.0.1:5173/callback` 
2. Create an `.env` file with the following:
```
VITE_SPOTIFY_CLIENT_ID=yourSpotifyClientIDHere
VITE_SPOTIFY_REDIRECT_URI=http://127.0.0.1:5173/callback
```
3. `npm install`
4. `npm run dev`