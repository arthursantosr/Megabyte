import { Component, OnInit } from '@angular/core';
import { ProdutosService } from '../services/produtos.component';
import { Produto } from '../models/produto';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  destaques: Produto[] = [];

  constructor(private produtosService: ProdutosService) {}

  ngOnInit(): void {
    this.produtosService.getProdutos().subscribe(data => this.destaques = data.slice(0, 3)); // Mock: primeiros 3
  }
}