import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FilAriadnaComponent } from './components/fil-ariadna/fil-ariadna.component';
import { AuthService } from './services/auth.service';

interface EnllacNavegacio {
  ruta: string;
  etiqueta: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FilAriadnaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  private readonly router = inject(Router);
  readonly authService = inject(AuthService);

  readonly enllacos: EnllacNavegacio[] = [
    { ruta: '/inici', etiqueta: 'Inici' },
    { ruta: '/receptes', etiqueta: 'Receptes' },
    { ruta: '/gestio', etiqueta: 'Gestió' },
    { ruta: '/login', etiqueta: 'Accés' }
  ];

  tancarSessio(): void {
    this.authService.tancarSessio();
    this.router.navigate(['/inici']);
  }

  saltarAlContingut(event: Event, contingut: HTMLElement): void {
    event.preventDefault();
    contingut.focus();
  }
}
