import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import type { Employee } from './employee.interface';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Get()
  getEmployees(): Employee[] {
    return this.employeesService.getAllEmployees();
  }

  @Get('highest/salary')
  getHighestPaidEmployee(): Employee {
    return this.employeesService.getHighestPaidEmployee();
  }

  @Get(':id')
  getEmployeeById(@Param('id') id: string): Employee | undefined {
    return this.employeesService.getEmployeeById(Number(id));
  }

  @Post()
  createEmployee(@Body() employee: Employee) {
    return this.employeesService.addEmployee(employee);
  }
}
