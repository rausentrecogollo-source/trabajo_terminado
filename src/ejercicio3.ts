interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
}

class UsuarioService {
  private usuarios: Usuario[] = [];

  crear(usuario: Usuario): void {
    this.usuarios.push(usuario);
  }

  desactivar(id: number): void {
    const usuario = this.usuarios.find(u => u.id === id); // find busca el usuario con ese id
    if (usuario) {
      usuario.activo = false; 
    }
  }

  listarActivos(): Usuario[] {
    return this.usuarios.filter(u => u.activo); // filter devuelve solo los que están activos
  }
}


const servicio = new UsuarioService();

servicio.crear({ id: 1, nombre: "Nicolás", correo: "nico@mail.com", activo: true });
servicio.crear({ id: 2, nombre: "Laura", correo: "laura@mail.com", activo: true });
servicio.crear({ id: 3, nombre: "Erick", correo: "erick@mail.com", activo: false });


servicio.desactivar(2); 

console.log("Usuarios activos:", servicio.listarActivos()); 
