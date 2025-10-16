import { Component, inject } from '@angular/core';
import {SharedService, Theme } from '../../services/shared-service';

@Component({
  selector: 'app-a',
  standalone: false,
  templateUrl: './a.html',
  styleUrl: './a.css'
})
export class A {
  
 private shared = inject(SharedService);
  username = '';

  applyUser() {
    this.shared.setUser(this.username);
    this.shared.notify(`User set: ${this.username}`);
  }

  toggleTheme() {
    const cur = (this.shared as any).stateSnapshot?.theme ?? 'light';  
    const next: Theme = cur === 'light' ? 'dark' : 'light';
    this.shared.setTheme(next);
    this.shared.notify(`Theme: ${next}`);
  }
}
