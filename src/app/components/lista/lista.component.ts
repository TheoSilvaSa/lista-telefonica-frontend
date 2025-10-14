import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { Contato, ContatoService } from '../../services/contato.service';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [CommonModule, PanelModule, ButtonModule, RouterLink],
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.scss'
})
export class ListaComponent implements OnInit {
  
  contatos: Contato[] = [];

  constructor(private contatoService: ContatoService, private router: Router) {}

  ngOnInit(): void {
    this.carregarContatos();
  }

  carregarContatos(): void {
    this.contatoService.findAll().subscribe(retorno => {
      this.contatos = retorno;
    });
  }

  visualizar(id: number): void {
    this.router.navigate(['/visualizar', id]);
  }

  excluir(id: number): void {
    if (confirm("Tem certeza que deseja excluir este contato?")) {
      this.contatoService.delete(id).subscribe(() => {
        this.carregarContatos();
      });
    }
  }
}