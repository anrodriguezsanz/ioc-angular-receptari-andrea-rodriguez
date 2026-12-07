import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NovaReceptaComponent } from '../../../components/nova-recepta/nova-recepta.component';
import { Recepta } from '../../../models/recepta.model';

@Component({
  selector: 'app-nova-recepta-pagina',
  imports: [NovaReceptaComponent],
  templateUrl: './nova-recepta-pagina.component.html',
  styleUrl: './nova-recepta-pagina.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NovaReceptaPaginaComponent {
  private readonly router = inject(Router);

  veureReceptaCreada(recepta: Recepta): void {
    this.router.navigate(['/receptes', recepta.id]);
  }

  tornarAlLlistat(): void {
    this.router.navigate(['/receptes']);
  }
}
