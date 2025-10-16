import { Component, inject, Input, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedService } from '../../services/shared-service';

@Component({
  selector: 'app-parent',
  standalone: false,
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {

  text:string = "" ;

  textChange:string = "" ;

  messageReceived(message: string):void {
    this.textChange = message;
  }

    inputText = '';

  constructor(public shared: SharedService) {}

  onInputChange(): void {
    this.shared.setMessage(this.inputText);
  }

  // private shared = inject(SharedService);
  username = 'Alice'; 
  messageFromChild = '';

  onUsernameFromChild(name: string) {
    this.messageFromChild = `Child set username to: ${name}`;
    this.shared.setsUser(name);
  }

}
