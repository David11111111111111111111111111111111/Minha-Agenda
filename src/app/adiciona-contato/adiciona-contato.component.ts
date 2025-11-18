import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// Módulos ESSENCIAIS para Reactive Forms
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { Contato, TipoContato } from '../contato'; 

@Component({
  selector: 'app-adiciona-contato',
  standalone: true,
  // ReactiveFormsModule deve OBRIGATORIAMENTE estar aqui para o FormBuilder funcionar
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './adiciona-contato.component.html',
  styleUrls: ['./adiciona-contato.component.css']
})
export class AdicionaContatoComponent implements OnInit {
  contatos: Contato[] = []; 
  contatoForm!: FormGroup;
  tiposContato = Object.values(TipoContato); 

  // Injeta o FormBuilder (AGORA FUNCIONARÁ)
  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.contatoForm = this.fb.group({
      nome: ['', [Validators.required]], 
      telefone: ['', [Validators.required]], 
      email: ['', [Validators.required, Validators.email]],
      aniversario: ['', [Validators.required]], 
      tipo: [TipoContato.AMIGO]
    });
    
    // ... restante dos métodos (carregarContatos, etc.)
    this.carregarContatos();
  }

  // --- MÉTODOS DE LOCALSTORAGE e ADICIONAR (omiti o corpo para brevidade, mas devem estar aqui) ---
  carregarContatos(): void {
    const contatosSalvos = localStorage.getItem('agenda_contatos');
    if (contatosSalvos) {
      const contatosArray = JSON.parse(contatosSalvos);
      this.contatos = contatosArray.map((c: any) => new Contato(
        c._nome, c._telefone, c._email, c._aniversario, c._tipo
      ));
    }
  }

  salvarContatos(): void {
    localStorage.setItem('agenda_contatos', JSON.stringify(this.contatos));
  }

  adicionarContato() {
    if (this.contatoForm.valid) {
      const formValue = this.contatoForm.value;
      const novoContato = new Contato(
        formValue.nome, formValue.telefone, formValue.email, formValue.aniversario, formValue.tipo
      );

      this.contatos.push(novoContato);
      this.salvarContatos(); 
      
      this.contatoForm.reset({ tipo: TipoContato.AMIGO });
    } else {
      this.contatoForm.markAllAsTouched();
    }
  }
}