import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { CalculatorService } from './calculator.service';

describe('CalculatorService', () => {
  let service: CalculatorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CalculatorService],
    }).compile();

    service = module.get<CalculatorService>(CalculatorService);
  });

  it('debería sumar dos números', () => {
    expect(service.sumar(2, 3)).toBe(5);
  });

  it('debería restar dos números', () => {
    expect(service.restar(5, 3)).toBe(2);
  });

  it('debería multiplicar dos números', () => {
    expect(service.multiplicar(4, 3)).toBe(12);
  });

  it('debería dividir dos números', () => {
    expect(service.dividir(10, 2)).toBe(5);
  });

  it('debería lanzar un error al dividir entre cero', () => {
    expect(() => service.dividir(10, 0)).toThrow(BadRequestException);
  });
});
