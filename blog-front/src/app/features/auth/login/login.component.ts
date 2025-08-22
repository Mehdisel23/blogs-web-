import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  loginForm : FormGroup;

  constructor(private service : AuthService , private fb:FormBuilder ,private route:Router){

    this.loginForm = this.fb.group({
      email : ['' , Validators.required],
      password : ['', Validators.required]
    })

  }

 public login(){

  if (this.loginForm.invalid) {
      console.log('Form invalid');
      return;
    }
    const request = this.loginForm.value;
    this.service.login(request).subscribe({
      next : res =>{
      console.log("Logged in", res);

      // Navigate to dashboard (or any route you want)
      this.route.navigate(['/']); // replace '/dashboard' with your route
    },
      error: err => console.error('Error:', err)
    })

 }
}
