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
  //reactive-form
  signupForm:FormGroup;
  constructor(private fb:FormBuilder, private router: Router){
    this.signupForm=this.fb.group({
    email:['',[Validators.required, Validators.email]],
    password:['',[Validators.required , Validators.minLength(6)]],
    confirmPassword:['',[Validators.required]]
  });
  }
   onSubmit(){
    const email=this.signupForm.value;
    console.log('Form submitted:', this.signupForm.value);
    if(this.signupForm.valid){ //checks if all inputs are filled
      //Fetch old users from localStorage
    const users=JSON.parse(localStorage.getItem('users') || '[]');
         //Check if email already exists
    const exists = users.find((u: any) => u.email === email);

    if (exists) {
      alert('Email already registered! Please login instead.');
      this.router.navigate(['/login']);
      return; // stop further execution
    }
      //Add new user
      users.push(this.signupForm.value);
      //Save back to localStorage
      localStorage.setItem('users',JSON.stringify(users));
      alert('Sign Up successfull! Please Login now')
      this.router.navigate(['/login'])
    }
  }
  GotoLogin(){
    this.router.navigate(['/login'])
  }
}
