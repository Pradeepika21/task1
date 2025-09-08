import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginForm: FormGroup;
  constructor(private fb: FormBuilder, private router:Router){
    this.loginForm = this.fb.group({
    email:['',[Validators.required],[Validators.email]],
    password:['',[Validators.required],[Validators.minLength(6)]]
    });
  }

  onSubmit(){
    const {email,password}=this.loginForm.value;
    const users=JSON.parse(localStorage.getItem('users')||'[]');
    const found=users.find((u:any)=>u.email===email && u.password===password)

    if(found){
      localStorage.setItem('loggedInUser',JSON.stringify(found));
      this.router.navigate(['/products']);
    }
    else{
      alert('Invalid credentials')
    }
  }
  GotoSignup(){
    this.router.navigate(['/sign-up'])
  }
}
