import { Component, inject } from '@angular/core';
import { SharedService } from '../../services/shared-service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
      shared = inject(SharedService);
}
