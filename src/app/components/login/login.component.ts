
import { Component } from '@angular/core';
import { EmployeeService } from 'src/app/services/employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor (private service:EmployeeService, private router:Router){}

  userLogin={
    username :'',
    password : ''
  }

  login(){
    this.service.login(this.userLogin).subscribe(result =>{
      console.log(result);

    if(result && result.email === this.userLogin.username && result.password === this.userLogin.password) {
      alert("Login Successful!")
      this.router.navigateByUrl('dashboard')
      localStorage.setItem('token', 'dummy-token');
    }
    else{
      alert("Invalid Credentials")
    }
    })
  }
}
