import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
	plugins: [react()], // Temporarily removed cloudflare() for the GitHub Pages test
	base: "/dnulab-web/", 
});