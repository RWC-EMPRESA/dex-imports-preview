import { API, formatBRL } from '../../js/api.js';

// ========================================================
// MÓDULOS 8 & 9: FRETE, ENTREGA & PAGAMENTOS
// ========================================================
export async function renderShippingAndPayments(container, ui) {
  const s = await API.getSettings();

  container.innerHTML = `
    <div class="grid-2">
      <form id="shippingForm" class="admin-card">
        <h3><i class="fa-solid fa-truck-fast"></i> Frete e Entrega</h3>
        <p class="card-desc">Valores e textos exibidos automaticamente na vitrine, sacola e checkout.</p>
        <div class="form-grid-2">
          <div class="field-group">
            <label>Frete Fixo (R$)</label>
            <input type="number" id="shFixed" class="field-input" step="0.01" min="0" value="${s.fixedShippingCost ?? 19.9}">
          </div>
          <div class="field-group">
            <label>Frete Grátis Acima de (R$)</label>
            <input type="number" id="shFree" class="field-input" step="0.01" min="0" value="${s.freeShippingThreshold ?? 249.9}">
          </div>
        </div>
        <div class="field-group">
          <label>Prazo de Postagem (exibido na loja)</label>
          <input type="text" id="shDispatch" class="field-input" value="${ui.esc(s.shippingDispatchTime || '')}">
        </div>
        <div class="field-group">
          <label>Transportadora / Correios</label>
          <input type="text" id="shCarrier" class="field-input" value="${ui.esc(s.shippingCarrierText || '')}">
        </div>
        <label class="toggle-pill-check" style="margin-bottom:12px;">
          <input type="checkbox" id="shPickup" ${s.pickupEnabled ? 'checked' : ''}> Permitir Retirada no Local (Grátis)
        </label>
        <div class="field-group">
          <label>Endereço para Retirada</label>
          <input type="text" id="shPickupAddr" class="field-input" value="${ui.esc(s.pickupAddress || '')}">
        </div>
        <div class="field-group">
          <label>Horário para Retirada</label>
          <input type="text" id="shPickupHours" class="field-input" value="${ui.esc(s.pickupHours || '')}">
        </div>
        <button type="submit" class="btn-primary-admin">Salvar Frete e Entrega</button>
      </form>

      <form id="paymentsForm" class="admin-card">
        <h3><i class="fa-solid fa-credit-card"></i> Pagamentos</h3>
        <p class="card-desc">Ative/desative meios de pagamento, desconto PIX, parcelamento e chave PIX.</p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
          <label class="toggle-pill-check"><input type="checkbox" id="payPixOn" ${s.pixEnabled !== false ? 'checked' : ''}> Aceitar PIX</label>
          <label class="toggle-pill-check"><input type="checkbox" id="payCardOn" ${s.cardEnabled !== false ? 'checked' : ''}> Aceitar Cartão de Crédito</label>
        </div>
        <div class="form-grid-3">
          <div class="field-group">
            <label>Desconto PIX (%)</label>
            <input type="number" id="payPixPct" class="field-input" min="0" max="50" step="0.5" value="${s.pixDiscountPercent ?? 5}">
          </div>
          <div class="field-group">
            <label>Parcelas Máx.</label>
            <input type="number" id="payMaxInst" class="field-input" min="1" max="12" value="${s.maxInstallments ?? 12}">
          </div>
          <div class="field-group">
            <label>Sem Juros até</label>
            <input type="number" id="payFreeInst" class="field-input" min="1" max="12" value="${s.interestFreeInstallments ?? 6}">
          </div>
        </div>
        <div class="field-group">
          <label>Chave PIX da Loja (para quando sair da simulação)</label>
          <input type="text" id="payPixKey" class="field-input" placeholder="CNPJ, e-mail, celular ou chave aleatória" value="${ui.esc(s.pixKey || '')}">
        </div>
        <button type="submit" class="btn-primary-admin">Salvar Pagamentos</button>
      </form>
    </div>
  `;

  container.querySelector('#shippingForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await API.adminSaveSettings({
      fixedShippingCost: parseFloat(container.querySelector('#shFixed').value) || 0,
      freeShippingThreshold: parseFloat(container.querySelector('#shFree').value) || 0,
      shippingDispatchTime: container.querySelector('#shDispatch').value.trim(),
      shippingCarrierText: container.querySelector('#shCarrier').value.trim(),
      pickupEnabled: container.querySelector('#shPickup').checked,
      pickupAddress: container.querySelector('#shPickupAddr').value.trim(),
      pickupHours: container.querySelector('#shPickupHours').value.trim()
    });
    ui.toast('Configurações de frete salvas e aplicadas na loja!');
  });

  container.querySelector('#paymentsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await API.adminSaveSettings({
      pixEnabled: container.querySelector('#payPixOn').checked,
      cardEnabled: container.querySelector('#payCardOn').checked,
      pixDiscountPercent: parseFloat(container.querySelector('#payPixPct').value) || 0,
      maxInstallments: parseInt(container.querySelector('#payMaxInst').value, 10) || 12,
      interestFreeInstallments: parseInt(container.querySelector('#payFreeInst').value, 10) || 6,
      pixKey: container.querySelector('#payPixKey').value.trim()
    });
    ui.toast('Configurações de pagamento salvas!');
  });
}

// ========================================================
// MÓDULO 10: AVALIAÇÕES & PÁGINAS INSTITUCIONAIS + SEO
// ========================================================
let revTab = 'avaliacoes';

export async function renderReviewsAndPages(container, ui) {
  const reviews = API.getReviews();
  const pages = API.getPages();
  const { data: products } = await API.adminGetProducts();

  container.innerHTML = `
    <div class="subtabs-row">
      <button type="button" class="subtab-btn ${revTab === 'avaliacoes' ? 'active' : ''}" data-rtab="avaliacoes">
        <i class="fa-solid fa-star"></i> Avaliações de Clientes (${reviews.length})
      </button>
      <button type="button" class="subtab-btn ${revTab === 'paginas' ? 'active' : ''}" data-rtab="paginas">
        <i class="fa-solid fa-file-lines"></i> Páginas Institucionais &amp; SEO (${pages.length})
      </button>
    </div>

    ${revTab === 'avaliacoes'
      ? `
        <div class="stack-list">
          ${reviews.length
            ? reviews
                .map(r => {
                  const prodName = products.find(p => p.id === r.productId)?.name || r.productId;
                  const statusCls = r.status === 'aprovada' ? 'pill-active' : r.status === 'oculta' ? 'pill-hidden' : 'pill-featured';
                  return `
                    <article class="row-card">
                      <div class="row-card-head">
                        <div>
                          <strong>${ui.esc(r.author)}</strong> • <span style="color:#f59e0b;">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
                          <span class="pill-badge ${statusCls}" style="margin-left:6px;">${ui.esc(r.status)}</span>
                          <div style="font-size:11px; color:var(--muted);">Produto: ${ui.esc(prodName)}</div>
                        </div>
                        <div style="display:flex; gap:6px; flex-wrap:wrap;">
                          <button type="button" class="btn-outline-admin" data-rev-ok="${r.id}">Aprovar</button>
                          <button type="button" class="btn-outline-admin" data-rev-hide="${r.id}">Ocultar</button>
                          <button type="button" class="btn-outline-admin" data-rev-reply="${r.id}">Responder</button>
                          <button type="button" class="btn-danger-admin" data-rev-del="${r.id}"><i class="fa-solid fa-trash"></i></button>
                        </div>
                      </div>
                      <p style="font-size:13px; margin-bottom:6px;">"${ui.esc(r.comment)}"</p>
                      ${r.reply ? `<div style="background:#ecfdf5; padding:8px 10px; border-radius:6px; font-size:12px; color:#065f46;"><strong>Sua resposta:</strong> ${ui.esc(r.reply)}</div>` : ''}
                    </article>
                  `;
                })
                .join('')
            : '<div class="admin-card"><p style="color:var(--muted);">Nenhuma avaliação recebida.</p></div>'}
        </div>
      `
      : `
        <div class="stack-list">
          ${pages
            .map(
              pg => `
            <form class="admin-card page-edit-form" data-page-slug="${ui.esc(pg.slug)}">
              <div class="row-card-head">
                <h3>${ui.esc(pg.title)}</h3>
                <a href="../pagina.html?slug=${ui.esc(pg.slug)}" target="_blank" class="btn-outline-admin">Visualizar página ↗</a>
              </div>
              <div class="form-grid-2">
                <div class="field-group"><label>Título da Página</label><input type="text" class="field-input pg-title" value="${ui.esc(pg.title)}"></div>
                <div class="field-group"><label>SEO Título (Google)</label><input type="text" class="field-input pg-seo-title" value="${ui.esc(pg.seoTitle || '')}"></div>
              </div>
              <div class="field-group"><label>SEO Descrição (Google)</label><input type="text" class="field-input pg-seo-desc" value="${ui.esc(pg.seoDescription || '')}"></div>
              <div class="field-group"><label>Conteúdo da Página</label><textarea class="field-input pg-content" rows="4">${ui.esc(pg.content)}</textarea></div>
              <button type="submit" class="btn-primary-admin" style="width:auto; padding:11px 22px;">Salvar "${ui.esc(pg.title)}"</button>
            </form>
          `
            )
            .join('')}
        </div>
      `}
  `;

  container.querySelectorAll('[data-rtab]').forEach(b => b.addEventListener('click', () => { revTab = b.getAttribute('data-rtab'); renderReviewsAndPages(container, ui); }));
  container.querySelectorAll('[data-rev-ok]').forEach(b => b.addEventListener('click', () => { API.moderateReview(b.getAttribute('data-rev-ok'), 'aprovada'); ui.toast('Avaliação aprovada na vitrine!'); renderReviewsAndPages(container, ui); }));
  container.querySelectorAll('[data-rev-hide]').forEach(b => b.addEventListener('click', () => { API.moderateReview(b.getAttribute('data-rev-hide'), 'oculta'); ui.toast('Avaliação ocultada.'); renderReviewsAndPages(container, ui); }));
  container.querySelectorAll('[data-rev-del]').forEach(b => b.addEventListener('click', () => { if (confirm('Excluir avaliação?')) { API.deleteReview(b.getAttribute('data-rev-del')); renderReviewsAndPages(container, ui); } }));
  container.querySelectorAll('[data-rev-reply]').forEach(b => b.addEventListener('click', () => {
    const id = b.getAttribute('data-rev-reply');
    const cur = reviews.find(r => r.id === id)?.reply || '';
    const txt = prompt('Digite a resposta da loja que aparecerá abaixo da avaliação:', cur);
    if (txt === null) return;
    API.replyReview(id, txt);
    ui.toast('Resposta publicada!');
    renderReviewsAndPages(container, ui);
  }));

  container.querySelectorAll('.page-edit-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const slug = form.getAttribute('data-page-slug');
      API.savePage(slug, {
        title: form.querySelector('.pg-title').value,
        seoTitle: form.querySelector('.pg-seo-title').value,
        seoDescription: form.querySelector('.pg-seo-desc').value,
        content: form.querySelector('.pg-content').value
      });
      ui.toast('Página salva e publicada!');
    });
  });
}

// ========================================================
// MÓDULO 11: MARKETING (ABANDONADOS, TEMPLATES WHATSAPP, PIXELS)
// ========================================================
export async function renderMarketingTools(container, ui) {
  const s = await API.getSettings();
  const abandoned = API.getAbandonedCarts();

  container.innerHTML = `
    <!-- Carrinhos Abandonados -->
    <div class="admin-card">
      <h3><i class="fa-solid fa-cart-arrow-down"></i> Carrinhos Abandonados (${abandoned.filter(a => !a.recovered).length} pendentes)</h3>
      <p class="card-desc">Clientes que colocaram camisas na sacola e informaram contato no checkout sem finalizar.</p>
      <div class="stack-list">
        ${abandoned.length
          ? abandoned
              .map(a => {
                const waUrl = API.buildWhatsAppLink(a.phone, 'abandoned', { nome: a.name });
                return `
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; padding:12px; border:1px solid var(--border); border-radius:8px; background:${a.recovered ? '#f8fafc' : '#fff'};">
                    <div>
                      <strong>${ui.esc(a.name)}</strong>
                      <span class="pill-badge ${a.recovered ? 'pill-active' : 'pill-featured'}" style="margin-left:6px;">${a.recovered ? 'Recuperado' : 'Abandonado'}</span>
                      <div style="font-size:12px; color:var(--muted);">${ui.esc(a.phone || a.email)} • <strong>${formatBRL(a.total)}</strong></div>
                      <div style="font-size:11px; color:var(--muted);">${(a.items || []).map(i => `${i.quantity}x ${i.name} (${i.size})`).join(', ')}</div>
                    </div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-wa-admin">
                        <i class="fa-brands fa-whatsapp"></i> Chamar no WhatsApp
                      </a>
                      ${!a.recovered ? `<button type="button" class="btn-outline-admin" data-rec-ab="${a.id}">Marcar recuperado</button>` : ''}
                    </div>
                  </div>
                `;
              })
              .join('')
          : '<p style="font-size:13px; color:var(--muted);">Nenhum carrinho abandonado registrado.</p>'}
      </div>
    </div>

    <div class="grid-2">
      <!-- Mensagens Prontas WhatsApp -->
      <form id="waTemplatesForm" class="admin-card">
        <h3>Mensagens Prontas de WhatsApp</h3>
        <p class="card-desc">Use as variáveis <code>{nome}</code>, <code>{pedido}</code> e <code>{rastreio}</code> para preencher automaticamente.</p>
        <div class="field-group">
          <label>Pedido Confirmado</label>
          <textarea id="tplConf" class="field-input" rows="2">${ui.esc(s.whatsappTemplates?.confirmed || '')}</textarea>
        </div>
        <div class="field-group">
          <label>Pedido Enviado / Rastreio</label>
          <textarea id="tplShip" class="field-input" rows="2">${ui.esc(s.whatsappTemplates?.shipped || '')}</textarea>
        </div>
        <div class="field-group">
          <label>Carrinho Abandonado</label>
          <textarea id="tplAband" class="field-input" rows="2">${ui.esc(s.whatsappTemplates?.abandoned || '')}</textarea>
        </div>
        <button type="submit" class="btn-primary-admin">Salvar Mensagens</button>
      </form>

      <!-- Meta Pixel & Google Analytics -->
      <form id="pixelsForm" class="admin-card">
        <h3>Meta Pixel &amp; Google Analytics</h3>
        <p class="card-desc">Cole os IDs abaixo para rastrear visitas e conversões sem mexer em código.</p>
        <div class="field-group">
          <label>ID do Pixel do Meta (Facebook / Instagram Ads)</label>
          <input type="text" id="mktMeta" class="field-input" placeholder="Ex: 123456789012345" value="${ui.esc(s.metaPixelId || '')}">
        </div>
        <div class="field-group">
          <label>ID do Google Analytics 4 (GA4)</label>
          <input type="text" id="mktGa" class="field-input" placeholder="Ex: G-XXXXXXXXXX" value="${ui.esc(s.gaMeasurementId || '')}">
        </div>
        <button type="submit" class="btn-primary-admin">Salvar IDs de Rastreamento</button>
      </form>
    </div>
  `;

  container.querySelectorAll('[data-rec-ab]').forEach(b => b.addEventListener('click', () => { API.markAbandonedRecovered(b.getAttribute('data-rec-ab')); ui.toast('Marcado como recuperado!'); renderMarketingTools(container, ui); }));

  container.querySelector('#waTemplatesForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await API.adminSaveSettings({
      whatsappTemplates: {
        confirmed: container.querySelector('#tplConf').value,
        shipped: container.querySelector('#tplShip').value,
        abandoned: container.querySelector('#tplAband').value
      }
    });
    ui.toast('Templates de WhatsApp salvos!');
  });

  container.querySelector('#pixelsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await API.adminSaveSettings({
      metaPixelId: container.querySelector('#mktMeta').value.trim(),
      gaMeasurementId: container.querySelector('#mktGa').value.trim()
    });
    ui.toast('IDs de Pixel e Analytics salvos!');
  });
}

// ========================================================
// MÓDULO 12: DADOS DA LOJA, USUÁRIOS (RBAC), SENHA & LOGS
// ========================================================
export async function renderUsersAndStore(container, ui) {
  const s = await API.getSettings();
  const users = API.getAdminUsers();
  const logs = API.getActivityLogs();

  container.innerHTML = `
    <div class="grid-2">
      <!-- Dados da Loja & SEO Home -->
      <form id="storeDataForm" class="admin-card">
        <h3>Dados da Loja &amp; SEO Inicial</h3>
        <p class="card-desc">Informações gerais exibidas no site e buscadores.</p>
        <div class="field-group"><label>Nome da Loja</label><input type="text" id="stName" class="field-input" value="${ui.esc(s.storeName)}" required></div>
        <div class="form-grid-2">
          <div class="field-group"><label>WhatsApp (com DDD)</label><input type="text" id="stWa" class="field-input" value="${ui.esc(s.whatsapp)}"></div>
          <div class="field-group"><label>Instagram</label><input type="text" id="stIg" class="field-input" value="${ui.esc(s.instagram)}"></div>
        </div>
        <div class="field-group"><label>SEO — Título da Home (Google)</label><input type="text" id="stSeoTitle" class="field-input" value="${ui.esc(s.seoTitle || '')}"></div>
        <div class="field-group"><label>SEO — Descrição da Home (Google)</label><textarea id="stSeoDesc" class="field-input" rows="2">${ui.esc(s.seoDescription || '')}</textarea></div>
        <button type="submit" class="btn-primary-admin">Salvar Dados da Loja</button>
      </form>

      <!-- Trocar Minha Senha -->
      <form id="passFormV2" class="admin-card">
        <h3>Trocar Minha Senha</h3>
        <p class="card-desc">Sua senha fica sempre protegida com hash criptográfico.</p>
        <div class="field-group"><label>Senha atual</label><input type="password" id="uCurPass" class="field-input" required></div>
        <div class="field-group"><label>Nova senha (mín. 6 caracteres)</label><input type="password" id="uNewPass" class="field-input" minlength="6" required></div>
        <div class="field-group"><label>Confirmar nova senha</label><input type="password" id="uConfPass" class="field-input" minlength="6" required></div>
        <button type="submit" class="btn-outline-admin" style="width:100%; padding:12px;">Atualizar Senha</button>
      </form>
    </div>

    <!-- Usuários do Painel (Dono / Funcionário) -->
    <div class="admin-card">
      <div class="row-card-head">
        <div>
          <h3>Usuários &amp; Permissões do Painel</h3>
          <p class="card-desc" style="margin-bottom:0;"><strong>Dono:</strong> acesso total. <strong>Funcionário:</strong> produtos, estoque, pedidos, clientes e avaliações (sem configurações ou usuários).</p>
        </div>
        <button type="button" class="btn-neon-admin" id="btnAddAdminUser"><i class="fa-solid fa-user-plus"></i> Novo Usuário</button>
      </div>
      <div class="table-scroll">
        <table class="admin-table">
          <thead><tr><th>Nome</th><th>Login / E-mail</th><th>Nível</th><th>Ações</th></tr></thead>
          <tbody>
            ${users
              .map(
                u => `
              <tr>
                <td data-label="Nome"><strong>${ui.esc(u.name)}</strong></td>
                <td data-label="Login / E-mail">${ui.esc(u.username)} • <span style="color:var(--muted);">${ui.esc(u.email)}</span></td>
                <td data-label="Nível"><span class="pill-badge ${u.role === 'owner' ? 'pill-cat' : 'pill-info'}">${u.role === 'owner' ? 'Dono (Tudo)' : 'Funcionário'}</span></td>
                <td data-label="Ações"><button type="button" class="btn-danger-admin" data-del-usr="${u.id}">Remover</button></td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Registro de Atividades -->
    <div class="admin-card">
      <h3>Registro de Atividades (Auditoria)</h3>
      <p class="card-desc">Histórico de quem alterou o quê e quando no painel.</p>
      ${logs.length
        ? `<div class="table-scroll">
            <table class="admin-table">
              <thead><tr><th>Data / Hora</th><th>Usuário</th><th>Ação</th><th>Item</th></tr></thead>
              <tbody>
                ${logs
                  .slice(0, 30)
                  .map(
                    l => `
                  <tr>
                    <td data-label="Data / Hora">${new Date(l.createdAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</td>
                    <td data-label="Usuário"><strong>${ui.esc(l.user)}</strong></td>
                    <td data-label="Ação">${ui.esc(l.action)}</td>
                    <td data-label="Item" style="color:var(--muted);">${ui.esc(l.target || '-')}</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
        : '<p style="font-size:13px; color:var(--muted);">Nenhuma atividade registrada ainda.</p>'}
    </div>
  `;

  container.querySelector('#storeDataForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await API.adminSaveSettings({
      storeName: container.querySelector('#stName').value.trim(),
      whatsapp: container.querySelector('#stWa').value.replace(/\D/g, ''),
      instagram: container.querySelector('#stIg').value.trim(),
      seoTitle: container.querySelector('#stSeoTitle').value.trim(),
      seoDescription: container.querySelector('#stSeoDesc').value.trim()
    });
    ui.toast('Dados da loja atualizados!');
  });

  container.querySelector('#passFormV2')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const np = container.querySelector('#uNewPass').value;
    if (np !== container.querySelector('#uConfPass').value) return ui.toast('A confirmação da nova senha não confere.');
    try {
      await API.adminChangePassword(container.querySelector('#uCurPass').value, np);
      e.target.reset();
      ui.toast('✓ Senha atualizada com sucesso!');
    } catch (err) {
      ui.toast(err.message);
    }
  });

  container.querySelector('#btnAddAdminUser')?.addEventListener('click', () => {
    const html = `
      <form id="newUsrForm">
        <div class="field-group"><label>Nome Completo *</label><input type="text" id="nuName" class="field-input" required></div>
        <div class="form-grid-2">
          <div class="field-group"><label>Usuário (login) *</label><input type="text" id="nuUser" class="field-input" required></div>
          <div class="field-group"><label>E-mail *</label><input type="email" inputmode="email" id="nuEmail" class="field-input" required></div>
        </div>
        <div class="form-grid-2">
          <div class="field-group"><label>Senha (mín. 6) *</label><input type="password" id="nuPass" class="field-input" minlength="6" required></div>
          <div class="field-group">
            <label>Nível de Acesso</label>
            <select id="nuRole" class="field-input">
              <option value="staff">Funcionário (Produtos e Pedidos)</option>
              <option value="owner">Dono (Acesso Total)</option>
            </select>
          </div>
        </div>
        <div class="modal-sticky-footer">
          <button type="button" class="btn-outline-admin" data-close-modal>Cancelar</button>
          <button type="submit" class="btn-primary-admin">Criar Usuário</button>
        </div>
      </form>
    `;
    ui.openModal('Cadastrar Novo Usuário do Painel', html, (body) => {
      body.querySelector('#newUsrForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          await API.createAdminUser({
            name: body.querySelector('#nuName').value,
            username: body.querySelector('#nuUser').value,
            email: body.querySelector('#nuEmail').value,
            password: body.querySelector('#nuPass').value,
            role: body.querySelector('#nuRole').value
          });
          ui.closeModal();
          ui.toast('✓ Usuário cadastrado com sucesso!');
          renderUsersAndStore(container, ui);
        } catch (err) {
          ui.toast(err.message);
        }
      });
    });
  });

  container.querySelectorAll('[data-del-usr]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!confirm('Remover acesso deste usuário?')) return;
      try {
        API.deleteAdminUser(btn.getAttribute('data-del-usr'));
        ui.toast('Usuário removido.');
        renderUsersAndStore(container, ui);
      } catch (err) {
        ui.toast(err.message);
      }
    });
  });
}
