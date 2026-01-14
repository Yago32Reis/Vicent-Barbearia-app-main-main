import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular'; 
import { RouterLink, Router } from '@angular/router';
import { AgendamentoService } from '../services/agendamento.service';

interface Plan {
  name: string;
  description: string;
  price: number;
  selected: boolean;
}

@Component({
  selector: 'app-planos',
  templateUrl: './planos.page.html',
  styleUrls: ['./planos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink, CurrencyPipe]  
})
export class PlanosPage implements OnInit {

  clienteNome: string = "João";

  plans: Plan[] = [
    { name: 'Plano 1 - Corte (Um pente)', description: 'Serviço uma vez por semana', price: 80.00, selected: false },
    { name: 'Plano 2 - Corte Máquina (Degradê)', description: 'Serviço uma vez por semana', price: 100.00, selected: false },
    { name: 'Plano 3 - Corte Máquina/Tesoura (Degradê)', description: 'Serviço uma vez por semana', price: 120.00, selected: false },
    { name: 'Plano 4 - Combo Corte + Barba Simples', description: 'Serviço uma vez por semana', price: 140.00, selected: false },
    { name: 'Plano 5 - Combo Corte + Barba Rústica', description: 'Serviço uma vez por semana', price: 160.00, selected: false },
  ];

  totalPrice: number = 0;

  constructor(
    private router: Router,
    private alertController: AlertController,
    private agendamentoService: AgendamentoService
  ) { }

  ngOnInit() {
    this.calculateTotal();
  }

  // FUNÇÃO ATUALIZADA: Agora redireciona para a escolha do barbeiro
  async avancarParaAgenda() {
    const selecionado = this.plans.filter(p => p.selected);

    if (selecionado.length > 0) {
      // 1. Salva o plano e o valor no serviço (definindo como tipo 'plano')
      this.agendamentoService.setDadosAgendamento(selecionado, this.totalPrice, 'plano');
      
      // 2. Redireciona para a escolha do barbeiro
      this.router.navigate(['/selecionar-barbeiro']);
      
    } else {
      // 3. Alerta caso o cliente não tenha escolhido nada
      const alert = await this.alertController.create({
        header: 'Atenção',
        message: `Sr. ${this.clienteNome}, por gentileza selecione um de nossos planos para prosseguir com o agendamento.`,
        buttons: ['OK']
      });

      await alert.present();
    }
  }

  togglePlanSelection(index: number) {
    this.plans.forEach((plan, i) => {
      if (i === index) {
        plan.selected = !plan.selected;
      } else {
        plan.selected = false;
      }
    });
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalPrice = this.plans
      .filter(p => p.selected)
      .reduce((sum, p) => sum + p.price, 0);
  }
}