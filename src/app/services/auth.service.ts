import { Service, computed, signal } from '@angular/core';

export interface Usuari {
  nom: string;
}

const CREDENCIALS_SIMULADES = { usuari: 'admin', contrasenya: 'receptari' };
const STORAGE_KEY_USUARI = 'recipe_archive_usuari';

@Service()
export class AuthService {
  private readonly usuariActual = signal<Usuari | null>(this.carregarUsuari());

  readonly usuari = this.usuariActual.asReadonly();
  readonly autenticat = computed(() => this.usuariActual() !== null);

  iniciarSessio(usuari: string, contrasenya: string): boolean {
    const correctes =
      usuari.trim() === CREDENCIALS_SIMULADES.usuari && contrasenya === CREDENCIALS_SIMULADES.contrasenya;

    if (!correctes) {
      return false;
    }

    const nouUsuari: Usuari = { nom: usuari.trim() };
    this.usuariActual.set(nouUsuari);
    sessionStorage.setItem(STORAGE_KEY_USUARI, JSON.stringify(nouUsuari));
    return true;
  }

  tancarSessio(): void {
    this.usuariActual.set(null);
    sessionStorage.removeItem(STORAGE_KEY_USUARI);
  }

  private carregarUsuari(): Usuari | null {
    try {
      const dades = sessionStorage.getItem(STORAGE_KEY_USUARI);
      return dades ? (JSON.parse(dades) as Usuari) : null;
    } catch {
      return null;
    }
  }
}
