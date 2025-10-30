
import { Injectable } from '@angular/core';
import { ContratoService } from './contrato-service';

@Injectable()
export class GeminiService {
  // This is a mock service. In a real application, you would import and use
  // import { GoogleGenAI } from "@google/genai";
  // const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

  response: any;
  idContratoSelecionado: number | null = null;

  constructor(private contratoService: ContratoService) {
    this.contratoService.idContratoSelecionado.subscribe(id => {
      this.idContratoSelecionado = id;
      console.log('ID contrato selecionado atualizado - GeminiService:', id); 
    });}

  private mockResponses: { [key: string]: string } = {
    'Qual o salário de um Engenheiro de Software?': 'O salário de um Engenheiro de Software é R$15.825,00, conforme o anexo II do contrato.',
    'Qual o salário de um Scrum Master?': 'O salário de um Scrum Master é R$12.500,00, de acordo com a cláusula 5.3.',
    'Criar chamado para o suporte?': 'Entendido. Um chamado para o suporte foi aberto com o protocolo #2025-SUPPORT-789. A equipe de TI entrará em contato em breve.',
  };

   // mandar aqui a resposta que vem da API
  generateContent(prompt: string): Promise<string> {
    console.log(`Sending prompt to mock Gemini: "${prompt}"`);
    // In a real app:
    // const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
    // return response.text;
    const mensagem = {
      message: prompt,
      type: 'user',
      created_at: new Date().toISOString()
    };
    /* 
    return new Promise(resolve => {
      setTimeout(() => {
        //this.response = prompt; 
        this.contratoService.enviarMensagem(this.idContratoSelecionado, mensagem).subscribe(
          (resposta) => {
            this.response = resposta['message'];
            console.log('Mensagem enviada com sucesso:', this.response);
          },
          (erro) => {
            console.error('Erro ao enviar mensagem:', erro);
          }
        );
        resolve(this.response);
      }, 1500); // Simulate network delay
    });
    */
    return new Promise((resolve, reject) => {
    setTimeout(() => {
      this.contratoService.enviarMensagem(this.idContratoSelecionado, mensagem).subscribe(
        (resposta) => {
          this.response = resposta['message'];
          console.log('Mensagem enviada com sucesso:', this.response);
          resolve(this.response); // Resolva a Promise com a resposta
        },
        (erro) => {
          console.error('Erro ao enviar mensagem:', erro);
          reject(erro); // Em caso de erro, rejeite a Promise
        }
      );
    }, 2500); // Simulate network delay
  });

  }

}
