# Navegació i arquitectura

## Mapa de carpetes

```text
src/app/
├── app.component.*        Shell: capçalera, navegació principal, fil d'Ariadna i <router-outlet>
├── app.config.ts          provideRouter amb withPreloading(PreloadAllModules)
├── app.routes.ts          Mapa de rutes principal
├── pages/                 Components associats a una ruta
│   ├── inici/
│   ├── recepta-llista/
│   ├── recepta-detall/
│   ├── login/
│   └── gestio/            Secció lazy
│       ├── gestio.routes.ts
│       └── nova-recepta-pagina/
├── components/            Components reutilitzables sense ruta pròpia
│   ├── etiqueta-categoria/
│   ├── fil-ariadna/
│   ├── filtres/
│   ├── nova-recepta/
│   └── recepta-targeta/
├── services/              Estat i accés a dades (ReceptesApiService, AuthService)
├── guards/                Guards funcionals (authGuard)
├── models/                Interfícies del domini i de l'API
├── adapters/              Conversió de dades de l'API al model intern
├── validators/            Validadors del formulari de cerca
└── config/                Configuració de l'API (URL base i endpoints)
```

## Decisions d'arquitectura

- **Pàgines i components separats.** A `pages/` hi ha els components que carrega el router; a `components/` hi ha peces de la interfície reutilitzables que es comuniquen amb `@Input` i `@Output`. Les pàgines injecten els serveis i coordinen la navegació.
- **Lazy loading.** El detall i el login es carreguen amb `loadComponent`, i la secció de gestió amb `loadChildren` i el seu propi fitxer de rutes (`gestio.routes.ts`). Cada una genera un chunk separat al build.
- **Preloading.** `withPreloading(PreloadAllModules)` descarrega els chunks lazy en segon pla quan l'aplicació ja s'ha carregat. La càrrega inicial no creix, i la primera navegació a una secció lazy no ha d'esperar la descàrrega.
- **Ruta protegida.** `authGuard` (`CanActivateFn`) protegeix tota la secció `/gestio`. Si no hi ha sessió, retorna un `UrlTree` cap a `/login?returnUrl=...`, i el login hi torna després d'iniciar sessió.
- **Estat a la URL.** Els filtres del catàleg (`text`, `categoria`) i la pestanya del detall (`tab`) es guarden com a `queryParams`, de manera que es poden recarregar, compartir i recórrer amb els botons del navegador.
- **Estat de l'aplicació amb signals.** `ReceptesApiService` (receptes, càrrega, error) i `AuthService` (usuari) exposen l'estat amb signals.
