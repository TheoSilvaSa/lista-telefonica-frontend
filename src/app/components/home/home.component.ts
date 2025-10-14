import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { PanelModule } from "primeng/panel";
import { InputTextModule } from "primeng/inputtext";
import { ButtonModule } from "primeng/button";
import { ContatoRequest, ContatoService } from '../../services/contato.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [PanelModule, InputTextModule, FormsModule, ButtonModule, NgIf],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  labelNovoContato: string = "Salvar";
  nome: string = '';
  telefone: string = '';
  
  constructor(private contatoService: ContatoService, private router: Router) {}

  novoContato(): void {
    const contatoParaSalvar: ContatoRequest = {
      nome: this.nome,
      telefone: this.telefone
    };

    this.contatoService.create(contatoParaSalvar).subscribe(() => {
      this.router.navigate(['/lista']);
    });
  }
}