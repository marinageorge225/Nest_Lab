import { Test, TestingModule } from '@nestjs/testing';
import { EmployeesService } from './employees.service';

describe('EmployeesService', () => {
  let service: EmployeesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmployeesService],
    }).compile();

    service = module.get<EmployeesService>(EmployeesService);
  });

  it('should return all employees', () => {
    expect(service.getAllEmployees().length).toBe(4);
  });

  it('should return employee by id', () => {
    expect(service.getEmployeeById(1)?.name).toBe('Marina');
  });

  it('should return highest paid employee', () => {
    expect(service.getHighestPaidEmployee().salary).toBe(18000);
  });
});
