import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule , RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  constructor(private route:Router){}

  public isLoggedIn():boolean{
    return !!localStorage.getItem('sanctum_token');
  }

  public logout(){
    localStorage.removeItem('sanctum_token');
    this.route.navigate(['/login']);
  }
}
