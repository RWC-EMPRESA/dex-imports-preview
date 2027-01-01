import { API, formatBRL } from '../../js/api.js';

let orderSearch = '';
let orderStatus = 'todos';
let orderPayment = 'todos';
let orderDate = '';
let ordersPage = 1;
const ORDERS_PAGE_SIZE = 10;

// ========================================================
// MÓDULO PEDIDOS COMPLETO
// ========================================================
export async function renderOrdersSection(container, ui) {
  const orders = await API.adminGetOrders();

  const filtered = orders.filter(o => {
    if (orderStatus !== 'todos' && o.status !== orderStatus) return false;
    if (orderPayment !== 'todos' && o.paymentMethod !== orderPayment) return false;
    if (orderDate && new Date(o.createdAt).toISOString().slice(0, 10) !== orderDate) return false;
    if (orderSearch) {
      const t = orderSearch.toLowerCase();
      return (
        (o.orderId || '').toLowerCase().includes(t) ||
        (o.customer?.name || '').toLowerCase().includes(t) ||
        (o.customer?.phone || '').toLowerCase().includes(t)
      );
    }
    return true;
  });

  const statusSteps = [
    { key: 'aguardando_pagamento', label: 'Aguardando Pag.' },
    { key: 'pago', label: 'Pago' },
    { key: 'enviado', label: 'Enviado' },
    { key: 'entregue', label: 'Entregue' }
  ];

  const statusLabel = (st) => ({
    aguardando_pagamento: 'Aguardando Pagamento',
    novo: 'Novo',
    pago: 'Pago',
    enviado: 'Enviado',
    entregue: 'Entregue',
    cancelado: 'Cancelado'
  }[st] || st);

  const paymentLabel = (o) => {
    if (o.paymentMethod === 'credit_card') {
      const n = o.installments || 1;
      const val = o.installmentAmount ? ` de ${formatBRL(o.installmentAmount)}` : '';
      return `Cartão (${n}x${val})`;
    }
    if (o.paymentMethod === 'boleto') return 'Boleto';
    return 'PIX';
  };

  const totalOrderPages = Math.max(1, Math.ceil(filtered.length / ORDERS_PAGE_SIZE));
  if (ordersPage > totalOrderPages) ordersPage = totalOrderPages;
  const pageOrders = filtered.slice((ordersPage - 1) * ORDERS_PAGE_SIZE, ordersPage * ORDERS_PAGE_SIZE);

  container.innerHTML = `
    <div class="section-toolbar">
      <div class="toolbar-filters">
        <input type="text" id="ordSearch" class="field-input" placeholder="Buscar cliente ou código..." value="${ui.esc(orderSearch)}">
        <select id="ordStatus" class="field-input" style="max-width:190px;">
          <option value="todos">Todos status</option>
          <option value="aguardando_pagamento" ${orderStatus === 'aguardando_pagamento' ? 'selected' : ''}>Aguardando pagamento</option>
          <option value="novo" ${orderStatus === 'novo' ? 'selected' : ''}>Novo</option>
          <option value="pago" ${orderStatus === 'pago' ? 'selected' : ''}>Pago</option>
          <option value="enviado" ${orderStatus === 'enviado' ? 'selected' : ''}>Enviado</option>
          <option value="entregue" ${orderStatus === 'entregue' ? 'selected' : ''}>Entregue</option>
          <option value="cancelado" ${orderStatus === 'cancelado' ? 'selected' : ''}>Cancelado</option>
        </select>
        <select id="ordPay" class="field-input" style="max-width:160px;">
          <option value="todos">Pagamento</option>
          <option value="pix" ${orderPayment === 'pix' ? 'selected' : ''}>PIX</option>
          <option value="credit_card" ${orderPayment === 'credit_card' ? 'selected' : ''}>Cartão</option>
          <option value="boleto" ${orderPayment === 'boleto' ? 'selected' : ''}>Boleto</option>
        </select>
        <input type="date" id="ordDate" class="field-input" style="max-width:165px;" value="${ui.esc(orderDate)}">
      </div>
      <div class="toolbar-actions">
        <button type="button" class="btn-outline-admin" id="btnExportOrdersCsv">
          <i class="fa-solid fa-file-csv"></i> Exportar CSV
        </button>
      </div>
    </div>

    <div class="stack-list">
      ${pageOrders.length
        ? pageOrders
            .map(o => {
              const total = Number(o.pricing?.total ?? o.total ?? 0);
              const pm = paymentLabel(o);
              const dateStr = new Date(o.createdAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
              const isAwaiting = o.status === 'aguardando_pagamento' || o.status === 'novo';
              const waShipUrl = API.buildWhatsAppLink(o.customer?.phone, 'shipped', {
                nome: o.customer?.name,
                pedido: o.orderId,
                rastreio: o.trackingCode || 'em atualização'
              });

              return `
                <article class="row-card">
                  <div class="row-card-head">
                    <div>
                      <strong style="font-family:monospace; font-size:15px;">${ui.esc(o.orderId)}</strong>
                      <span style="font-size:11px; color:var(--muted); margin-left:6px;">${dateStr}</span>
                      ${o.couponCode ? `<span class="pill-badge pill-cat" style="margin-left:6px;"><i class="fa-solid fa-ticket"></i> ${ui.esc(o.couponCode)}</span>` : ''}
                      ${o.shippingMethod === 'retirada' ? '<span class="pill-badge pill-info" style="margin-left:6px;">Retirada na loja</span>' : ''}
                      ${o.webhookLog?.event?.includes('approved') ? '<span class="pill-badge pill-active" style="margin-left:6px;"><i class="fa-solid fa-satellite-dish"></i> Webhook OK</span>' : ''}
                      ${o.stockRestored ? '<span class="pill-badge pill-hidden" style="margin-left:6px;">Estoque devolvido</span>' : ''}
                    </div>
                    <span class="pill-badge status-badge-${o.status}">${ui.esc(statusLabel(o.status)).toUpperCase()}</span>
                  </div>

                  <div class="grid-3" style="margin-bottom:12px;">
                    <div>
                      <div class="stat-label">Cliente</div>
                      <strong style="font-size:13px;">${ui.esc(o.customer?.name || '')}</strong>
                      <div style="font-size:11px; color:var(--muted);">${ui.esc(o.customer?.phone || '')}</div>
                    </div>
                    <div>
                      <div class="stat-label">Pagamento &amp; Itens</div>
                      <div style="font-size:13px; font-weight:700;">${pm} • ${(o.items || []).reduce((a, b) => a + Number(b.quantity || 1), 0)} peça(s)</div>
                      <div style="font-size:11px; color:var(--muted);">Rastreio: <strong>${ui.esc(o.trackingCode || 'Não informado')}</strong></div>
                    </div>
                    <div>
                      <div class="stat-label">Total</div>
                      <strong style="font-size:17px; color:var(--neon-dark);">${formatBRL(total)}</strong>
                    </div>
                  </div>

                  ${o.cancelReason ? `<div style="background:var(--danger-soft); color:var(--danger); padding:8px 10px; border-radius:6px; font-size:12px; font-weight:700; margin-bottom:10px;">Motivo cancelamento: ${ui.esc(o.cancelReason)}</div>` : ''}

                  <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding-top:10px; border-top:1px solid var(--border);">
                    <div class="status-pills-group">
                      ${statusSteps
                        .map(
                          st => `
                        <button type="button" class="status-step-btn ${o.status === st.key ? 'active' : ''}" data-st-ord="${ui.esc(o.orderId)}" data-st-val="${st.key}">${st.label}</button>
                      `
                        )
                        .join('')}
                    </div>

                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      ${isAwaiting ? `<button type="button" class="btn-webhook-sim" data-sim-approve="${ui.esc(o.orderId)}" title="Simula notificação de aprovação do webhook Mercado Pago"><i class="fa-solid fa-check-double"></i> Simular aprovação</button>` : ''}
                      <button type="button" class="btn-outline-admin" data-detail-ord="${ui.esc(o.orderId)}">
                        <i class="fa-solid fa-eye"></i> Detalhes / Rastreio
                      </button>
                      <button type="button" class="btn-wa-admin" data-wa-composer="${ui.esc(o.orderId)}" title="Abre mensagem pronta e editável antes de enviar no WhatsApp">
                        <i class="fa-brands fa-whatsapp"></i> Chamar cliente no WhatsApp
                      </button>
                      <button type="button" class="btn-outline-admin" data-print-ord="${ui.esc(o.orderId)}" title="Imprimir / PDF">
                        <i class="fa-solid fa-print"></i> PDF
                      </button>
                      ${o.status !== 'cancelado' ? `<button type="button" class="btn-danger-admin" data-cancel-ord="${ui.esc(o.orderId)}"><i class="fa-solid fa-ban"></i> Cancelar</button>` : ''}
                    </div>
                  </div>
                </article>
              `;
            })
            .join('')
        : ui.emptyState({ icon: 'fa-receipt', title: 'Nenhum pedido encontrado', text: 'Limpe os filtros ou aguarde novos pedidos pela loja.', ctaLabel: 'Limpar filtros', ctaId: 'btnResetOrderFilters' })}
    </div>
    <div id="ordersPaginationMount"></div>
  `;

  ui.renderPagination(container.querySelector('#ordersPaginationMount'), {
    total: filtered.length,
    page: ordersPage,
    pageSize: ORDERS_PAGE_SIZE,
    label: 'pedidos',
    onPage: (next) => { ordersPage = next; renderOrdersSection(container, ui); }
  });

  container.querySelector('#btnResetOrderFilters')?.addEventListener('click', () => {
    orderSearch = ''; orderStatus = 'todos'; orderPayment = 'todos'; orderDate = ''; ordersPage = 1;
    renderOrdersSection(container, ui);
  });
  container.querySelector('#ordSearch')?.addEventListener('input', (e) => { orderSearch = e.target.value; ordersPage = 1; renderOrdersSection(container, ui); });
  container.querySelector('#ordStatus')?.addEventListener('change', (e) => { orderStatus = e.target.value; ordersPage = 1; renderOrdersSection(container, ui); });
  container.querySelector('#ordPay')?.addEventListener('change', (e) => { orderPayment = e.target.value; ordersPage = 1; renderOrdersSection(container, ui); });
  container.querySelector('#ordDate')?.addEventListener('change', (e) => { orderDate = e.target.value; ordersPage = 1; renderOrdersSection(container, ui); });

  container.querySelector('#btnExportOrdersCsv')?.addEventListener('click', () => {
    ui.downloadFile(`dex-imports-pedidos-${new Date().toISOString().slice(0, 10)}.csv`, API.exportOrdersCSV(filtered));
    ui.toast('Lista de pedidos exportada em CSV!');
  });

  container.querySelectorAll('[data-sim-approve]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-sim-approve');
      await API.simulatePaymentWebhook(id, 'approve');
      ui.toast(`✓ Webhook simulado: pedido ${id} marcado como PAGO!`);
      renderOrdersSection(container, ui);
      ui.refreshBadges();
    });
  });

  container.querySelectorAll('[data-st-ord]').forEach(btn => {
    btn.addEventListener('click', async () => {
      await API.adminUpdateOrderStatus(btn.getAttribute('data-st-ord'), btn.getAttribute('data-st-val'));
      ui.toast('Status do pedido atualizado!');
      renderOrdersSection(container, ui);
      ui.refreshBadges();
    });
  });

  container.querySelectorAll('[data-detail-ord]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ord = orders.find(o => o.orderId === btn.getAttribute('data-detail-ord'));
      if (ord) openOrderDetailModal(ord, container, ui);
    });
  });

  container.querySelectorAll('[data-wa-composer]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ord = orders.find(o => o.orderId === btn.getAttribute('data-wa-composer'));
      if (ord) openOrderWhatsAppComposerModal(ord, ui);
    });
  });

  container.querySelectorAll('[data-print-ord]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ord = orders.find(o => o.orderId === btn.getAttribute('data-print-ord'));
      if (ord) printOrderReceipt(ord, ui);
    });
  });

  container.querySelectorAll('[data-cancel-ord]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-cancel-ord');
      const reason = prompt(`Informe o motivo do cancelamento do pedido ${id}:`);
      if (reason === null) return;
      API.adminCancelOrder(id, reason || 'Cancelado pelo administrador');
      ui.toast(`Pedido ${id} cancelado.`);
      renderOrdersSection(container, ui);
      ui.refreshBadges();
    });
  });
}

export async function openOrderModalById(orderId, parentContainer, ui) {
  const orders = await API.adminGetOrders();
  const ord = orders.find(o => o.orderId === orderId);
  if (ord) {
    openOrderDetailModal(ord, parentContainer, ui);
  } else {
    ui?.toast(`Pedido ${orderId} não encontrado.`);
  }
}

function openOrderWhatsAppComposerModal(o, ui) {
  const defaultPreset = o.status === 'enviado' || o.trackingCode
    ? 'shipped'
    : o.status === 'pago'
      ? 'paymentApproved'
      : 'confirmed';
  const initialDraft = API.buildOrderWhatsAppDraft(o, defaultPreset);

  const html = `
    <div class="stack-list">
      <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:11px 13px; font-size:12.5px; color:#166534;">
        <strong>Envio manual e seguro (sem automação):</strong> escolha um modelo, edite o texto como quiser e clique abaixo para abrir a conversa no WhatsApp oficial com <strong>${ui.esc(o.customer?.name || 'Cliente')}</strong> (${ui.esc(initialDraft.formattedPhone)}).
      </div>

      <div>
        <div class="stat-label" style="margin-bottom:6px;">Escolha o modelo de mensagem</div>
        <div class="wa-composer-presets">
          <button type="button" class="subtab-btn ${defaultPreset === 'confirmed' ? 'active' : ''}" data-wa-preset="confirmed">
            <i class="fa-solid fa-receipt"></i> Confirmação
          </button>
          <button type="button" class="subtab-btn ${defaultPreset === 'paymentApproved' ? 'active' : ''}" data-wa-preset="paymentApproved">
            <i class="fa-solid fa-circle-check"></i> Pagamento
          </button>
          <button type="button" class="subtab-btn ${defaultPreset === 'shipped' ? 'active' : ''}" data-wa-preset="shipped">
            <i class="fa-solid fa-truck-fast"></i> Envio / Rastreio
          </button>
        </div>
      </div>

      <div class="field-group" style="margin-bottom:0;">
        <label for="waComposerMessage">Mensagem (edite livremente antes de enviar)</label>
        <textarea id="waComposerMessage" class="field-input" rows="4">${ui.esc(initialDraft.message)}</textarea>
      </div>

      <div class="modal-sticky-footer">
        <button type="button" class="btn-outline-admin" data-close-modal>Cancelar</button>
        <a id="btnLaunchWaChat" href="#" target="_blank" rel="noopener noreferrer" class="btn-wa-admin" style="flex:1; min-height:48px; font-size:13px;">
          <i class="fa-brands fa-whatsapp"></i> Abrir conversa no WhatsApp ↗
        </a>
      </div>
    </div>
  `;

  ui.openModal(`Chamar cliente no WhatsApp — ${o.orderId}`, html, (body) => {
    const textarea = body.querySelector('#waComposerMessage');
    const launchBtn = body.querySelector('#btnLaunchWaChat');
    const syncHref = () => {
      const phone = initialDraft.phone;
      const text = encodeURIComponent(textarea.value.trim());
      launchBtn.href = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
    };
    syncHref();

    textarea.addEventListener('input', syncHref);
    body.querySelectorAll('[data-wa-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        body.querySelectorAll('[data-wa-preset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const next = API.buildOrderWhatsAppDraft(o, btn.getAttribute('data-wa-preset'));
        textarea.value = next.message;
        syncHref();
      });
    });
  });
}

function openOrderDetailModal(o, parentContainer, ui) {
  const addr = o.customer?.address || {};
  const waConfirm = API.buildWhatsAppLink(o.customer?.phone, 'confirmed', { nome: o.customer?.name, pedido: o.orderId });
  const html = `
    <div class="stack-list">
      <div class="grid-2">
        <div style="background:#f8fafc; padding:12px; border-radius:8px; font-size:13px;">
          <div class="stat-label" style="margin-bottom:4px;">Dados do Cliente</div>
          <strong>${ui.esc(o.customer?.name)}</strong><br>
          ${ui.esc(o.customer?.email || '')}<br>
          ${ui.esc(o.customer?.phone || '')}<br>
          CPF: ${ui.esc(o.customer?.cpf || 'Não informado')}
        </div>
        <div style="background:#f8fafc; padding:12px; border-radius:8px; font-size:13px;">
          <div class="stat-label" style="margin-bottom:4px;">Entrega (${o.shippingMethod === 'retirada' ? 'Retirada no local' : 'Envio'})</div>
          ${ui.esc(addr.street || '')}, ${ui.esc(addr.number || '')} ${ui.esc(addr.complement || '')}<br>
          ${ui.esc(addr.neighborhood || '')} — ${ui.esc(addr.city || '')}/${ui.esc(addr.state || '')}<br>
          CEP: ${ui.esc(addr.cep || '-')}
        </div>
      </div>

      <div style="border:1px solid var(--border); border-radius:8px; padding:12px;">
        <div class="stat-label" style="margin-bottom:8px;">Itens do Pedido</div>
        ${(o.items || [])
          .map(
            it => `
          <div style="display:flex; justify-content:space-between; font-size:13px; padding:6px 0; border-bottom:1px solid #f1f5f9;">
            <span><strong>${it.quantity}x</strong> ${ui.esc(it.name)} (Tam. ${ui.esc(it.size)})</span>
            <strong>${formatBRL((it.price || 0) * (it.quantity || 1))}</strong>
          </div>
        `
          )
          .join('')}
        <div style="margin-top:10px; font-size:13px; display:flex; flex-direction:column; gap:4px;">
          <div style="display:flex; justify-content:space-between;"><span>Subtotal:</span><span>${formatBRL(o.pricing?.subtotal)}</span></div>
          <div style="display:flex; justify-content:space-between;"><span>Frete:</span><span>${o.pricing?.shipping === 0 ? 'GRÁTIS' : formatBRL(o.pricing?.shipping)}</span></div>
          ${o.couponCode ? `<div style="display:flex; justify-content:space-between; color:#059669;"><span>Cupom (${ui.esc(o.couponCode)}):</span><span>- ${formatBRL(o.couponDiscount || 0)}</span></div>` : ''}
          ${o.pricing?.discount > 0 ? `<div style="display:flex; justify-content:space-between; color:#059669;"><span>Desconto PIX:</span><span>- ${formatBRL(o.pricing?.discount)}</span></div>` : ''}
          <div style="display:flex; justify-content:space-between; font-size:16px; font-weight:900; padding-top:6px; border-top:1px solid var(--border);"><span>Total:</span><span>${formatBRL(o.pricing?.total ?? o.total)}</span></div>
        </div>
      </div>

      ${(o.status === 'aguardando_pagamento' || o.status === 'novo') ? `
        <div style="background:#fef3c7; border:1px solid #f59e0b; border-radius:8px; padding:12px; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
          <div style="font-size:12.5px; color:#92400e;">
            <strong>Aguardando pagamento (Mercado Pago — prévia)</strong><br>
            Teste o fluxo de webhook aprovando ou expirando este pedido:
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn-webhook-sim" id="btnModalSimApprove"><i class="fa-solid fa-check-double"></i> Simular aprovação → Pago</button>
            ${o.paymentMethod === 'pix' ? `<button type="button" class="btn-danger-admin" id="btnModalSimExpire"><i class="fa-regular fa-clock"></i> Simular expiração Pix</button>` : ''}
          </div>
        </div>
      ` : ''}

      <div class="field-group" style="margin-bottom:0;">
        <label>Código de Rastreio (Correios / Transportadora)</label>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input type="text" id="modalTrackingInput" class="field-input" style="flex:1;" placeholder="Ex: BR123456789BR" value="${ui.esc(o.trackingCode || '')}">
          <button type="button" class="btn-neon-admin" id="btnSaveTracking">Salvar Rastreio</button>
        </div>
      </div>

      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" id="btnModalOpenWaComposer" class="btn-wa-admin" style="flex:1;">
          <i class="fa-brands fa-whatsapp"></i> Chamar cliente no WhatsApp (editável)
        </button>
        <button type="button" class="btn-outline-admin" id="btnModalPrintOrd"><i class="fa-solid fa-print"></i> Imprimir / PDF</button>
      </div>
    </div>
  `;

  ui.openModal(`Pedido ${o.orderId}`, html, (body) => {
    body.querySelector('#btnSaveTracking')?.addEventListener('click', () => {
      const code = body.querySelector('#modalTrackingInput').value.trim();
      API.adminUpdateOrderTracking(o.orderId, code);
      o.trackingCode = code.toUpperCase();
      ui.toast('Código de rastreio salvo!');
      renderOrdersSection(parentContainer, ui);
    });

    body.querySelector('#btnModalOpenWaComposer')?.addEventListener('click', () => {
      openOrderWhatsAppComposerModal(o, ui);
    });

    body.querySelector('#btnModalPrintOrd')?.addEventListener('click', () => printOrderReceipt(o, ui));

    body.querySelector('#btnModalSimApprove')?.addEventListener('click', async () => {
      await API.simulatePaymentWebhook(o.orderId, 'approve');
      ui.closeModal();
      ui.toast(`✓ Webhook simulado: pedido ${o.orderId} marcado como PAGO!`);
      renderOrdersSection(parentContainer, ui);
      ui.refreshBadges();
    });

    body.querySelector('#btnModalSimExpire')?.addEventListener('click', async () => {
      await API.simulatePaymentWebhook(o.orderId, 'expire');
      ui.closeModal();
      ui.toast(`Pix expirado: pedido ${o.orderId} cancelado e estoque devolvido.`);
      renderOrdersSection(parentContainer, ui);
      ui.refreshBadges();
    });
  });
}

function printOrderReceipt(o, ui) {
  const addr = o.customer?.address || {};
  const win = window.open('', '_blank', 'width=760,height=900');
  if (!win) return ui?.toast('Permita pop-ups para imprimir/salvar PDF do pedido.');
  win.document.write(`
    <!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Pedido ${o.orderId} - DEX IMPORTS</title>
    <style>body{font-family:Arial,sans-serif;padding:28px;color:#111}h1{margin:0 0 6px}table{width:100%;border-collapse:collapse;margin:18px 0}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f5f5f5}.tot{text-align:right;font-size:18px;font-weight:bold}</style>
    </head><body>
    <h1>DEX IMPORTS — Comprovante de Pedido</h1>
    <p><strong>Pedido:</strong> ${o.orderId} | <strong>Data:</strong> ${new Date(o.createdAt).toLocaleString('pt-BR')} | <strong>Status:</strong> ${o.status.toUpperCase()}</p>
    <p><strong>Cliente:</strong> ${o.customer?.name || ''} | <strong>WhatsApp:</strong> ${o.customer?.phone || ''} | <strong>E-mail:</strong> ${o.customer?.email || ''}</p>
    <p><strong>Endereço:</strong> ${addr.street || ''}, ${addr.number || ''} - ${addr.neighborhood || ''} - ${addr.city || ''}/${addr.state || ''} (CEP ${addr.cep || '-'})</p>
    ${o.trackingCode ? `<p><strong>Rastreio:</strong> ${o.trackingCode}</p>` : ''}
    <table><thead><tr><th>Produto</th><th>Tam.</th><th>Qtd</th><th>Valor</th></tr></thead><tbody>
    ${(o.items || []).map(it => `<tr><td>${it.name}</td><td>${it.size}</td><td>${it.quantity}</td><td>${formatBRL((it.price || 0) * (it.quantity || 1))}</td></tr>`).join('')}
    </tbody></table>
    <p class="tot">Total: ${formatBRL(o.pricing?.total ?? o.total)}</p>
    <script>window.onload=()=>window.print();</script>
    </body></html>
  `);
  win.document.close();
}

// ========================================================
// MÓDULO CLIENTES (BUSCA, ETIQUETAS EDITÁVEIS E CSV)
// ========================================================
let customerSearch = '';
let custPage = 1;
const CUST_PAGE_SIZE = 10;

export function renderCustomersSection(container, ui) {
  const customers = API.getCustomers();
  const filtered = customers.filter(c => {
    if (!customerSearch) return true;
    const t = customerSearch.toLowerCase();
    return (
      c.name.toLowerCase().includes(t) ||
      c.phone.toLowerCase().includes(t) ||
      c.email.toLowerCase().includes(t) ||
      c.city.toLowerCase().includes(t)
    );
  });

  const totalCustPages = Math.max(1, Math.ceil(filtered.length / CUST_PAGE_SIZE));
  if (custPage > totalCustPages) custPage = totalCustPages;
  const pageCusts = filtered.slice((custPage - 1) * CUST_PAGE_SIZE, custPage * CUST_PAGE_SIZE);

  container.innerHTML = `
    <div class="section-toolbar">
      <div class="toolbar-filters">
        <input type="text" id="custSearch" class="field-input" placeholder="Buscar por nome, telefone ou cidade..." value="${ui.esc(customerSearch)}">
      </div>
      <div class="toolbar-actions">
        <button type="button" class="btn-outline-admin" id="btnExportCustCsv">
          <i class="fa-solid fa-file-csv"></i> Exportar Clientes (CSV)
        </button>
      </div>
    </div>

    ${pageCusts.length
      ? `<div class="admin-card">
          <div class="table-scroll">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>WhatsApp / E-mail</th>
                  <th>Cidade</th>
                  <th>Pedidos</th>
                  <th>Total Gasto</th>
                  <th>Etiquetas</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                ${pageCusts
                  .map(
                    c => `
                  <tr>
                    <td data-label="Cliente"><strong>${ui.esc(c.name)}</strong></td>
                    <td data-label="Contato">
                      <div>${ui.esc(c.phone || '-')}</div>
                      <div style="font-size:12px; color:var(--muted);">${ui.esc(c.email)}</div>
                    </td>
                    <td data-label="Cidade">${ui.esc(c.city)}</td>
                    <td data-label="Pedidos"><strong>${c.ordersCount}</strong></td>
                    <td data-label="Total Gasto"><strong style="color:var(--neon-dark);">${formatBRL(c.totalSpent)}</strong></td>
                    <td data-label="Etiquetas">
                      <div>${(c.tags || []).map(tag => `<span class="pill-badge ${tag.toLowerCase() === 'vip' ? 'pill-featured' : 'pill-info'}" style="margin:2px;">${ui.esc(tag)}</span>`).join('')}</div>
                    </td>
                    <td data-label="Ações">
                      <button type="button" class="btn-outline-admin" data-edit-tags="${ui.esc(c.key)}">
                        <i class="fa-solid fa-tags"></i> Etiquetas
                      </button>
                    </td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          <div id="custPaginationMount"></div>
        </div>`
      : ui.emptyState({ icon: 'fa-users', title: 'Nenhum cliente encontrado', text: 'Os clientes que finalizarem pedidos na loja aparecem automaticamente aqui.' })}
  `;

  ui.renderPagination(container.querySelector('#custPaginationMount'), {
    total: filtered.length,
    page: custPage,
    pageSize: CUST_PAGE_SIZE,
    label: 'clientes',
    onPage: (next) => { custPage = next; renderCustomersSection(container, ui); }
  });

  container.querySelector('#custSearch')?.addEventListener('input', (e) => {
    customerSearch = e.target.value;
    custPage = 1;
    renderCustomersSection(container, ui);
  });

  container.querySelector('#btnExportCustCsv')?.addEventListener('click', () => {
    ui.downloadFile(`dex-imports-clientes-${new Date().toISOString().slice(0, 10)}.csv`, API.exportCustomersCSV());
    ui.toast('Clientes exportados em CSV!');
  });

  container.querySelectorAll('[data-edit-tags]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-edit-tags');
      const cust = customers.find(c => c.key === key);
      const current = (cust?.tags || []).join(', ');
      const next = prompt(`Etiquetas para ${cust?.name || 'cliente'} (separe por vírgula, ex: VIP, Primeira compra, Atacado):`, current);
      if (next === null) return;
      API.saveCustomerTags(key, next.split(','));
      ui.toast('Etiquetas atualizadas!');
      renderCustomersSection(container, ui);
    });
  });
}
