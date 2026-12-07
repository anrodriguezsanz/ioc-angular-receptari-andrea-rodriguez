import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { catchError, finalize, map, of, switchMap, tap } from 'rxjs';
import { Recepta } from '../../models/recepta.model';
import { CriterisCerca, ReceptesApiService } from '../../services/receptes-api.service';
import { EtiquetaCategoriaComponent } from '../../components/etiqueta-categoria/etiqueta-categoria.component';

export type PestanyaDetall = 'info' | 'ingredients' | 'passos';

interface OpcioPestanya {
  id: PestanyaDetall;
  etiqueta: string;
}

const PESTANYES: OpcioPestanya[] = [
  { id: 'info', etiqueta: 'Informació' },
  { id: 'ingredients', etiqueta: 'Ingredients' },
  { id: 'passos', etiqueta: 'Passos' }
];

@Component({
  selector: 'app-recepta-detall',
  imports: [RouterLink, DatePipe, EtiquetaCategoriaComponent],
  templateUrl: './recepta-detall.component.html',
  styleUrl: './recepta-detall.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReceptaDetallComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly receptesService = inject(ReceptesApiService);

  readonly pestanyes = PESTANYES;
  readonly recepta = signal<Recepta | null>(null);
  readonly carregant = signal<boolean>(true);
  readonly error = signal<string | null>(null);
  readonly filtresLlistat: Params = this.obtenirFiltresLlistat();

  readonly pestanyaActiva = toSignal(
    this.route.queryParamMap.pipe(map((params) => this.normalitzarPestanya(params.get('tab')))),
    { initialValue: 'info' as PestanyaDetall }
  );

  constructor() {
    this.route.paramMap
      .pipe(
        map((params) => params.get('id') ?? ''),
        tap(() => {
          this.carregant.set(true);
          this.error.set(null);
          this.recepta.set(null);
        }),
        switchMap((id) =>
          this.receptesService.obtenirReceptaPerId(id).pipe(
            catchError((err: HttpErrorResponse) => {
              this.error.set(
                err.status === 404
                  ? 'No s\'ha trobat cap recepta amb aquest identificador.'
                  : 'No s\'ha pogut carregar la recepta. Comprova que json-server estigui en marxa.'
              );
              return of(null);
            }),
            finalize(() => this.carregant.set(false))
          )
        ),
        takeUntilDestroyed()
      )
      .subscribe((recepta) => this.recepta.set(recepta));
  }

  private obtenirFiltresLlistat(): Params {
    const filtres = this.router.currentNavigation()?.extras.state?.['filtres'] as CriterisCerca | undefined;
    return {
      text: filtres?.text || null,
      categoria: filtres?.categoria || null
    };
  }

  private normalitzarPestanya(valor: string | null): PestanyaDetall {
    return PESTANYES.some((pestanya) => pestanya.id === valor) ? (valor as PestanyaDetall) : 'info';
  }
}
