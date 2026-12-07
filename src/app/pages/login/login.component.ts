import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

const RUTA_PER_DEFECTE = '/inici';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly authService = inject(AuthService);

  readonly returnUrl = this.obtenirReturnUrl();
  readonly errorCredencials = signal<string | null>(null);

  readonly formulariLogin = this.fb.nonNullable.group({
    usuari: ['', Validators.required],
    contrasenya: ['', Validators.required]
  });

  iniciarSessio(): void {
    this.errorCredencials.set(null);

    if (this.formulariLogin.invalid) {
      this.formulariLogin.markAllAsTouched();
      return;
    }

    const { usuari, contrasenya } = this.formulariLogin.getRawValue();

    if (this.authService.iniciarSessio(usuari, contrasenya)) {
      this.router.navigateByUrl(this.returnUrl ?? RUTA_PER_DEFECTE);
    } else {
      this.errorCredencials.set('Usuari o contrasenya incorrectes.');
      this.formulariLogin.controls.contrasenya.reset();
    }
  }

  tancarSessio(): void {
    this.authService.tancarSessio();
  }

  private obtenirReturnUrl(): string | null {
    const valor = this.route.snapshot.queryParamMap.get('returnUrl');
    return valor && valor.startsWith('/') && !valor.startsWith('//') ? valor : null;
  }
}
