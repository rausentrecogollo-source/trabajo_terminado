class Calculadora {
  sumar(a: number, b: number): number {
    return a + b;
  }

  restar(a: number, b: number): number {
    return a - b;
  }

  multiplicar(a: number, b: number): number {
    return a * b;
  }

  dividir(a: number, b: number): number {
    if (b === 0) {
      console.log("No se puede dividir entre cero");
      return 0;
    }
    return a / b;
  }

  calcular(operacion: number, a: number, b: number): number {
    switch (operacion) {
      case 1:
        return this.sumar(a, b);
      case 2:
        return this.restar(a, b);
      case 3:
        return this.multiplicar(a, b);
      case 4:
        return this.dividir(a, b);
      default:
        throw new Error("Operación no válida");
    }
  }
}

const calc = new Calculadora();

console.log("calculadora: suma:1, resta:2, multiplicacion:3, division:4");
console.log("Suma:", calc.calcular(1, 5, 3));
console.log("Resta:", calc.calcular(2, 10, 4));
console.log("Multiplicación:", calc.calcular(3, 6, 2));
console.log("División:", calc.calcular(4, 12, 0));
