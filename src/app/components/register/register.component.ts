import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

constructor(private service:EmployeeService, private router:Router) {}

  employee=new FormGroup ({
    name:new FormControl('',[Validators.minLength(3), Validators.required]),
    email:new FormControl('',[Validators.email,Validators.required]),
    password:new FormControl('',[Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/), Validators.required])
  })
  register(){
    this.service.register(this.employee.value).subscribe(
      {
          next: (result) => {
            if (this.employee.valid) {
             console.log(this.employee.value);
              alert('Registered successfully!');
              this.router.navigateByUrl('login')
        }
        else{
          this.employee.markAllAsTouched();
          console.log('Form is invalid:', this.employee.errors);
          alert("Fill all details correctly")
        }
        },
        error : (httpErrorResponse:any) => {
          console.log(httpErrorResponse);
          alert(httpErrorResponse.error.message)
        }
   } )
  }
 }


