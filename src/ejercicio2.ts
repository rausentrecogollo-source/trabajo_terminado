class Articulo {
  codigo: number;
  descripcion: string;
  valorUnitario: number;
  cantidadDisponible: number;

  constructor(codigo: number, descripcion: string, valorUnitario: number, cantidadDisponible: number) {
    this.codigo = codigo;
    this.descripcion = descripcion;
    this.valorUnitario = valorUnitario;
    this.cantidadDisponible = cantidadDisponible;
  }
}

class ControlInventario {
  listaArticulos: Articulo[] = [];

  agregarArticulo(articulo: Articulo) {
    this.listaArticulos.push(articulo);
  }

  mostrarArticulos() {
    console.log("Listado de artículos en inventario:");
    for (let item of this.listaArticulos) {
      console.log(
        item.descripcion + 
        " - Valor: $" + item.valorUnitario + 
        " - Cantidad: " + item.cantidadDisponible
      );
    }
  }

  calcularValorTotal() {
    let sumaTotal = 0;
    for (let item of this.listaArticulos) {
      sumaTotal = sumaTotal + (item.valorUnitario * item.cantidadDisponible);
    }
    console.log("Valor total del inventario: $" + sumaTotal);
  }
}

let control = new ControlInventario();

let articulo1 = new Articulo(1, "Camisa deportiva", 32000, 5);
let articulo2 = new Articulo(2, "Jean clásico", 47000, 3);
let articulo3 = new Articulo(3, "Zapatillas urbanas", 82000, 2);

control.agregarArticulo(articulo1);
control.agregarArticulo(articulo2);
control.agregarArticulo(articulo3);

control.mostrarArticulos();
control.calcularValorTotal();
