- React devs prefer tailwind
- install tailwind by `npm install tailwindcss @tailwindcss/vite`
- all packages of react are to be adde to vite.config.js
  ```jsx
  import tailwindcss from "@tailwindcss/vite";
  // add tailwindcss() in plugins array
  plugins: [
	  react(),
	  tailwindcss()
  ]
  ```

- in `index.css`, remove all and add 
  ```css
  @import "tailwindcss";

  ```
  - The App may be required to change if not written in tailwind css, and `className` attribute is used for tailwind css
  - whenever you change vite.config, you have to rerun the local server