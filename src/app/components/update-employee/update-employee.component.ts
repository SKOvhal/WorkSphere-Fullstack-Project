import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-update-employee',
  templateUrl: './update-employee.component.html',
  styleUrls: ['./update-employee.component.css']
})
export class UpdateEmployeeComponent {

  constructor(private service:EmployeeService, private route:ActivatedRoute, private router:Router){}
  emp !: any;
  employee!: FormGroup

  ngOnInit(): void {

  const id = this.route.snapshot.paramMap.get('id');

  this.employee=new FormGroup ({
      id: new FormControl(''),
      name:new FormControl('',[Validators.minLength(3), Validators.required]),
      email:new FormControl('',[Validators.email,Validators.required]),
      password:new FormControl('',[Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/), Validators.required])
    })

    this.service.getEmpById(id).subscribe( result => {
      this.emp = result;

      this.employee.patchValue({
        id: result.id,
        email: result.email,
        name: result.name,
        password: result.password,
      })
    })
  }

  update(){
    this.service.updateEmployee(this.employee.value).subscribe(result => {
      if(result){
        alert("Employee Updated")
        this.router.navigateByUrl('dashboard')
      }else{
        alert('something went wrong')
      }
    })
  }
}
