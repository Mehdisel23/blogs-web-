import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [CommonModule , ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  registerForm : FormGroup;

  constructor(private service :AuthService , private fb : FormBuilder){
    this.registerForm = this.fb.group({
      full_name:['' , Validators.required],
      email : ['' ,[Validators.required , Validators.email]],
      password :['',[Validators.required ,Validators.minLength(6)]],
      password_confirmation: ['', Validators.required],
      description:['' , Validators.required]
    })
  }

  public onRegister(){
    if (this.registerForm.invalid) {
      console.log('Form invalid');
      return;
    }
    const request = this.registerForm.value;
    this.service.register(request).subscribe({
      next : res => console.log("registred" , res),
      error: err => console.error('Error:', err)
    })
  }
}
