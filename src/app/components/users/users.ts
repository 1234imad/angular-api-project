import { Component, OnInit, inject, signal } from '@angular/core';
import { User, Utilisateur } from '../../services/user';

@Component({
  selector: 'app-users',
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {
  private userService = inject(User);

  users = signal<Utilisateur[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: data => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement');
        this.loading.set(false);
      }
    });
  }
}
