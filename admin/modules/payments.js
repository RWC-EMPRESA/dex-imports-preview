import {
  API,
  formatBRL,
  detectMercadoPagoEnv,
  calculateInstallmentOptions,
  getWebhookEndpointUrl
} from '../../js/api.js';

// ========================================================
// MÓDULO PAGAMENTOS — MERCADO PAGO (CONTA DO LOJISTA) & REGRAS DE VENDA
// ========================================================
export async function renderPaymentsSection(container, ui, gwOverride = null) {
  const [settings, gw] = await Promise.all([
    API.getSettings(),
    gwOverride ? Promise.resolve(gwOverride) : API.getPaymentGatewayConfig()
  ]);

  const webhookUrl = getWebhookEndpointUrl();
  const statusMeta = getConnectionStatusMeta(gw);
  const interestMode = settings.installmentInterestMode || 'merchant_until_x';

  container.innerHTML = `
    <!-- Faixa de Status da Conexão Mercado Pago -->
    <div class="mp-status-hero mp-status-${statusMeta.variant}">
      <div class="mp-status-hero-left">
        <div class="mp-brand-mark">
          <i class="fa-solid fa-handshake-simple"></i>
        </div>
        <div>
          <div class="mp-status-top-row">
            <span class="mp-gateway-label">Gateway: Mercado Pago</span>
            <span class="mp-status-pill mp-pill-${statusMeta.variant}" id="mpStatusPill">
              <span class="mp-status-dot"></span>
              ${ui.esc(statusMeta.label)}
            </span>
          </div>
          <h2 class="mp-hero-title">Receba direto na sua conta Mercado Pago</h2>
          <p class="mp-hero-sub">
            O dinheiro das vendas (Pix, cartão e boleto) cai direto na conta do dono da loja — sem intermediação.
            O QR Code Pix e o parcelamento nascem automaticamente pela API do Mercado Pago.
          </p>
        </div>
      </div>
      <div class="mp-status-hero-right">
        <div class="mp-checkout-mode-tag ${gw.backendSynced && gw.status === 'connected_production' ? 'is-live' : 'is-preview'}">
          <i class="fa-solid ${gw.backendSynced && gw.status === 'connected_production' ? 'fa-shield-check' : 'fa-flask'}"></i>
          <span>${gw.backendSynced && gw.status === 'connected_production' ? 'Checkout em Produção' : 'Checkout: Pagamento simulado — prévia'}</span>
        </div>
        ${gw.lastTestedAt ? `<div class="mp-last-tested">Último teste: ${new Date(gw.lastTestedAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</div>` : ''}
      </div>
    </div>

    <div class="payments-layout-grid">
      <!-- COLUNA 1: CONEXÃO MERCADO PAGO -->
      <div class="payments-col">
        <form id="mpCredentialsForm" class="admin-card" autocomplete="off">
          <div class="row-card-head">
            <div>
              <h3><i class="fa-solid fa-plug-circle-bolt"></i> Conexão Mercado Pago</h3>
              <p class="card-desc" style="margin-bottom:0;">
                Cole as credenciais da aplicação criada em <strong>Suas integrações</strong> na sua conta Mercado Pago.
              </p>
            </div>
            ${gw.hasAccessToken ? `<button type="button" class="btn-danger-admin" id="btnMpDisconnect"><i class="fa-solid fa-link-slash"></i> Desconectar</button>` : ''}
          </div>

          <div class="mp-security-notice">
            <i class="fa-solid fa-lock"></i>
            <div>
              <strong>Segurança das credenciais:</strong> o <strong>Access Token</strong> nunca vai para o frontend da loja,
              nunca aparece em APIs públicas e, depois de salvo, nunca é exibido por inteiro novamente.
              ${!gw.backendSynced ? '<br><span style="opacity:.9;">Na prévia atual (dados locais), o salvamento é mascarado no navegador e o token real não é armazenado.</span>' : ''}
            </div>
          </div>

          <div class="field-group">
            <div class="field-label-row">
              <label for="mpPublicKey">Public Key (chave pública — vai no frontend)</label>
              <span class="mp-env-detect" id="mpPkEnvBadge">${renderEnvMiniTag(gw.publicKey)}</span>
            </div>
            <input
              type="text"
              id="mpPublicKey"
              class="field-input mp-mono-input"
              placeholder="TEST-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx ou APP_USR-..."
              value="${ui.esc(gw.publicKey || '')}"
              spellcheck="false"
              autocomplete="off"
            >
          </div>

          <div class="field-group">
            <div class="field-label-row">
              <label for="mpAccessToken">Access Token (secreto — somente servidor)</label>
              <span class="mp-env-detect" id="mpAtEnvBadge">${gw.hasAccessToken ? `<span class="pill-badge ${gw.environment === 'production' ? 'pill-active' : 'pill-info'}">Salvo (${gw.environment === 'production' ? 'Produção' : 'Teste'})</span>` : ''}</span>
            </div>

            ${gw.hasAccessToken ? `
              <div class="mp-saved-token-bar">
                <i class="fa-solid fa-shield-halved"></i>
                <span>Token salvo (mascarado): <code id="mpMaskedTokenCode">${ui.esc(gw.accessTokenMasked || '••••••••••••')}</code></span>
              </div>
            ` : ''}

            <div class="password-wrap">
              <input
                type="password"
                id="mpAccessToken"
                class="field-input mp-mono-input"
                placeholder="${gw.hasAccessToken ? 'Deixe em branco para manter o token salvo ou cole um novo' : 'TEST-... ou APP_USR-... (sempre mascarado)'}"
                value=""
                spellcheck="false"
                autocomplete="new-password"
              >
              <button type="button" class="btn-toggle-pass" id="btnToggleMpToken" aria-label="Mostrar ou ocultar Access Token" title="Mostrar/ocultar enquanto digita">
                <i class="fa-regular fa-eye"></i>
              </button>
            </div>
            <small class="field-helper-text">
              Dica: credenciais iniciadas com <code>TEST-</code> ativam modo <strong>Teste</strong>; iniciadas com <code>APP_USR-</code> ativam <strong>Produção</strong>.
            </small>
          </div>

          <div id="mpTestResultBox" class="mp-test-result" style="display:none;" role="status" aria-live="polite"></div>

          <div class="mp-actions-row">
            <button type="button" class="btn-outline-admin" id="btnMpTestConnection">
              <i class="fa-solid fa-vial-circle-check"></i> Testar conexão
            </button>
            <button type="submit" class="btn-primary-admin" id="btnMpSaveCredentials">
              <i class="fa-solid fa-floppy-disk"></i> Salvar credenciais
            </button>
          </div>
        </form>

        <!-- URL do Webhook -->
        <div class="admin-card">
          <h3><i class="fa-solid fa-satellite-dish"></i> URL do Webhook (Notificações de Pagamento)</h3>
          <p class="card-desc">
            Cole esta URL na configuração da sua aplicação no Mercado Pago para atualizar pedidos de
            <strong>Aguardando pagamento</strong> para <strong>Pago</strong> automaticamente.
          </p>

          <div class="webhook-copy-row">
            <input type="text" id="mpWebhookUrlInput" class="field-input mp-mono-input" readonly value="${ui.esc(webhookUrl)}" aria-label="URL do Webhook Mercado Pago">
            <button type="button" class="btn-neon-admin" id="btnCopyWebhookUrl">
              <i class="fa-solid fa-copy"></i> Copiar URL
            </button>
          </div>

          <div class="webhook-meta-notes">
            <span><i class="fa-solid fa-check-circle"></i> Evento obrigatório no Mercado Pago: <strong>Pagamentos (payment)</strong></span>
            <span><i class="fa-solid fa-shield-halved"></i> Em produção, o servidor valida a assinatura HMAC (<code>x-signature</code>) antes de aprovar qualquer pedido.</span>
          </div>
        </div>

        <!-- Accordion: Passo a passo curto -->
        <details class="admin-card mp-accordion">
          <summary class="mp-accordion-summary">
            <div class="mp-accordion-title">
              <i class="fa-solid fa-circle-question"></i>
              <span>Passo a passo: como criar sua conta e pegar as credenciais no Mercado Pago</span>
            </div>
            <i class="fa-solid fa-chevron-down mp-accordion-chevron"></i>
          </summary>

          <div class="mp-accordion-body">
            <ol class="mp-steps-list">
              <li>
                <strong>Crie ou acesse sua conta no Mercado Pago</strong>
                <p>Use a conta PF ou PJ do dono da loja. Todo o valor das vendas cairá direto nela, conforme o prazo e taxas escolhidos no Mercado Pago.</p>
              </li>
              <li>
                <strong>Acesse o painel de desenvolvedor ("Suas integrações")</strong>
                <p>Clique no botão abaixo para abrir o painel oficial do Mercado Pago:</p>
                <a href="https://www.mercadopago.com.br/developers/panel/app" target="_blank" rel="noopener noreferrer" class="btn-outline-admin mp-dev-link">
                  <i class="fa-solid fa-arrow-up-right-from-square"></i> Abrir Painel de Desenvolvedor do Mercado Pago
                </a>
              </li>
              <li>
                <strong>Crie uma aplicação</strong>
                <p>Clique em <em>"Criar aplicação"</em>, informe o nome (ex.: <strong>DEX IMPORTS</strong>) e selecione <strong>Pagamentos online → Checkout Transparente / API</strong>.</p>
              </li>
              <li>
                <strong>Copie Public Key e Access Token</strong>
                <p>Comece pelas <strong>Credenciais de teste</strong> (<code>TEST-...</code>) para validar o fluxo. Quando estiver pronto para vender, copie as <strong>Credenciais de produção</strong> (<code>APP_USR-...</code>) e cole nos campos acima.</p>
              </li>
              <li>
                <strong>Configure o Webhook</strong>
                <p>No menu lateral da aplicação, abra <strong>Webhooks → Configurar notificações</strong>, cole a <strong>URL do Webhook</strong> acima e marque o evento <strong>Pagamentos</strong>.</p>
              </li>
            </ol>

            <div class="mp-pix-note-box">
              <i class="fa-brands fa-pix"></i>
              <span><strong>Sobre o Pix:</strong> não é necessário cadastrar chave Pix manual aqui. A cada compra, a API do Mercado Pago gera automaticamente o QR Code e o código copia-e-cola vinculados à sua conta.</span>
            </div>
          </div>
        </details>
      </div>

      <!-- COLUNA 2: CONFIGURAÇÕES DE VENDA -->
      <div class="payments-col">
        <form id="paymentSalesRulesForm" class="admin-card">
          <h3><i class="fa-solid fa-sliders"></i> Configurações de Venda</h3>
          <p class="card-desc">
            Defina meios aceitos, desconto à vista no Pix, parcelamento no cartão e regras de expiração. Tudo reflete automaticamente na vitrine e no checkout.
          </p>

          <!-- Formas aceitas -->
          <div class="pay-subsection">
            <div class="pay-subsection-title">Formas de pagamento aceitas</div>
            <div class="pay-methods-switches">
              <label class="pay-switch-card">
                <div class="pay-switch-info">
                  <span class="pay-switch-icon pix"><i class="fa-brands fa-pix"></i></span>
                  <div>
                    <strong>Pix</strong>
                    <small>QR Code e copia-e-cola via API Mercado Pago</small>
                  </div>
                </div>
                <span class="admin-switch">
                  <input type="checkbox" id="payPixEnabled" ${settings.pixEnabled !== false ? 'checked' : ''}>
                  <span class="admin-switch-slider"></span>
                </span>
              </label>

              <label class="pay-switch-card">
                <div class="pay-switch-info">
                  <span class="pay-switch-icon card"><i class="fa-solid fa-credit-card"></i></span>
                  <div>
                    <strong>Cartão de crédito</strong>
                    <small>Parcelamento configurado abaixo</small>
                  </div>
                </div>
                <span class="admin-switch">
                  <input type="checkbox" id="payCardEnabled" ${settings.cardEnabled !== false ? 'checked' : ''}>
                  <span class="admin-switch-slider"></span>
                </span>
              </label>

              <label class="pay-switch-card">
                <div class="pay-switch-info">
                  <span class="pay-switch-icon boleto"><i class="fa-solid fa-barcode"></i></span>
                  <div>
                    <strong>Boleto bancário</strong>
                    <small>Compensação em até 1 a 3 dias úteis</small>
                  </div>
                </div>
                <span class="admin-switch">
                  <input type="checkbox" id="payBoletoEnabled" ${settings.boletoEnabled === true ? 'checked' : ''}>
                  <span class="admin-switch-slider"></span>
                </span>
              </label>
            </div>
          </div>

          <!-- Desconto no Pix -->
          <div class="pay-subsection">
            <div class="pay-subsection-title">Desconto à vista no Pix</div>
            <div class="form-grid-2">
              <div class="field-group" style="margin-bottom:0;">
                <label for="payPixDiscount">Desconto no Pix (%)</label>
                <input type="number" id="payPixDiscount" class="field-input" min="0" max="50" step="0.5" value="${settings.pixDiscountPercent ?? 5}">
                <small class="field-helper-text">Aplicado no checkout e exibido nos cards e modal de produto. Use 0 para desativar.</small>
              </div>
              <div class="field-group" style="margin-bottom:0;">
                <label for="payPixExpiration">Expiração do Pix (minutos)</label>
                <input type="number" id="payPixExpiration" class="field-input" min="5" max="1440" step="1" value="${settings.pixExpirationMinutes ?? 30}">
                <small class="field-helper-text">Contador regressivo exibido ao cliente no modal Pix (ex.: 30 min).</small>
              </div>
            </div>

            <label class="pay-inline-check-box" style="margin-top:12px;">
              <input type="checkbox" id="payPixAutoCancel" ${settings.pixAutoCancelRestock !== false ? 'checked' : ''}>
              <div>
                <strong>Cancelar pedido não pago após expirar e devolver estoque automaticamente</strong>
                <small>Quando o prazo do Pix vence sem confirmação do webhook, o pedido muda para <em>Cancelado</em> e as peças voltam ao estoque.</small>
              </div>
            </label>
          </div>

          <!-- Parcelamento no cartão -->
          <div class="pay-subsection">
            <div class="pay-subsection-title">Parcelamento no Cartão de Crédito</div>
            <div class="form-grid-2">
              <div class="field-group">
                <label for="payMaxInstallments">Máximo de parcelas (1 a 12)</label>
                <select id="payMaxInstallments" class="field-input">
                  ${Array.from({ length: 12 }, (_, i) => i + 1)
                    .map(n => `<option value="${n}" ${Number(settings.maxInstallments ?? 12) === n ? 'selected' : ''}>Até ${n}x</option>`)
                    .join('')}
                </select>
              </div>
              <div class="field-group">
                <label for="payMinInstallment">Parcela mínima (R$)</label>
                <input type="number" id="payMinInstallment" class="field-input" min="0" max="1000" step="1" value="${settings.minInstallmentValue ?? 30}">
                <small class="field-helper-text">Ex.: R$ 30 impede parcelar em valores menores.</small>
              </div>
            </div>

            <div class="field-group">
              <label for="payInterestMode">Quem arca com os juros do parcelamento</label>
              <select id="payInterestMode" class="field-input">
                <option value="merchant_until_x" ${interestMode === 'merchant_until_x' ? 'selected' : ''}>
                  Sem juros para o cliente (lojista assume) até X parcelas, depois com juros do cliente
                </option>
                <option value="merchant_all" ${interestMode === 'merchant_all' ? 'selected' : ''}>
                  Todas as parcelas sem juros para o cliente (lojista assume até o máximo)
                </option>
                <option value="customer_all" ${interestMode === 'customer_all' ? 'selected' : ''}>
                  Cliente paga juros a partir da 2ª parcela (1x sem juros)
                </option>
              </select>
            </div>

            <div class="form-grid-2" id="payInterestDetailRow">
              <div class="field-group" id="payFreeUntilWrap">
                <label for="payInterestFreeUntil">Sem juros até (parcelas)</label>
                <select id="payInterestFreeUntil" class="field-input">
                  ${Array.from({ length: 12 }, (_, i) => i + 1)
                    .map(n => `<option value="${n}" ${Number(settings.interestFreeInstallments ?? 6) === n ? 'selected' : ''}>Até ${n}x sem juros</option>`)
                    .join('')}
                </select>
              </div>
              <div class="field-group" id="payInterestRateWrap">
                <label for="payInterestRate">Taxa estimada com juros (% a.m.)</label>
                <input type="number" id="payInterestRate" class="field-input" min="0" max="15" step="0.01" value="${settings.installmentMonthlyInterestRate ?? 2.99}">
                <small class="field-helper-text">Prévia da parcela; em produção vale a taxa da conta Mercado Pago.</small>
              </div>
            </div>

            <!-- Pré-visualização ao vivo -->
            <div class="pay-live-preview" id="payRulesLivePreview"></div>
          </div>

          <button type="submit" class="btn-primary-admin">
            <i class="fa-solid fa-check"></i> Salvar configurações de venda
          </button>
        </form>
      </div>
    </div>
  `;

  // --- Eventos: Mostrar/ocultar Access Token ---
  const tokenInput = container.querySelector('#mpAccessToken');
  const toggleBtn = container.querySelector('#btnToggleMpToken');
  toggleBtn?.addEventListener('click', () => {
    const isPass = tokenInput.type === 'password';
    tokenInput.type = isPass ? 'text' : 'password';
    toggleBtn.innerHTML = `<i class="fa-regular ${isPass ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
  });

  // --- Detecção em tempo real de ambiente ao digitar Public Key / Access Token ---
  const pkInput = container.querySelector('#mpPublicKey');
  const pkBadge = container.querySelector('#mpPkEnvBadge');
  const atBadge = container.querySelector('#mpAtEnvBadge');

  pkInput?.addEventListener('input', () => {
    if (pkBadge) pkBadge.innerHTML = renderEnvMiniTag(pkInput.value);
  });
  tokenInput?.addEventListener('input', () => {
    if (atBadge) {
      atBadge.innerHTML = tokenInput.value.trim()
        ? renderEnvMiniTag(tokenInput.value)
        : (gw.hasAccessToken ? `<span class="pill-badge ${gw.environment === 'production' ? 'pill-active' : 'pill-info'}">Salvo (${gw.environment === 'production' ? 'Produção' : 'Teste'})</span>` : '');
    }
  });

  // --- Botão Testar Conexão ---
  const testBox = container.querySelector('#mpTestResultBox');
  const btnTest = container.querySelector('#btnMpTestConnection');
  btnTest?.addEventListener('click', async () => {
    const origHtml = btnTest.innerHTML;
    btnTest.disabled = true;
    btnTest.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Testando...`;
    try {
      const res = await API.testMercadoPagoConnection({
        publicKey: pkInput.value.trim(),
        accessToken: tokenInput.value.trim()
      });
      testBox.style.display = 'flex';
      testBox.className = `mp-test-result ${res.ok ? 'is-ok' : 'is-err'}`;
      testBox.innerHTML = `
        <i class="fa-solid ${res.ok ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i>
        <div>
          <strong>${res.ok ? (res.environment === 'production' ? 'Conexão validada (Produção)' : 'Conexão validada (Teste)') : 'Falha na validação'}</strong>
          <p>${ui.esc(res.message)}</p>
        </div>
      `;
    } catch (err) {
      testBox.style.display = 'flex';
      testBox.className = 'mp-test-result is-err';
      testBox.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><div><strong>Erro ao testar</strong><p>${ui.esc(err.message)}</p></div>`;
    } finally {
      btnTest.disabled = false;
      btnTest.innerHTML = origHtml;
    }
  });

  // --- Salvar Credenciais ---
  container.querySelector('#mpCredentialsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const { saved, mode } = await API.saveMercadoPagoCredentials({
        publicKey: pkInput.value.trim(),
        accessToken: tokenInput.value.trim()
      });
      // Limpa imediatamente o campo de Access Token após salvar (nunca exibir por inteiro depois de salvo!)
      tokenInput.value = '';
      tokenInput.type = 'password';
      const envLabel = saved.environment === 'production' ? 'Produção' : 'Teste';
      ui.toast(
        mode === 'server'
          ? `✓ Mercado Pago conectado (${envLabel}) no servidor!`
          : `✓ Credenciais salvas com máscara (${envLabel} — prévia local).`
      );
      await ui.refreshBadges();
      await renderPaymentsSection(container, ui, saved);
    } catch (err) {
      testBox.style.display = 'flex';
      testBox.className = 'mp-test-result is-err';
      testBox.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><div><strong>Não foi possível salvar</strong><p>${ui.esc(err.message)}</p></div>`;
      ui.toast(err.message);
    }
  });

  // --- Desconectar Mercado Pago ---
  container.querySelector('#btnMpDisconnect')?.addEventListener('click', async () => {
    if (!confirm('Desconectar a conta Mercado Pago? As credenciais salvas serão removidas.')) return;
    const resetGw = await API.disconnectMercadoPago();
    ui.toast('Conta Mercado Pago desconectada.');
    await ui.refreshBadges();
    await renderPaymentsSection(container, ui, resetGw);
  });

  // --- Copiar URL do Webhook ---
  const btnCopyWebhook = container.querySelector('#btnCopyWebhookUrl');
  btnCopyWebhook?.addEventListener('click', async () => {
    const inp = container.querySelector('#mpWebhookUrlInput');
    try {
      await navigator.clipboard.writeText(inp.value);
    } catch {
      inp.select();
      document.execCommand('copy');
    }
    btnCopyWebhook.innerHTML = `<i class="fa-solid fa-check"></i> Copiado!`;
    ui.toast('URL do webhook copiada!');
    setTimeout(() => {
      btnCopyWebhook.innerHTML = `<i class="fa-solid fa-copy"></i> Copiar URL`;
    }, 2200);
  });

  // --- Pré-visualização ao vivo das regras de parcelamento e Pix ---
  const updatePreviewAndFields = () => {
    const mode = container.querySelector('#payInterestMode').value;
    const freeWrap = container.querySelector('#payFreeUntilWrap');
    const rateWrap = container.querySelector('#payInterestRateWrap');
    if (freeWrap) freeWrap.style.display = mode === 'merchant_until_x' ? 'block' : 'none';
    if (rateWrap) rateWrap.style.display = mode === 'merchant_all' ? 'none' : 'block';

    const maxInst = parseInt(container.querySelector('#payMaxInstallments').value, 10) || 12;
    const freeSel = container.querySelector('#payInterestFreeUntil');
    if (freeSel && Number(freeSel.value) > maxInst) {
      freeSel.value = String(maxInst);
    }

    const previewSettings = {
      pixEnabled: container.querySelector('#payPixEnabled').checked,
      cardEnabled: container.querySelector('#payCardEnabled').checked,
      boletoEnabled: container.querySelector('#payBoletoEnabled').checked,
      pixDiscountPercent: Math.max(0, Math.min(50, parseFloat(container.querySelector('#payPixDiscount').value) || 0)),
      maxInstallments: maxInst,
      minInstallmentValue: Math.max(0, parseFloat(container.querySelector('#payMinInstallment').value) || 0),
      interestFreeInstallments: parseInt(freeSel?.value || '6', 10) || 6,
      installmentInterestMode: mode,
      installmentMonthlyInterestRate: Math.max(0, parseFloat(container.querySelector('#payInterestRate').value) || 0)
    };

    const samplePrice = 149.90;
    const sampleCart = 320.00;
    const pixVal = samplePrice * (1 - previewSettings.pixDiscountPercent / 100);
    const opts150 = calculateInstallmentOptions(samplePrice, previewSettings);
    const opts320 = calculateInstallmentOptions(sampleCart, previewSettings);
    const last150 = opts150[opts150.length - 1];
    const last320 = opts320[opts320.length - 1];

    const previewEl = container.querySelector('#payRulesLivePreview');
    if (previewEl) {
      previewEl.innerHTML = `
        <div class="pay-preview-title"><i class="fa-solid fa-eye"></i> Prévia na loja e checkout</div>
        <div class="pay-preview-lines">
          <div>
            <strong>Camisa ${formatBRL(samplePrice)}:</strong>
            ${previewSettings.pixEnabled ? `<span class="pay-preview-pix">${formatBRL(pixVal)} no Pix${previewSettings.pixDiscountPercent > 0 ? ` (-${previewSettings.pixDiscountPercent}%)` : ''}</span>` : '<span>Pix desativado</span>'}
            ${previewSettings.cardEnabled ? ` • Cartão: até <strong>${last150.count}x de ${formatBRL(last150.installmentAmount)}</strong> ${last150.interestFree ? 'sem juros' : 'com juros'}` : ' • Cartão desativado'}
          </div>
          <div>
            <strong>Pedido ${formatBRL(sampleCart)}:</strong>
            ${previewSettings.cardEnabled ? `até <strong>${last320.count}x de ${formatBRL(last320.installmentAmount)}</strong> ${last320.interestFree ? 'sem juros' : `(total ${formatBRL(last320.totalAmount)})`}` : 'Cartão desativado'}
            ${previewSettings.boletoEnabled ? ' • Boleto disponível' : ''}
          </div>
        </div>
      `;
    }
  };

  [
    '#payPixEnabled',
    '#payCardEnabled',
    '#payBoletoEnabled',
    '#payPixDiscount',
    '#payMaxInstallments',
    '#payMinInstallment',
    '#payInterestMode',
    '#payInterestFreeUntil',
    '#payInterestRate'
  ].forEach(sel => {
    container.querySelector(sel)?.addEventListener('change', updatePreviewAndFields);
    container.querySelector(sel)?.addEventListener('input', updatePreviewAndFields);
  });
  updatePreviewAndFields();

  // --- Salvar Configurações de Venda ---
  container.querySelector('#paymentSalesRulesForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pixEnabled = container.querySelector('#payPixEnabled').checked;
    const cardEnabled = container.querySelector('#payCardEnabled').checked;
    const boletoEnabled = container.querySelector('#payBoletoEnabled').checked;

    if (!pixEnabled && !cardEnabled && !boletoEnabled) {
      ui.toast('Ative pelo menos uma forma de pagamento (Pix, Cartão ou Boleto).');
      return;
    }

    const maxInstallments = Math.min(12, Math.max(1, parseInt(container.querySelector('#payMaxInstallments').value, 10) || 12));
    const interestModeVal = container.querySelector('#payInterestMode').value;
    const rawFree = parseInt(container.querySelector('#payInterestFreeUntil').value, 10) || 1;
    const interestFreeInstallments = interestModeVal === 'merchant_all'
      ? maxInstallments
      : interestModeVal === 'customer_all'
        ? 1
        : Math.min(maxInstallments, Math.max(1, rawFree));

    await API.adminSaveSettings({
      pixEnabled,
      cardEnabled,
      boletoEnabled,
      pixDiscountPercent: Math.max(0, Math.min(50, parseFloat(container.querySelector('#payPixDiscount').value) || 0)),
      maxInstallments,
      minInstallmentValue: Math.max(0, parseFloat(container.querySelector('#payMinInstallment').value) || 0),
      interestFreeInstallments,
      installmentInterestMode: interestModeVal,
      installmentMonthlyInterestRate: Math.max(0, Math.min(15, parseFloat(container.querySelector('#payInterestRate').value) || 0)),
      pixExpirationMinutes: Math.max(5, Math.min(1440, parseInt(container.querySelector('#payPixExpiration').value, 10) || 30)),
      pixAutoCancelRestock: container.querySelector('#payPixAutoCancel').checked
    });

    ui.toast('✓ Configurações de pagamento salvas e aplicadas na loja!');
  });
}

function getConnectionStatusMeta(gw) {
  if (gw?.status === 'connected_production') {
    return { label: 'Conectado (produção)', variant: 'prod' };
  }
  if (gw?.status === 'connected_test') {
    return { label: 'Conectado (teste)', variant: 'test' };
  }
  return { label: 'Não conectado', variant: 'off' };
}

function renderEnvMiniTag(val) {
  const env = detectMercadoPagoEnv(val);
  if (env === 'test') return '<span class="pill-badge pill-info">Credencial de Teste</span>';
  if (env === 'production') return '<span class="pill-badge pill-active">Credencial de Produção</span>';
  if (env === 'invalid') return '<span class="pill-badge pill-danger">Formato inválido</span>';
  return '';
}
