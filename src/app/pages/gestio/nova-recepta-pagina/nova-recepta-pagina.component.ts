import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NovaReceptaComponent } from '../../../components/nova-recepta/nova-recepta.component';
import { ReceptesApiService } from '../../../services/receptes-api.service';

@Component({
  selector: 'app-nova-recepta-pagina',
  imports: [NovaReceptaComponent],
  templateUrl: './nova-recepta-pagina.component.html',
  styleUrl: './nova-recepta-pagina.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NovaReceptaPaginaComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly receptesService = inject(ReceptesApiService);

  ngOnInit(): void {
    if (this.receptesService.receptes().length === 0) {
      this.receptesService.cercarReceptes();
    }
  }

  tornarAlLlistat(): void {
    this.router.navigate(['/receptes']);
  }
}
