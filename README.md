# Retro handhelds

Catalogo estatico en SvelteKit + Tailwind para vender una coleccion personal de handhelds retro.

## Comandos

```bash
npm install
npm run dev
npm run build
```

El contenido de las consolas vive en `src/data/handhelds.json`.
El sitio estatico se genera en `build/` usando `@sveltejs/adapter-static`.
Los precios estan en MXN y los ejemplos de juegos son referencias de compatibilidad; no implican que la consola incluya ROMs.

## GitHub Pages

El deploy esta configurado en `.github/workflows/deploy.yml`.

En GitHub:

1. Sube el proyecto a un repo.
2. Ve a `Settings > Pages`.
3. En `Build and deployment`, selecciona `GitHub Actions`.
4. Haz push a `main` o ejecuta manualmente el workflow `Deploy to GitHub Pages`.

El workflow usa el `base_path` que GitHub Pages reporta, asi que funciona para un project page como `/retro-handhelds/`.
