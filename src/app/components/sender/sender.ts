import { Component, inject } from '@angular/core';
import { SharedService } from '../../services/shared-service';

@Component({
  selector: 'app-sender',
  standalone: false,
  templateUrl: './sender.html',
  styleUrl: './sender.css'
})
export class Sender {
     private shared = inject(SharedService);
     message = '';

      send() { if (this.message.trim()) { this.shared.notifys(this.message); this.message = ''; } }
}
