
import { Component, ChangeDetectionStrategy, signal, computed, effect, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { GeminiService } from '../../services/gemini.service';
import { BehaviorSubject } from 'rxjs';
import { ContratoService } from '../../services/contrato-service';

interface Message {
  text: string;
  sender: 'user' | 'ai';
  source?: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  providers: [GeminiService],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private geminiService = inject(GeminiService);
  private contratoService = inject(ContratoService); 
 
  newMessage = signal('');
  messages = signal<Message[]>([
    {
      text: 'Olá, como ajudá-lo?',
      sender: 'ai',
      source: '',
    },
  ]);
  isLoading = signal(false);

  idContratoSelecionado: number | null = null;

  contrato = signal<any[]>(null); 
  
  contractDetails = this.contratoService.contractDetailsForChat;

  constructor() {
    
    // Effect para carregar os detalhes do contrato sempre que idContratoSelecionado mudar
    effect(() => {
      if (this.idContratoSelecionado !== null) {
       //  this.getAttributesContratoById(this.idContratoSelecionado);
          console.log(' caiu aqui:');
      }
    });

  }

   ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if(this.idContratoSelecionado !== null) {
     
    }

    this.contratoService.idContratoSelecionado.subscribe(id => {
      this.idContratoSelecionado = id;
      console.log('ID contrato selecionado atualizado - ChatComponent:', id);
    });  
   
  }

  async sendMessage() {
    const text = this.newMessage().trim();
    if (!text || this.isLoading()) return;
    
    this.messages.update(m => [...m, { text, sender: 'user' }]);
    this.newMessage.set('');
    this.isLoading.set(true);

    try {
      const aiResponse = await this.geminiService.generateContent(text);
      this.messages.update(m => [...m, { text: aiResponse, sender: 'ai', source: '' }]);
    } catch (error) {
      console.error('Error sending message:', error);
      this.messages.update(m => [...m, { text: 'Desculpe, ocorreu um erro.', sender: 'ai' }]);
    } finally {
      this.isLoading.set(false);
    }
  }
  
  sendSuggestion(suggestion: string) {
    this.newMessage.set(suggestion);
    this.sendMessage();
  }

  /* 
  initChat() {
    const id = 2; //id de teste
    this.contratoService.initChat(id).subscribe(response => {
      this.messages.set(response);
      console.log('response: ', response);
    });
  }
  */

  getAttributesContratoById(idContrato: number) {
   
  }

  mostrarTelaChat(): boolean {
    let mostrarTela: boolean;
    this.contratoService.mostrarTela.subscribe(viz => {
    mostrarTela = viz;
      console.log('Mostrar tela - ChatComponent:', viz);
    }); 
    return mostrarTela;
  }

}
