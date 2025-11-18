import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// -----------------------------------------------------
// CAMINHO CORRIGIDO: Certifique-se de que o caminho seja "./..." e não tenha a extensão ".ts"
import { AdicionaContatoComponent } from './adiciona-contato/adiciona-contato.component'; 
// -----------------------------------------------------

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AdicionaContatoComponent], 
  template: `
    <app-adiciona-contato></app-adiciona-contato>
  `,
  styles: [] 
})
export class AppComponent {
  title = 'Agenda';
}