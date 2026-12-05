# Spotify-style music player

A simple Spotify-style music player made with plain HTML, CSS and JavaScript. It is designed to be easy to read and change while learning.

## Open the project

The player uses `fetch()` to read playlist details and the MP3 file list. Browsers block those requests when the page is opened directly as a `file://` file, so open this folder through a local web server instead.

If you use Visual Studio Code, install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

The MP3 list is read from the folders under `songs/`. This project includes an `.htaccess` file that lets Apache show those folder contents. If you use a different web server, make sure it allows folder listings or replace `readSongs()` in `js/script.js` with a list of song names.

## Add a playlist

1. Make a folder inside `songs/`, such as `songs/Study`.
2. Add a square image named `cover.jpg` and an `info.json` file. The JSON file can look like this:

   ```json
   {
     "title": "Study time",
     "description": "Calm music for focusing"
   }
   ```

3. Add MP3 files to that folder.
4. Add the folder name (`Study`) to the `playlistFolders` list near the top of `js/script.js`.

The project currently has playlist covers and details, but no MP3 files. Add your own MP3s to try the player controls.

## Where to make changes

- `index.html` contains the page sections and player controls.
- `css/style.css` contains the colors, layout, and mobile styles.
- `js/script.js` loads playlists, handles search, and controls audio playback.
- `songs/<playlist>/info.json` contains a playlist's title and description.

The JavaScript is split into small functions, with comments explaining each main step.
