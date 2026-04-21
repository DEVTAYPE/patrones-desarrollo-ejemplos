// Menu: plato principal, bebida, postre

class Menu {
  constructor(
    private readonly platoPrincipal: string,
    private readonly bebida?: string,
    private readonly postre?: string,
  ) {}

  // mostrar inforamcion
  displayInfo() {
    console.log(`
    TU MENU CONTIENE:
    Plato principal: ${this.platoPrincipal}
    Bebida: ${this.bebida || "No seleccionado"}
    Postre: ${this.postre || "No seleccionado"}
    `);
  }
}

// clase builder
interface IMenuBuilder {
  setPlatoPrincipal(plato: string): this;
  setPostre(postre: string): this;
  setBebida(bebida: string): this;
  build(): Menu;
}

class MenuBuilder implements IMenuBuilder {
  private platoPrincipal?: string;
  private postre?: string;
  private bebida?: string;

  setPlatoPrincipal(plato: string): this {
    this.platoPrincipal = plato;
    return this;
  }

  setPostre(postre: string): this {
    this.postre = postre;
    return this;
  }

  setBebida(bebida: string): this {
    this.bebida = bebida;
    return this;
  }

  build(): Menu {
    if (!this.platoPrincipal) {
      throw new Error("El plato principal es obligatorio");
    }

    return new Menu(this.platoPrincipal, this.bebida, this.postre);
  }
}

// EJEMPLO DE USO

const menu1 = new MenuBuilder()
  .setPlatoPrincipal("Arroz verde")
  .setBebida("Soda")
  .build();

const menu2 = new MenuBuilder()
  .setPlatoPrincipal("Arroz verde 2")
  .setPostre("Postre de cereza")
  .build();

menu1.displayInfo();
menu2.displayInfo();
