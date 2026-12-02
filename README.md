# terraporta

Portal editorial da **Compadre Boinas**, feito em Astro (PT, EN, DE, NL, ES).

- Publicacao: Cloudflare Pages (projeto `terraporta`)
- Site: https://terraporta.pages.dev
- Codigo: https://github.com/Blogs-Do-Compadre-Boinas/terraporta

## Desenvolvimento

```
npm install
npm run dev
```

## Build

```
npm run build
```

## Publicar

```
.\publicar.ps1
```

O script faz `npm run build` e `wrangler pages deploy dist --project-name=terraporta`.