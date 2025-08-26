import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Usuario, TipoUsuario } from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'prime_user';

  // Estado reativo do usuário atual
  usuarioAtual = signal<Usuario | null>(this.getUsuarioDoStorage());

  constructor(private router: Router) {}

  /** Recupera usuário salvo no localStorage */
  private getUsuarioDoStorage(): Usuario | null {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Usuario) : null;
    } catch {
      return null;
    }
  }

  /** Verifica se há usuário autenticado */
  isAuthenticated(): boolean {
    return this.usuarioAtual() !== null;
  }

  /** Retorna o perfil/tipo do usuário logado */
  getPerfilUsuario(): TipoUsuario | null {
    return this.usuarioAtual()?.tipo ?? null;
  }

  /** Login fake (simulação) */
  loginFake(email: string, senha: string, baseUsuarios: Usuario[]): boolean {
    const user = baseUsuarios.find((u) => u.email === email && u.senha === senha);

    if (user) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
      this.usuarioAtual.set(user);
      return true;
    }

    return false;
  }

  /** Faz logout e redireciona */
  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.usuarioAtual.set(null);

    // evita erro de navegação se já estiver no /login
    if (this.router.url !== '/login') {
      this.router.navigate(['/login']);
    }
  }
}
