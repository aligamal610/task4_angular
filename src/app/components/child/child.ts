import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SharedService } from '../../services/shared-service';
import { Observable } from 'rxjs/internal/Observable';

@Component({
  selector: 'app-child',
  standalone: false,
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child {
   
  @Input() text:string = "" ;

  massage:string = "" ;

  @Output() textChange = new EventEmitter<string>();

  sendText():void{
    this.textChange.emit(this.massage);
  }
   constructor(public shared: SharedService) {}

  setHello(): void {
    this.shared.setMessage('Hello from Child'); 
  }

  @Output() usernameChange = new EventEmitter<string>();
  temp = '';
  emitUsername() { this.usernameChange.emit(this.temp); }
}
