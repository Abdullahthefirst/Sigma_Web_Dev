- Install Tailwind CSS v4 with Vite:
  ```bash
  npm install tailwindcss @tailwindcss/vite
  ```
- Add the Tailwind Vite plugin to `vite.config.js`:
  ```js
  import tailwindcss from "@tailwindcss/vite";

  // add tailwindcss() in plugins array
  plugins: [
    react(),
    tailwindcss()
  ]
  ```
- In `src/index.css`, replace existing styles with:
  ```css
  @import "tailwindcss";
  ```
- Use the `className` attribute in JSX to apply Tailwind utility classes.
- Whenever you change `vite.config.js`, restart the dev server if needed for changes to take effect.
