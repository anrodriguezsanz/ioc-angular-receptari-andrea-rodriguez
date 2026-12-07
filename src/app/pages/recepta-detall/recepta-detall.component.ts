import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-recepta-detall',
  imports: [RouterLink],
  templateUrl: './recepta-detall.component.html',
  styleUrl: './recepta-detall.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReceptaDetallComponent {
  private readonly route = inject(ActivatedRoute);

  readonly id = this.route.snapshot.paramMap.get('id');
}
