import {
  API,
  formatBRL,
  formatIntlWhatsApp,
  validateIntlWhatsApp
} from '../../js/api.js';

const META_SUGGESTED_TEMPLATES = [
  {
    name: 'dex_novo_pedido',
    category: 'UTILIDADE',
    title: 'Novo pedido recebido (Dono / Cliente)',
    body: 'Olá {{1}}! Recebemos o pedido {{2}} na DEX IMPORTS no valor de {{3}} ({{4}}). Acompanhe o status pelo painel ou fale conosco se precisar de ajuda.'
  },
  {
    name: 'dex_pagamento_aprovado',
    category: 'UTILIDADE',
    title: 'Pagamento aprovado (Pix / Cartão)',
    body: 'Pagamento confirmado! O pedido {{1}} no valor de {{2}} foi aprovado na DEX IMPORTS e já entrou em separação para envio.'
  },
  {
    name: 'dex_pedido_enviado',
    category: 'UTILIDADE',
    title: 'Pedido enviado com rastreio (Cliente)',
    body: 'Olá {{1}}! Seu manto do pedido {{2}} já foi postado. Código de rastreio: {{3}}.'
  }
];

function getPushPermissionState() {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return { status: 'unsupported', label: 'Navegador sem suporte a Push', variant: 'off' };
  }
  if (Notification.permission === 'granted') {
    return { status: 'granted', label: 'Push autorizado', variant: 'prod' };
  }
  if (Notification.permission === 'denied') {
    return { status: 'denied', label: 'Push bloqueado no navegador', variant: 'err' };
  }
  return { status: 'default', label: 'Push não autorizado ainda', variant: 'warn' };
}

export async function renderNotificationsSection(container, ui) {
  const settings = await API.getSettings();
  const notifCfg = settings.notifications || {};
  const ev = notifCfg.events || {};
  const pushState = getPushPermissionState();
  const outbox = API.getEmailOutbox();
  const wa2 = API.getWhatsAppBusinessConfig();
  const canInstallPwa = Boolean(window.__dexDeferredInstallPrompt);

  container.innerHTML = `
    <!-- Hero Status Notificações + Simulador de Pedido -->
    <div class="mp-status-hero ${pushState.variant === 'prod' ? 'mp-status-prod' : 'mp-status-test'}">
      <div class="mp-status-hero-left">
        <div class="mp-brand-mark">
          <i class="fa-solid fa-bell"></i>
        </div>
        <div>
          <div class="mp-status-top-row">
            <span class="mp-gateway-label">Alertas em Tempo Real • Fase 1 Ativa</span>
            <span class="mp-status-pill mp-pill-${pushState.variant === 'prod' ? 'prod' : pushState.variant === 'err' ? 'off' : 'test'}">
              <span class="mp-status-dot"></span>
              ${ui.esc(pushState.label)}
            </span>
          </div>
          <h2 class="mp-hero-title">Saiba na hora quando entrar pedido ou confirmar pagamento</h2>
          <p class="mp-hero-sub">
            Instale o painel como aplicativo no celular (PWA) para receber <strong>push com som e vibração</strong>,
            <strong>e-mails automáticos</strong> (dono e cliente) e <strong>botão WhatsApp manual</strong> em cada pedido — zero automação pirata.
          </p>
        </div>
      </div>
      <div class="mp-status-hero-right">
        <button type="button" class="btn-neon-admin" id="btnSimulateOrderNotif">
          <i class="fa-solid fa-bolt"></i> Simular pedido de teste
        </button>
        <div class="mp-last-tested">Dispara Central + Push + E-mail simulado</div>
      </div>
    </div>

    ${pushState.status !== 'granted' ? `
      <div class="notif-permission-callout ${pushState.status === 'denied' ? 'is-blocked' : ''}">
        <div class="notif-permission-callout-body">
          <i class="fa-solid ${pushState.status === 'denied' ? 'fa-bell-slash' : 'fa-mobile-screen-button'}"></i>
          <div>
            <strong>${pushState.status === 'denied' ? 'Notificações bloqueadas neste navegador' : 'Ative o Push para ser avisado no celular mesmo sem olhar o painel'}</strong>
            <p>
              ${pushState.status === 'denied'
                ? 'Para liberar: toque no ícone de cadeado ao lado do endereço do site → Permissões → Notificações → Permitir e recarregue.'
                : pushState.status === 'unsupported'
                  ? 'No iPhone, toque em Compartilhar → "Adicionar à Tela de Início" e abra o app DEX Admin para habilitar notificações push.'
                  : 'Clique no botão ao lado para autorizar avisos imediatos com som e vibração quando entrar um pedido ou pagamento.'}
            </p>
          </div>
        </div>
        ${pushState.status === 'default' ? `
          <button type="button" class="btn-neon-admin" id="btnRequestPushInline">
            <i class="fa-solid fa-bell"></i> Ativar Push agora
          </button>
        ` : ''}
      </div>
    ` : ''}

    <div class="payments-layout-grid">
      <!-- COLUNA 1: CANAIS DO DONO, PUSH/PWA & INTERRUPTORES -->
      <div class="payments-col">
        <form id="notifChannelsForm" class="admin-card">
          <h3><i class="fa-solid fa-address-book"></i> Canais de Aviso do Dono</h3>
          <p class="card-desc">
            Configure o WhatsApp (também exibido no botão flutuante da loja) e o e-mail que recebe os resumos de pedido.
          </p>

          <!-- WhatsApp do Dono -->
          <div class="field-group">
            <div class="field-label-row">
              <label for="ntfOwnerWhatsapp">WhatsApp do dono / loja (com DDI + DDD)</label>
              ${settings.whatsapp ? '<span class="pill-badge pill-active">Ativo na loja</span>' : '<span class="pill-badge pill-featured">Não configurado</span>'}
            </div>
            <div class="notif-channel-input-row">
              <input
                type="tel"
                id="ntfOwnerWhatsapp"
                inputmode="tel"
                class="field-input"
                placeholder="+55 (11) 98765-4321"
                value="${ui.esc(formatIntlWhatsApp(settings.whatsapp || ''))}"
              >
              <button type="button" class="btn-wa-admin" id="btnTestWhatsappChannel" title="Abre conversa manual no WhatsApp para testar o número">
                <i class="fa-brands fa-whatsapp"></i> Enviar teste
              </button>
            </div>
            <span class="admin-field-error" id="errOwnerWhatsapp"></span>
            <small class="field-helper-text">
              Enquanto estiver vazio, nenhum número fictício aparece na loja e o botão flutuante fica oculto. Preencha com o WhatsApp real para ativar.
            </small>
          </div>

          <!-- E-mail do Dono -->
          <div class="field-group">
            <label for="ntfOwnerEmail">E-mail do dono para avisos automáticos *</label>
            <div class="notif-channel-input-row">
              <input
                type="email"
                id="ntfOwnerEmail"
                inputmode="email"
                class="field-input"
                placeholder="contato@rwcdigital.com.br"
                value="${ui.esc(settings.ownerEmail || 'contato@rwcdigital.com.br')}"
                required
              >
              <button type="button" class="btn-outline-admin" id="btnTestEmailChannel">
                <i class="fa-solid fa-paper-plane"></i> Enviar teste
              </button>
            </div>
            <span class="admin-field-error" id="errOwnerEmail"></span>
            <small class="field-helper-text">
              Recebe resumo completo (nº do pedido, cliente, itens, total, pagamento e botão para abrir no painel).
            </small>
          </div>

          <!-- Push / PWA -->
          <div class="pay-subsection">
            <div class="pay-subsection-title">Push no celular / navegador &amp; App instalável (PWA)</div>
            <div class="notif-pwa-actions-grid">
              <button type="button" class="btn-outline-admin" id="btnTestPushChannel">
                <i class="fa-solid fa-bell"></i> Enviar teste Push
              </button>
              <button type="button" class="btn-outline-admin" id="btnInstallPwaAdmin">
                <i class="fa-solid fa-download"></i> ${canInstallPwa ? 'Instalar App DEX Admin' : 'Como instalar no celular'}
              </button>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
              <label class="toggle-pill-check">
                <input type="checkbox" id="ntfPushOn" ${notifCfg.ownerPushEnabled !== false ? 'checked' : ''}> Push ativo
              </label>
              <label class="toggle-pill-check">
                <input type="checkbox" id="ntfSoundOn" ${notifCfg.ownerSoundEnabled !== false ? 'checked' : ''}> Som ao chegar
              </label>
              <label class="toggle-pill-check">
                <input type="checkbox" id="ntfVibrateOn" ${notifCfg.ownerVibrationEnabled !== false ? 'checked' : ''}> Vibração no celular
              </label>
            </div>
          </div>

          <!-- Interruptores por evento -->
          <div class="pay-subsection">
            <div class="pay-subsection-title">Interruptores por Evento (avisos para o dono)</div>
            <div class="pay-methods-switches">
              ${renderEventSwitch('ntfEvNewOrder', 'fa-bag-shopping', 'pix', 'Novo pedido', 'Avisa na hora que o cliente finaliza um pedido na loja.', ev.newOrder !== false)}
              ${renderEventSwitch('ntfEvPaid', 'fa-circle-check', 'pix', 'Pagamento aprovado (Pix / Cartão)', 'Avisa assim que o webhook do Mercado Pago confirma o pagamento.', ev.paymentApproved !== false)}
              ${renderEventSwitch('ntfEvCancelled', 'fa-clock-rotate-left', 'boleto', 'Pix expirado / pedido cancelado', 'Avisa quando um Pix vence sem pagamento ou pedido é cancelado.', ev.pixExpiredOrCancelled !== false)}
              ${renderEventSwitch('ntfEvLowStock', 'fa-boxes-stacked', 'boleto', 'Estoque baixo / esgotado', 'Avisa quando algum tamanho atinge o limite mínimo configurado.', ev.lowStock !== false)}
              ${renderEventSwitch('ntfEvNewReview', 'fa-star', 'card', 'Nova avaliação de cliente', 'Avisa quando um cliente avalia um manto para você aprovar.', ev.newReview !== false)}
            </div>
          </div>

          <!-- E-mails automáticos -->
          <div class="pay-subsection">
            <div class="pay-subsection-title">E-mails Automáticos (Dono e Cliente)</div>
            <div class="pay-methods-switches">
              ${renderEventSwitch('ntfOwnerEmailOn', 'fa-envelope-open-text', 'card', 'E-mail automático para o dono', 'Envia resumo do pedido com link direto para o painel a cada evento ligado acima.', notifCfg.ownerEmailEnabled !== false)}
              ${renderEventSwitch('ntfCustomerEmailOn', 'fa-user-check', 'pix', 'E-mail automático para o cliente', 'Envia: Pedido recebido, Pagamento aprovado e Pedido enviado (com rastreio quando houver).', notifCfg.customerEmailEnabled !== false)}
            </div>
          </div>

          <button type="submit" class="btn-primary-admin">
            <i class="fa-solid fa-floppy-disk"></i> Salvar configurações de notificações
          </button>
        </form>
      </div>

      <!-- COLUNA 2: CAIXA DE SAÍDA DE E-MAILS + FASE 2 WHATSAPP BUSINESS OFICIAL -->
      <div class="payments-col">
        <!-- Histórico de E-mails Automáticos -->
        <div class="admin-card">
          <div class="row-card-head">
            <div>
              <h3><i class="fa-solid fa-inbox"></i> E-mails Automáticos Disparados (${outbox.length})</h3>
              <p class="card-desc" style="margin-bottom:0;">
                Prévia real dos e-mails gerados para o <strong>dono</strong> e para o <strong>cliente</strong>. Em produção, enviados via Resend / SMTP no servidor.
              </p>
            </div>
          </div>

          ${outbox.length
            ? `<div class="stack-list notif-outbox-list">
                ${outbox.slice(0, 8).map(eml => `
                  <div class="notif-email-row">
                    <div class="notif-email-main">
                      <div class="notif-email-badges">
                        <span class="pill-badge ${eml.recipientType === 'owner' ? 'pill-cat' : 'pill-info'}">
                          ${eml.recipientType === 'owner' ? 'Para o Dono' : 'Para o Cliente'}
                        </span>
                        <span class="pill-badge ${eml.status === 'enviado_servidor' ? 'pill-active' : 'pill-featured'}">
                          ${eml.status === 'enviado_servidor' ? 'Enviado' : 'Simulado — prévia'}
                        </span>
                        <span class="notif-email-time">${formatRelativeTime(eml.createdAt)}</span>
                      </div>
                      <strong class="notif-email-subject">${ui.esc(eml.subject)}</strong>
                      <div class="notif-email-to">Para: ${ui.esc(eml.to)}</div>
                    </div>
                    <button type="button" class="btn-outline-admin" data-preview-email="${ui.esc(eml.id)}">
                      <i class="fa-regular fa-eye"></i> Ver e-mail
                    </button>
                  </div>
                `).join('')}
              </div>`
            : '<p style="font-size:13px; color:var(--muted);">Nenhum e-mail registrado ainda. Clique em "Enviar teste" ou "Simular pedido de teste".</p>'}
        </div>

        <!-- FASE 2: API OFICIAL WHATSAPP BUSINESS (META) — PREPARADA, NÃO ATIVADA -->
        <form id="waPhase2Form" class="admin-card wa-phase2-card" autocomplete="off">
          <div class="row-card-head">
            <div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
                <h3 style="margin-bottom:0;"><i class="fa-brands fa-whatsapp" style="color:#059669;"></i> WhatsApp Business Oficial (Meta)</h3>
                <span class="pill-badge pill-hidden">FASE 2 — PREPARADA</span>
              </div>
              <p class="card-desc" style="margin-bottom:0;">
                Estrutura pronta para envio automático oficial via <strong>WhatsApp Cloud API (Meta)</strong>.
              </p>
            </div>
            ${wa2.hasAccessToken ? `<button type="button" class="btn-danger-admin" id="btnDisconnectWa2"><i class="fa-solid fa-link-slash"></i> Limpar</button>` : ''}
          </div>

          <div class="wa-phase2-warning">
            <i class="fa-solid fa-shield-halved"></i>
            <div>
              <strong>Status atual: INATIVO (nenhum WhatsApp automático é enviado).</strong><br>
              Por segurança do seu número, <strong>não usamos automação não-oficial de WhatsApp Web</strong> (que gera banimento).
              Enquanto não houver credenciais oficiais verificadas da Meta no servidor, o contato pelo WhatsApp acontece pelo botão manual seguro em cada pedido.
            </div>
          </div>

          <div class="form-grid-2">
            <div class="field-group">
              <label for="wa2PhoneId">ID do número comercial (Phone Number ID)</label>
              <input
                type="text"
                id="wa2PhoneId"
                inputmode="numeric"
                class="field-input mp-mono-input"
                placeholder="Ex: 109283746512345"
                value="${ui.esc(wa2.phoneNumberId || '')}"
              >
            </div>
            <div class="field-group">
              <label for="wa2WabaId">WABA ID (opcional)</label>
              <input
                type="text"
                id="wa2WabaId"
                inputmode="numeric"
                class="field-input mp-mono-input"
                placeholder="ID da conta comercial Meta"
                value="${ui.esc(wa2.wabaId || '')}"
              >
            </div>
          </div>

          <div class="field-group">
            <label for="wa2Token">Token Permanente da API Oficial Meta (secreto — servidor)</label>
            ${wa2.hasAccessToken ? `
              <div class="mp-saved-token-bar">
                <i class="fa-solid fa-lock"></i>
                <span>Rascunho mascarado: <code>${ui.esc(wa2.accessTokenMasked)}</code> (envio automático inativo na prévia)</span>
              </div>
            ` : ''}
            <div class="password-wrap">
              <input
                type="password"
                id="wa2Token"
                class="field-input mp-mono-input"
                placeholder="${wa2.hasAccessToken ? 'Deixe em branco para manter ou cole um novo token' : 'EAAG... (sempre mascarado, armazenado só no servidor)'}"
                value=""
                autocomplete="new-password"
              >
              <button type="button" class="btn-toggle-pass" id="btnToggleWa2Token" aria-label="Mostrar ou ocultar token Meta">
                <i class="fa-regular fa-eye"></i>
              </button>
            </div>
          </div>

          <button type="submit" class="btn-outline-admin" style="width:100%; padding:11px; margin-bottom:16px;">
            <i class="fa-solid fa-floppy-disk"></i> Salvar preparação Fase 2 (permanece inativo sem servidor)
          </button>

          <!-- Modelos de mensagem sugeridos -->
          <div class="pay-subsection" style="padding-bottom:6px;">
            <div class="pay-subsection-title">Modelos de Mensagem Sugeridos (Templates Meta)</div>
            <div class="stack-list" style="gap:8px;">
              ${META_SUGGESTED_TEMPLATES.map((tpl, idx) => `
                <div class="wa-template-card">
                  <div class="wa-template-head">
                    <div>
                      <code>${ui.esc(tpl.name)}</code>
                      <span class="pill-badge pill-info" style="margin-left:6px;">${tpl.category}</span>
                    </div>
                    <button type="button" class="btn-outline-admin" style="padding:5px 9px; font-size:11px;" data-copy-wa-tpl="${idx}">
                      <i class="fa-solid fa-copy"></i> Copiar
                    </button>
                  </div>
                  <div class="wa-template-title">${ui.esc(tpl.title)}</div>
                  <p class="wa-template-body">${ui.esc(tpl.body)}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Accordion passo a passo Meta -->
          <details class="mp-accordion" style="border:1px solid var(--border); border-radius:10px; margin-top:12px;">
            <summary class="mp-accordion-summary" style="padding:12px 14px;">
              <div class="mp-accordion-title">
                <i class="fa-solid fa-circle-info"></i>
                <span>O que fazer na Meta para ativar a Fase 2</span>
              </div>
              <i class="fa-solid fa-chevron-down mp-accordion-chevron"></i>
            </summary>
            <div class="mp-accordion-body" style="padding:0 14px 14px;">
              <ol class="mp-steps-list">
                <li><strong>Verifique o Gerenciador de Negócios da Meta</strong><p>Cadastre o CNPJ/empresa no Meta Business Suite e reserve um número exclusivo para a API comercial.</p></li>
                <li><strong>Crie o aplicativo WhatsApp Cloud API</strong><p>Acesse <a href="https://developers.facebook.com/apps/" target="_blank" rel="noopener noreferrer" style="color:var(--info); text-decoration:underline;">developers.facebook.com</a>, adicione o produto WhatsApp e copie o <strong>Phone Number ID</strong> e o <strong>Token Permanente</strong>.</p></li>
                <li><strong>Aprove os modelos de mensagem acima</strong><p>Envie os templates (<code>dex_novo_pedido</code>, <code>dex_pagamento_aprovado</code>) na categoria <em>Utilidade</em>. Após aprovados pela Meta e configurados no servidor, a Fase 2 pode ser ativada com segurança.</p></li>
              </ol>
            </div>
          </details>
        </form>
      </div>
    </div>
  `;

  // --- Máscara de WhatsApp (DDI + DDD) em tempo real ---
  const waInput = container.querySelector('#ntfOwnerWhatsapp');
  waInput?.addEventListener('input', () => {
    waInput.value = formatIntlWhatsApp(waInput.value);
    const err = container.querySelector('#errOwnerWhatsapp');
    if (err) { err.textContent = ''; err.classList.remove('visible'); }
    waInput.classList.remove('is-invalid');
  });

  const emailInput = container.querySelector('#ntfOwnerEmail');
  emailInput?.addEventListener('input', () => {
    const err = container.querySelector('#errOwnerEmail');
    if (err) { err.textContent = ''; err.classList.remove('visible'); }
    emailInput.classList.remove('is-invalid');
  });

  // --- Ativar Push inline ---
  container.querySelector('#btnRequestPushInline')?.addEventListener('click', async () => {
    await ui.requestPushPermission();
    renderNotificationsSection(container, ui);
  });

  // --- Instalar PWA ---
  container.querySelector('#btnInstallPwaAdmin')?.addEventListener('click', async () => {
    const deferred = window.__dexDeferredInstallPrompt;
    if (deferred) {
      deferred.prompt();
      await deferred.userChoice;
      window.__dexDeferredInstallPrompt = null;
      renderNotificationsSection(container, ui);
      return;
    }
    ui.openModal('Instalar Painel DEX Admin no Celular (App / Tela Cheia)', `
      <div class="stack-list" style="font-size:13.5px;">
        <div style="background:#f8fafc; border:1px solid var(--border); border-radius:10px; padding:14px;">
          <strong style="display:block; margin-bottom:6px;"><i class="fa-brands fa-android" style="color:#059669;"></i> Android (Chrome / Edge)</strong>
          <p style="color:var(--muted);">1. Abra o painel no Chrome.<br>2. Toque no menu <strong>⋮</strong> (canto superior direito).<br>3. Toque em <strong>"Instalar aplicativo"</strong> ou <strong>"Adicionar à tela inicial"</strong>.<br>4. Abra pelo ícone <strong>DEX Admin</strong> e autorize as notificações.</p>
        </div>
        <div style="background:#f8fafc; border:1px solid var(--border); border-radius:10px; padding:14px;">
          <strong style="display:block; margin-bottom:6px;"><i class="fa-brands fa-apple"></i> iPhone (Safari — iOS 16.4+)</strong>
          <p style="color:var(--muted);">1. Abra o painel no Safari.<br>2. Toque no botão <strong>Compartilhar</strong> (quadrado com seta para cima).<br>3. Role e toque em <strong>"Adicionar à Tela de Início"</strong>.<br>4. Abra o app pela tela inicial e toque em <strong>"Ativar Push agora"</strong>.</p>
        </div>
      </div>
    `);
  });

  // --- Salvar Canais & Interruptores ---
  container.querySelector('#notifChannelsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const rawWa = waInput.value.trim();
    const waCheck = rawWa ? validateIntlWhatsApp(rawWa) : { valid: true, digits: '', error: '' };
    const emailVal = emailInput.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

    let hasErr = false;
    if (!waCheck.valid) {
      waInput.classList.add('is-invalid');
      const err = container.querySelector('#errOwnerWhatsapp');
      err.textContent = waCheck.error;
      err.classList.add('visible');
      hasErr = true;
    }
    if (!emailOk) {
      emailInput.classList.add('is-invalid');
      const err = container.querySelector('#errOwnerEmail');
      err.textContent = 'Informe um e-mail válido para receber os avisos.';
      err.classList.add('visible');
      hasErr = true;
    }
    if (hasErr) return ui.toast('Confira os campos destacados em vermelho.');

    await API.adminSaveSettings({
      whatsapp: waCheck.digits,
      ownerEmail: emailVal,
      notifications: {
        ownerPushEnabled: container.querySelector('#ntfPushOn').checked,
        ownerSoundEnabled: container.querySelector('#ntfSoundOn').checked,
        ownerVibrationEnabled: container.querySelector('#ntfVibrateOn').checked,
        ownerEmailEnabled: container.querySelector('#ntfOwnerEmailOn').checked,
        customerEmailEnabled: container.querySelector('#ntfCustomerEmailOn').checked,
        events: {
          newOrder: container.querySelector('#ntfEvNewOrder').checked,
          paymentApproved: container.querySelector('#ntfEvPaid').checked,
          pixExpiredOrCancelled: container.querySelector('#ntfEvCancelled').checked,
          lowStock: container.querySelector('#ntfEvLowStock').checked,
          newReview: container.querySelector('#ntfEvNewReview').checked
        }
      }
    });

    ui.toast('✓ Configurações de notificações salvas!');
  });

  // --- Botões "Enviar teste" por canal ---
  container.querySelector('#btnTestWhatsappChannel')?.addEventListener('click', async () => {
    const waCheck = validateIntlWhatsApp(waInput.value);
    if (!waCheck.valid) {
      waInput.classList.add('is-invalid');
      const err = container.querySelector('#errOwnerWhatsapp');
      err.textContent = waCheck.error;
      err.classList.add('visible');
      return ui.toast(waCheck.error);
    }
    await API.adminSaveSettings({ whatsapp: waCheck.digits });
    const res = await API.sendTestNotificationChannel('whatsapp_manual');
    if (res.ok && res.url) {
      window.open(res.url, '_blank', 'noopener,noreferrer');
      ui.toast('WhatsApp aberto com mensagem de teste manual (sem automação).');
    }
  });

  container.querySelector('#btnTestEmailChannel')?.addEventListener('click', async () => {
    const emailVal = emailInput.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      emailInput.classList.add('is-invalid');
      const err = container.querySelector('#errOwnerEmail');
      err.textContent = 'Informe um e-mail válido antes de enviar o teste.';
      err.classList.add('visible');
      return ui.toast('Informe um e-mail válido.');
    }
    await API.adminSaveSettings({ ownerEmail: emailVal });
    const res = await API.sendTestNotificationChannel('email');
    if (res.ok && res.email) {
      ui.toast(`✓ E-mail de teste gerado para ${res.email.to}!`);
      openEmailPreviewModal(res.email, ui);
      renderNotificationsSection(container, ui);
    }
  });

  container.querySelector('#btnTestPushChannel')?.addEventListener('click', async () => {
    const res = await API.sendTestNotificationChannel('push');
    ui.refreshNotificationBell();
    if (res.pushRes?.delivered) {
      ui.toast('✓ Push enviado com som e vibração + registrado na Central!');
    } else if (res.pushRes?.reason === 'default') {
      ui.toast('Aviso adicionado na Central! Clique em "Ativar Push agora" para liberar no sistema.');
    } else {
      ui.toast('✓ Alerta registrado na Central com som/vibração (Push bloqueado no navegador).');
    }
  });

  // --- Simular pedido de teste (mostra Push + Central + E-mail chegando juntos!) ---
  container.querySelector('#btnSimulateOrderNotif')?.addEventListener('click', async () => {
    const orderRes = await API.simulateTestOrderForNotifications();
    await ui.refreshBadges();
    ui.refreshNotificationBell();
    ui.toast(`🔔 Pedido teste ${orderRes.orderId} criado! Push, sino e e-mails disparados.`);
    renderNotificationsSection(container, ui);
  });

  // --- Pré-visualizar e-mail HTML na caixa de saída ---
  container.querySelectorAll('[data-preview-email]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-preview-email');
      const eml = outbox.find(e => e.id === id);
      if (eml) openEmailPreviewModal(eml, ui);
    });
  });

  // --- Fase 2 WhatsApp Business Oficial (Meta) ---
  const wa2TokInput = container.querySelector('#wa2Token');
  const wa2Toggle = container.querySelector('#btnToggleWa2Token');
  wa2Toggle?.addEventListener('click', () => {
    const isPass = wa2TokInput.type === 'password';
    wa2TokInput.type = isPass ? 'text' : 'password';
    wa2Toggle.innerHTML = `<i class="fa-regular ${isPass ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
  });

  container.querySelector('#waPhase2Form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    try {
      API.saveWhatsAppBusinessConfig({
        phoneNumberId: container.querySelector('#wa2PhoneId').value.trim(),
        wabaId: container.querySelector('#wa2WabaId').value.trim(),
        accessToken: wa2TokInput.value.trim()
      });
      wa2TokInput.value = '';
      wa2TokInput.type = 'password';
      ui.toast('✓ Preparação Fase 2 salva (mascarada). Envio automático permanece inativo na prévia.');
      renderNotificationsSection(container, ui);
    } catch (err) {
      ui.toast(err.message);
    }
  });

  container.querySelector('#btnDisconnectWa2')?.addEventListener('click', () => {
    if (!confirm('Limpar os campos preparados da Fase 2 (WhatsApp Business)?')) return;
    API.disconnectWhatsAppBusiness();
    ui.toast('Campos da Fase 2 limpos.');
    renderNotificationsSection(container, ui);
  });

  container.querySelectorAll('[data-copy-wa-tpl]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const tpl = META_SUGGESTED_TEMPLATES[Number(btn.getAttribute('data-copy-wa-tpl'))];
      if (!tpl) return;
      try { await navigator.clipboard.writeText(tpl.body); } catch { /* ignore */ }
      ui.toast(`Modelo "${tpl.name}" copiado!`);
    });
  });
}

function renderEventSwitch(id, icon, iconCls, title, desc, checked) {
  return `
    <label class="pay-switch-card">
      <div class="pay-switch-info">
        <span class="pay-switch-icon ${iconCls}"><i class="fa-solid ${icon}"></i></span>
        <div>
          <strong>${title}</strong>
          <small>${desc}</small>
        </div>
      </div>
      <span class="admin-switch">
        <input type="checkbox" id="${id}" ${checked ? 'checked' : ''}>
        <span class="admin-switch-slider"></span>
      </span>
    </label>
  `;
}

function openEmailPreviewModal(eml, ui) {
  const html = `
    <div class="stack-list">
      <div style="background:#f8fafc; border:1px solid var(--border); border-radius:8px; padding:12px; font-size:12.5px;">
        <div><strong>Destinatário:</strong> ${ui.esc(eml.to)} (${eml.recipientType === 'owner' ? 'Dono da loja' : 'Cliente'})</div>
        <div><strong>Assunto:</strong> ${ui.esc(eml.subject)}</div>
        <div><strong>Status:</strong> ${eml.status === 'enviado_servidor' ? 'Enviado pelo servidor' : 'Simulado na prévia (em produção enviado via Resend / SMTP)'}</div>
      </div>
      <div class="email-html-preview-frame">${eml.html}</div>
      ${eml.orderId ? `
        <div style="display:flex; justify-content:flex-end; gap:8px;">
          <button type="button" class="btn-outline-admin" data-close-modal>Fechar</button>
          <button type="button" class="btn-neon-admin" id="btnOpenOrderFromEmail">
            <i class="fa-solid fa-receipt"></i> Abrir pedido ${ui.esc(eml.orderId)} no painel
          </button>
        </div>
      ` : ''}
    </div>
  `;
  ui.openModal('Prévia do E-mail Automático', html, (body) => {
    body.querySelector('#btnOpenOrderFromEmail')?.addEventListener('click', () => {
      ui.closeModal();
      ui.openOrderById(eml.orderId);
    });
    body.querySelectorAll('[data-open-order-link]').forEach(a => {
      a.addEventListener('click', (ev) => {
        ev.preventDefault();
        const oid = a.getAttribute('data-open-order-link');
        ui.closeModal();
        if (oid) ui.openOrderById(oid);
      });
    });
  });
}

export function formatRelativeTime(iso) {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return 'agora';
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `há ${min} min`;
  const hrs = Math.floor(min / 60);
  if (hrs < 24) return `há ${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `há ${days}d`;
}
