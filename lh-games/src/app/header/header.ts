import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule, 
    MatButtonModule,
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  @Output() mudarTela = new EventEmitter<string>();

  irPara(tela: string) {
    this.mudarTela.emit(tela);
  }
}
