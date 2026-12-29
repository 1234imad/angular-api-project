import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Utilisateur {
  id: number;
  name: string;
  email: string;
  address: { city: string };
}

@Injectable({ providedIn: 'root' })
export class User {
  private http = inject(HttpClient);

  getUsers() {
    return this.http.get<Utilisateur[]>('https://jsonplaceholder.typicode.com/users');
  }
}
