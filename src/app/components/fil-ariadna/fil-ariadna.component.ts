import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

export interface Molla {
  etiqueta: string;
  url: string;
}

@Component({
  selector: 'app-fil-ariadna',
  imports: [RouterLink],
  templateUrl: './fil-ariadna.component.html',
  styleUrl: './fil-ariadna.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FilAriadnaComponent {
  private readonly router = inject(Router);

  readonly molles = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.construirMolles(this.router.routerState.snapshot.root))
    ),
    { requireSync: true }
  );

  private construirMolles(arrel: ActivatedRouteSnapshot): Molla[] {
    const molles: Molla[] = [];
    let url = '';
    let ruta: ActivatedRouteSnapshot | null = arrel;

    while (ruta) {
      const segments = ruta.url.map((segment) => segment.path);

      if (segments.length > 0) {
        url += `/${segments.join('/')}`;
        const etiqueta = ruta.routeConfig?.data?.['breadcrumb'];
        if (typeof etiqueta === 'string') {
          molles.push({ etiqueta, url });
        }
      }

      ruta = ruta.firstChild;
    }

    if (molles[0]?.url !== '/inici') {
      molles.unshift({ etiqueta: 'Inici', url: '/inici' });
    }

    return molles;
  }
}
