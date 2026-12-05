// ============================================================
// app.component.ts - COMPONENTE RAÍZ
// ============================================================
// Un componente es un bloque reutilizable de UI con tres partes:
//   1) Lógica (este archivo .ts) -> datos y comportamiento
//   2) Vista (template HTML)      -> lo que se ve en pantalla
//   3) Estilo (CSS)              -> cómo se ve
//
// El @Component({...}) "decora" la clase y le dice a Angular:
//   - selector: nombre de la etiqueta HTML (<app-root>)
//   - standalone: este componente se usa solo (no necesita módulos)
//   - templateUrl: plantilla HTML en un archivo aparte (app.component.html)
//   - styleUrl:    CSS en un archivo aparte (app.component.css)
// ============================================================

import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SaludoComponent } from './saludo/saludo.component';
import { ListaComponent } from './lista/lista.component';

@Component({
  selector: 'app-root',                  // <app-root> en index.html
  standalone: true,                       // Componente independiente (Angular moderno)
  imports: [SaludoComponent, FormsModule, ListaComponent], // Aquí se importan otros componentes y módulos que usa la plantilla (FormsModule para [(ngModel)])
  templateUrl: './app.component.html',    // Vista (HTML) del componente raíz
  styleUrl: './app.component.css'         // Estilos (CSS) del componente raíz
})
export class AppComponent {
  // -------- DATOS (estado del componente) --------

  // Con "signal" Angular sabe CUÁNDO cambia el dato y actualiza la vista.
  // Piensa en un signal como una variable "reactiva".
  contador = signal(0);

  // Texto de bienvenida que se muestra mientras el campo "titulo" esté vacío
  tituloInicial = 'Hola, este es tu primer proyecto Angular.';

  // Empieza vacío: el campo de texto muestra la pista y el usuario escribe su propio título
  titulo = '';

  // Arreglo de ejemplo que se le pasa al componente hijo <app-lista>
  lista = ['Manzana', 'Banana', 'Cereza'];

  // Color de fondo: se pasa a la variable CSS --color-fondo del <main> (ver app.component.html y .css)
  colorFondo = '#ffffff';

  // -------- MÉTODOS (comportamiento) --------

  cambiarTitulo() {
    this.titulo = '¡El título ha cambiado! Has hecho clic a las ' + new Date().toLocaleTimeString();
  }

  // Se ejecuta cuando el componente hijo (<app-saludo>) emite el evento "incrementar"
  contadorActualizado(nuevoValor: number) {
    this.contador.set(nuevoValor);
  }

  // Pone el contador en 0 (llamado desde el botón "Reiniciar contador")
  resetearContador() {
    this.contador.set(0);
  }
}
