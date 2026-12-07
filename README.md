# The Recipe Archive — EAC4

Aplicació Angular per consultar, filtrar i crear receptes amb una API local (`json-server`).

Repositori: https://github.com/anrodriguezsanz/ioc-angular-receptari-andrea-rodriguez (branca `ra4-navegacio`)

**Versions:** Node.js 24.21.0 · npm 11.19.0 · Angular i Angular CLI 22.2.1 · Angular CDK 22.3.2 · TypeScript 6.0.3

## Comandes

```bash
npm install    # dependències
npm run api    # API a http://localhost:3000
ng serve       # app a http://localhost:4200
ng build       # build de producció
```

## Mapa de rutes

| Ruta | Component | Tipus |
| :--- | :--- | :--- |
| `/inici` | `IniciComponent` | Pàgina d'inici |
| `/receptes` | `ReceptaLlistaComponent` | Catàleg amb filtres a la URL (`?text=&categoria=`) |
| `/receptes/:id` | `ReceptaDetallComponent` | Detall lazy amb pestanyes (`?tab=`) |
| `/login` | `LoginComponent` | Accés, lazy |
| `/gestio/nova` | `NovaReceptaPaginaComponent` | Secció lazy (`loadChildren`) i protegida |
| `**` | — | Redirigeix a `/inici` |

## Ruta protegida

`/gestio` està protegida amb `authGuard` (`CanActivateFn`). Sense sessió redirigeix a `/login?returnUrl=...`.

Credencials: usuari `admin`, contrasenya `receptari`.

## Rendiment

- **OnPush** explícit a la llista i a la targeta (l'estat és en signals).
- **Llista virtualitzada** del catàleg amb `cdk-virtual-scroll-viewport`.
- **@defer** als resultats del catàleg: el CDK i la targeta es descarreguen mentre arriben les dades.
- **Lazy loading** del detall, el login i la gestió, amb `withPreloading(PreloadAllModules)`.

**Build:** mida inicial de 390,73 kB (101,50 kB transferits). Chunks lazy: `scrolling` (27,83 kB), `gestio-routes` (7,08 kB), `recepta-detall-component` (6,79 kB), `login-component` (5,58 kB) i `recepta-targeta-component` (2,26 kB).

Arquitectura i mapa de carpetes: [`docs/navegacio.md`](docs/navegacio.md).
