import type React from 'react';

export const CHEST_APP_CONFIG = {
  /**
   * URL de destino ao clicar no botão "CONTINUAR" do pop-up final.
   */
  CONTINUE_URL: 'https://maxbr.online/',
  CONTINUE_TARGET: '_self' as '_self' | '_blank',

  /**
   * Espaço da logomarca no topo:
   * Informe uma URL de imagem em LOGO_IMAGE_URL para exibir sua logo oficial,
   * ou deixe vazio ("") para exibir o emblema padrão configurável.
   */
  BRAND: {
    LOGO_IMAGE_URL: '/assets/aistudio/Raposa_Mascote_em_Corrida_Neon_a317f766.png',
    LOGO_ALT: 'Logomarca Raposa Neon',
    PLACEHOLDER_LABEL: 'SUA LOGO',
  },

  /**
   * Textos principais da página
   */
  PAGE_TEXTS: {
    TITLE: 'ABRA OS BAÚS',
    SUBTITLE: 'Você tem 3 chaves para completar a experiência',
    KEYS_LABEL_SINGULAR: 'chave disponível',
    KEYS_LABEL_PLURAL: 'chaves disponíveis',
    CHEST_PREFIX: 'BAÚ',
    CHEST_OPENED_TAG: 'ABERTO',
    CHEST_PRIZE_TAG: 'PREMIADO',
    CHEST_EMPTY_TEXT: 'Vazio',
    CHEST_PRIZE_TEXT: 'Melhor prêmio: 30 rodadas grátis de R$ 2,00',
    CHEST_PRIZE_LINES: [
      'Melhor prêmio:',
      '30 rodadas grátis',
      'de R$ 2,00',
    ],
    STATUS_INITIAL: 'Escolha um baú para usar sua primeira chave.',
    STATUS_AFTER_FIRST: 'Baú vazio! Você ainda tem 2 chaves — escolha outro baú.',
    STATUS_AFTER_SECOND: 'Você encontrou o prêmio! Use sua última chave em outro baú.',
    STATUS_COMPLETED: 'Experiência concluída! Você utilizou todas as 3 chaves.',
    DEMO_NOTICE: 'Experiência demonstrativa interativa com resultado predefinido.',
    RESET_LABEL: 'Reiniciar demonstração',
  },

  /**
   * Textos configuráveis do pop-up de conclusão
   */
  MODAL_TEXTS: {
    TITLE: 'Melhor prêmio: 30 rodadas grátis de R$ 2,00',
    TITLE_LINES: [
      'Melhor prêmio:',
      '30 rodadas grátis',
      'de R$ 2,00',
    ],
    RULES: [
      '1- Crie sua conta',
      '2- Deposite a partir de R$ 20,00',
      '3- Receba seu prêmio automaticamente na sua conta!',
    ],
    CTA_LABEL: 'CONTINUAR',
  },

  /**
   * Configurações das notificações de jogadores
   */
  NOTIFICATIONS: {
    FIRST_NAMES: [
      'Lucas', 'Gabriel', 'Matheus', 'Rafael', 'Bruno', 'Pedro', 'João', 'Gustavo',
      'Felipe', 'Thiago', 'Rodrigo', 'Leonardo', 'Eduardo', 'Vinícius', 'André', 'Carlos',
      'Daniel', 'Henrique', 'Marcelo', 'Diego', 'Caio', 'Murilo', 'Igor', 'Fernando',
      'Leandro', 'Alexandre', 'Renan', 'Guilherme', 'Tiago', 'Danilo', 'Victor', 'Fábio',
      'Juliana', 'Camila', 'Mariana', 'Larissa', 'Beatriz', 'Amanda', 'Letícia', 'Bruna',
      'Fernanda', 'Patrícia', 'Gabriela', 'Vanessa', 'Carolina', 'Natália', 'Rafaela', 'Bianca',
      'Vitória', 'Aline', 'Thaís', 'Jéssica', 'Isabela', 'Helena', 'Sofia', 'Laura',
      'Carla', 'Renata', 'Daniela', 'Priscila', 'Tatiane', 'Luana', 'Paula', 'Adriana',
    ],
    PRIZES: [
      '30 rodadas de R$ 2,00',
      '10 rodadas de R$ 1,00',
      '20 rodadas de R$ 0,50 centavos',
      '60 rodadas de R$ 0,50 centavos',
      '10 rodadas de R$ 2,00',
    ],
    INITIAL_DELAY_MS: 800,
    INTERVAL_MS: 3000,
    VISIBLE_DURATION_MS: 2400,
  },

  /**
   * Configurações da mecânica
   */
  TOTAL_KEYS: 3,
  TOTAL_CHESTS: 6,
  CHEST_OPEN_ANIMATION_MS: 780,
  MODAL_REVEAL_DELAY_MS: 650,
  STORAGE_KEY: 'chest_experience_popup_locked_v2',
} as const;

export function handleContinueClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  targetUrl: string = CHEST_APP_CONFIG.CONTINUE_URL
): void {
  if (CHEST_APP_CONFIG.CONTINUE_TARGET === '_blank') {
    return;
  }

  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) {
    return;
  }

  event.preventDefault();
  window.setTimeout(() => {
    window.location.href = targetUrl;
  }, 180);
}
