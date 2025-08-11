import { Component } from '@angular/core';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee-dashboard',
  templateUrl: './employee-dashboard.component.html',
  styleUrls: ['./employee-dashboard.component.css']
})
export class EmployeeDashboardComponent {

  employees:any;

  constructor(private service:EmployeeService){
    this.getAllEmployees();
  }

  getAllEmployees(){
    this.service.getAllEmployees().subscribe( result => {
    console.log(result)
    this.employees = result
    })
    alert("View All Employees")
  }

  deleteEmployee(id:any){
    this.service.deleteEmployee(id).subscribe(result => {
      if(result){
        alert("Employee Deleted Successfully")
      }else{
        alert("Something went wrong")
      }
    })

  }
}
