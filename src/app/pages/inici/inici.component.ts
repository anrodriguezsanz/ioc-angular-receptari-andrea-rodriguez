import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inici',
  imports: [RouterLink],
  templateUrl: './inici.component.html',
  styleUrl: './inici.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IniciComponent {}
