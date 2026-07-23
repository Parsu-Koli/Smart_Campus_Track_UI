import { Component } from '@angular/core';
import { DepartmentService } from '../../../Services/department-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-all-departments',
  imports: [CommonModule],
  templateUrl: './all-departments.html',
  styleUrl: './all-departments.css',
})
export class AllDepartments {

  departments: any[]=[];
  
  constructor(private departmentservice: DepartmentService){}

   ngOnInit(): void {
    this.departmentservice.GetAllDepartment().subscribe({
      next: (data: any[]) => {
        this.departments = data;
      },
      error: (error: any) => {
        console.error('Error fetching department items:', error);
      }
    });
  }
}
