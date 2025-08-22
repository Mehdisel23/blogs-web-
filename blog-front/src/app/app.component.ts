import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from "./features/pages/home/home.component";
import { ɵEmptyOutletComponent } from "../../node_modules/@angular/router/router_module.d-Bx9ArA6K";
import { NavbarComponent } from './shared/compnents/navbar/navbar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'blog-front';
}
