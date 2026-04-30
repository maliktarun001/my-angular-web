import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  title = 'hloUser';
  imageUrl = '/assets/images/car.png';
  // imageUrl:
  isDisabled = false;
  userName = "Malik";
  bgClr = "red"
  // events
  count = 0
  increment(){
  this.count++
  }

}
