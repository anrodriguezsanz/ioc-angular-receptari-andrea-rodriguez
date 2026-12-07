import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // CRÍTIC per evitar pantalla en blanc pel pipe de data
import { Recepta } from '../../models/recepta.model';
import { ReceptesApiService } from '../../services/receptes-api.service';
import { ReceptaTargetaComponent } from '../recepta-targeta/recepta-targeta.component';
import { FiltresComponent } from '../filtres/filtres.component';

@Component({
  selector: 'app-recepta-llista',
  standalone: true,
  imports: [CommonModule, RouterLink, ReceptaTargetaComponent, FiltresComponent],
  templateUrl: './recepta-llista.component.html',
  styleUrl: './recepta-llista.component.scss'
})
export class ReceptaLlistaComponent implements OnInit {
  readonly receptesService = inject(ReceptesApiService);

  receptaSeleccionada: Recepta | null = null;

  ngOnInit(): void {
    this.receptesService.cercarReceptes();
  }

  aplicarFiltres(filtres: { text: string; categoria: string }): void {
    this.receptesService.cercarReceptes(filtres);
  }

  onSeleccionarRecepta(recepta: Recepta): void {
    this.receptaSeleccionada = recepta;
  }

  tancarDetall(): void {
    this.receptaSeleccionada = null;
  }
}
