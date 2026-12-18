import { Component } from '@angular/core';
import { MatCardModule} from '@angular/material/card';
import { MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-home',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  tituloVitrini = 'Jogos em Destaque';
  mensagemCompra = 'Compre agora e economize!';
 
  comprarJogo(nomeJogo: string) {
    this.mensagemCompra = `Você comprou o jogo: ${nomeJogo}. Aproveite!`;
  }

}