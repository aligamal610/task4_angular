import { Component, inject } from '@angular/core';
import { SharedService } from '../../services/shared-service';
import { Subscription } from 'rxjs/internal/Subscription';

@Component({
  selector: 'app-b',
  standalone: false,
  templateUrl: './b.html',
  styleUrl: './b.css'
})
export class B {
    shared = inject(SharedService);
  latestNotification: string | null = null;

  private sub: Subscription = this.shared.notifications$.subscribe((msg: string) => {
    this.latestNotification = msg; 
  });

  ngOnDestroy() { this.sub.unsubscribe(); }
}

function takeUntilDestroyed(): import("rxjs").OperatorFunction<string, unknown> {
  throw new Error('Function not implemented.');
}

