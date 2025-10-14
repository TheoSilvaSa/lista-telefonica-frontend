import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { Contato, ContatoService } from '../../services/contato.service';

@Component({
  selector: 'app-visualizar',
  standalone: true,
  imports: [CommonModule, PanelModule, ButtonModule, RouterLink],
  templateUrl: './visualizar.component.html',
  styleUrl: './visualizar.component.scss'
})
export class VisualizarComponent implements OnInit {
  contato: Contato | undefined;

  constructor(
    private activatedRoute: ActivatedRoute,
    private contatoService: ContatoService
  ) {}

  ngOnInit(): void {
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');
    if (idParam) {
      const id = +idParam;
      this.contatoService.findById(id).subscribe(retorno => {
        this.contato = retorno;
      });
    }
  }
}