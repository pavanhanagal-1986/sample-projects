import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private readonly API_DELAY = 1000; // 1 second delay to simulate network call

  constructor() { }

  /**
   * Get all employees
   * Simulates a GET API call
   * @returns Observable<Employee[]>
   */
  getAllEmployees(): Observable<Employee[]> {
    const employees: Employee[] = [
      {
        id: 1,
        name: 'John Smith',
        age: 32,
        phoneNumber: '+1 (555) 123-4567',
        position: 'Senior Developer'
      },
      {
        id: 2,
        name: 'Sarah Johnson',
        age: 28,
        phoneNumber: '+1 (555) 234-5678',
        position: 'UI/UX Designer'
      },
      {
        id: 3,
        name: 'Michael Chen',
        age: 35,
        phoneNumber: '+1 (555) 345-6789',
        position: 'Product Manager'
      },
      {
        id: 4,
        name: 'Emily Davis',
        age: 29,
        phoneNumber: '+1 (555) 456-7890',
        position: 'QA Engineer'
      },
      {
        id: 5,
        name: 'Robert Wilson',
        age: 41,
        phoneNumber: '+1 (555) 567-8901',
        position: 'DevOps Engineer'
      },
      {
        id: 6,
        name: 'Jessica Martinez',
        age: 26,
        phoneNumber: '+1 (555) 678-9012',
        position: 'Junior Developer'
      },
      {
        id: 7,
        name: 'David Thompson',
        age: 38,
        phoneNumber: '+1 (555) 789-0123',
        position: 'Tech Lead'
      },
      {
        id: 8,
        name: 'Amanda Brown',
        age: 31,
        phoneNumber: '+1 (555) 890-1234',
        position: 'Business Analyst'
      },
      {
        id: 9,
        name: 'Christopher Lee',
        age: 27,
        phoneNumber: '+1 (555) 901-2345',
        position: 'Frontend Developer'
      },
      {
        id: 10,
        name: 'Lisa Anderson',
        age: 33,
        phoneNumber: '+1 (555) 012-3456',
        position: 'Backend Developer'
      }
    ];

    return of(employees).pipe(delay(this.API_DELAY));
  }

  /**
   * Get employee by ID
   * @param id - Employee ID
   * @returns Observable<Employee | null>
   */
  getEmployeeById(id: number): Observable<Employee | null> {
    return new Observable(observer => {
      this.getAllEmployees().subscribe(employees => {
        const employee = employees.find(emp => emp.id === id) || null;
        observer.next(employee);
        observer.complete();
      });
    });
  }
}
