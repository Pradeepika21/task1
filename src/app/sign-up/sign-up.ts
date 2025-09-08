import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {
  signupForm:FormGroup;
  constructor(private fb:FormBuilder, private router: Router){
    this.signupForm=this.fb.group({
    email:['',[Validators.required, Validators.email]],
    password:['',[Validators.required , Validators.minLength(6)]],
    confirmPassword:['',[Validators.required]]
  });
  }
   onSubmit(){
    console.log('Form submitted:', this.signupForm.value);
    if(this.signupForm.valid){
      const users=JSON.parse(localStorage.getItem('users') || '[]');
      users.push(this.signupForm.value);
      localStorage.setItem('users',JSON.stringify(users));
      alert('Registration successfull! Please Login')
      this.router.navigate(['/login'])
    }
  }
  GotoLogin(){
    this.router.navigate(['/login'])
  }
}
