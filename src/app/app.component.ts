import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FilAriadnaComponent } from './components/fil-ariadna/fil-ariadna.component';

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
  readonly enllacos: EnllacNavegacio[] = [
    { ruta: '/inici', etiqueta: 'Inici' },
    { ruta: '/receptes', etiqueta: 'Receptes' },
    { ruta: '/gestio', etiqueta: 'Gestió' },
    { ruta: '/login', etiqueta: 'Accés' }
  ];

  saltarAlContingut(event: Event, contingut: HTMLElement): void {
    event.preventDefault();
    contingut.focus();
  }
}
