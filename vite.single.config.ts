import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Gera um único HTML autocontido (útil para abrir direto no celular ou publicar um link).
export default defineConfig({ plugins: [react(), viteSingleFile()], build: { outDir: "dist-single" } });
