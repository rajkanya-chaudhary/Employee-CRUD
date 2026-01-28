import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Employee } from './employee.model';
import { EmployeeService } from './service/employee';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
   providers: [EmployeeService],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {

  protected readonly title = signal('Employee CRUD');

  employees: Employee[] = [];
  employee: Employee = { name: '', age: 0, designation: '' };
  isEdit = false;

  constructor(private service: EmployeeService) {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => this.employees = data);
  }

  save() {
    if (this.isEdit && this.employee.id) {
      this.service.update(this.employee.id, this.employee).subscribe(() => {
        this.reset();
        this.load();
      });
    } else {
      this.service.save(this.employee).subscribe(() => {
        this.reset();
        this.load();
      });
    }
  }

  edit(emp: Employee) {
    this.employee = { ...emp };
    this.isEdit = true;
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => this.load());
  }

  reset() {
    this.employee = { name: '', age: 0, designation: '' };
    this.isEdit = false;
  }
}
