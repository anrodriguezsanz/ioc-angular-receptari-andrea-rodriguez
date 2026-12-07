import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Recepta } from '../../models/recepta.model';
import { CriterisCerca, ReceptesApiService } from '../../services/receptes-api.service';
import { ReceptaTargetaComponent } from '../../components/recepta-targeta/recepta-targeta.component';
import { FiltresComponent } from '../../components/filtres/filtres.component';

@Component({
  selector: 'app-recepta-llista',
  standalone: true,
  imports: [RouterLink, ReceptaTargetaComponent, FiltresComponent],
  templateUrl: './recepta-llista.component.html',
  styleUrl: './recepta-llista.component.scss'
})
export class ReceptaLlistaComponent {
  readonly receptesService = inject(ReceptesApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly criteris = signal<CriterisCerca>({ text: '', categoria: '' });

  constructor() {
    this.route.queryParamMap
      .pipe(
        map((params) => ({
          text: params.get('text') ?? '',
          categoria: params.get('categoria') ?? ''
        })),
        takeUntilDestroyed()
      )
      .subscribe((criteris) => {
        this.criteris.set(criteris);
        this.receptesService.cercarReceptes(criteris);
      });
  }

  aplicarFiltres(filtres: CriterisCerca): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        text: filtres.text || null,
        categoria: filtres.categoria || null
      },
      replaceUrl: true
    });
  }

  veureDetall(recepta: Recepta): void {
    this.router.navigate(['/receptes', recepta.id], { state: { filtres: this.criteris() } });
  }
}
