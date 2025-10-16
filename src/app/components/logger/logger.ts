import { Component, inject } from '@angular/core';
import { SharedService } from '../../services/shared-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-logger',
  standalone: false,
  templateUrl: './logger.html',
  styleUrl: './logger.css'
})
export class Logger {
    private shared = inject(SharedService);
    private sub: Subscription = this.shared.notifications$.subscribe((msg: string) => {
    this.latest = msg;
    });
    latest: string | null = null;
 
    ngOnDestroy() { this.sub.unsubscribe(); }
}
