import { Injectable } from '@nestjs/common';
import { Employee } from './employee.interface';

@Injectable()
export class EmployeesService {
  private employees: Employee[] = [
    {
      id: 1,
      name: 'Marina',
      age: 21,
      salary: 12000,
    },
    {
      id: 2,
      name: 'Ahmed',
      age: 25,
      salary: 15000,
    },
    {
      id: 3,
      name: 'Sara',
      age: 23,
      salary: 18000,
    },
    {
      id: 4,
      name: 'Mina',
      age: 27,
      salary: 10000,
    },
  ];

  getAllEmployees(): Employee[] {
    return this.employees;
  }

  getEmployeeById(id: number): Employee | undefined {
    return this.employees.find((employee) => employee.id === id);
  }

  getHighestPaidEmployee(): Employee {
    return this.employees.reduce((highest, current) =>
      current.salary > highest.salary ? current : highest,
    );
  }

  addEmployee(employee: Employee) {
    this.employees.push(employee);

    return {
      message: 'Employee added successfully',
      employee,
    };
  }
}
