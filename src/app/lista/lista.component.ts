// ============================================================
// lista.component.ts - COMPONENTE HIJO CON LISTA
// ============================================================
// Este componente muestra cómo:
//   - Recibir un arreglo del padre (con @Input)
//   - Repetir elementos en la vista (con @for y track)
// ============================================================

import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lista',                 // Se usa como <app-lista [elementos]="..."></app-lista>
  standalone: true,
  templateUrl: './lista.component.html', // Vista (HTML) del componente lista
  styleUrl: './lista.component.css'      // Estilos (CSS) del componente lista
})
export class ListaComponent {
  // @Input  -> el PADRE nos manda este arreglo
  // En el HTML del padre se ve así: <app-lista [elementos]="lista"></app-lista>
  @Input() elementos: string[] = [];
}
