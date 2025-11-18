import { Component, OnInit } from '@angular/core';
import { ProdutosService } from '../services/produtos.component';
import { Produto } from '../models/produto';

@Component({
  selector: 'app-produtos',
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css']
})
export class ProdutosComponent implements OnInit {
  produtos: Produto[] = [];
  termoBusca = '';

  constructor(private produtosService: ProdutosService) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.produtosService.getProdutos().subscribe(data => this.produtos = data);
  }

  buscar(): void {
    if (this.termoBusca) {
      this.produtosService.searchProdutos(this.termoBusca).subscribe(data => this.produtos = data);
    } else {
      this.carregarProdutos();
    }
  }
}