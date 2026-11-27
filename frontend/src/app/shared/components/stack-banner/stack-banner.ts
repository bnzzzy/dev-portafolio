import { Component, input } from '@angular/core';

export interface StackItem {
  name: string;
  icon: string; // archivo en /icons/stack/<icon>.svg
}

/**
 * Cinta de tecnologías que avanza en loop. La lista se dibuja dos veces para que
 * el desplazamiento no tenga cortes; la copia queda oculta a lectores de pantalla.
 * Con prefers-reduced-motion se muestra quieta y en varias filas.
 */
@Component({
  selector: 'app-stack-banner',
  templateUrl: './stack-banner.html',
  styleUrl: './stack-banner.scss',
})
export class StackBanner {
  readonly items = input.required<StackItem[]>();
}
