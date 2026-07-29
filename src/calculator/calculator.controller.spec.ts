import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { CalculatorController } from './calculator.controller';
import { CalculatorService } from './calculator.service';

describe('CalculatorController', () => {
  let controller: CalculatorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CalculatorController],
      providers: [CalculatorService],
    }).compile();

    controller = module.get<CalculatorController>(CalculatorController);
  });

  it('debería devolver el resultado de sumar', () => {
    expect(controller.sumar(2, 3)).toEqual({ resultado: 5 });
  });

  it('debería devolver el resultado de restar', () => {
    expect(controller.restar(5, 3)).toEqual({ resultado: 2 });
  });

  it('debería devolver el resultado de multiplicar', () => {
    expect(controller.multiplicar(4, 3)).toEqual({ resultado: 12 });
  });

  it('debería devolver el resultado de dividir', () => {
    expect(controller.dividir(10, 2)).toEqual({ resultado: 5 });
  });

  it('debería lanzar un error al dividir entre cero', () => {
    expect(() => controller.dividir(10, 0)).toThrow(BadRequestException);
  });
});
