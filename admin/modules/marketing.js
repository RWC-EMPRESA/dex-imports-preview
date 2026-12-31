import { API, formatBRL, resolveAssetPath } from '../../js/api.js';
import { CONFIG } from '../../js/config.js';

// ========================================================
// MÓDULO 1: CUPONS E PROMOÇÕES
// ========================================================
let cupTab = 'cupons';
let cupPage = 1;
const CUP_PAGE_SIZE = 10;

export async function renderCouponsAndPromos(container, ui) {
  const coupons = API.getCoupons();
  const promos = API.getPromotions();
  const categories = API.getCategories();
  const { data: products } = await API.adminGetProducts();

  const totalCupPages = Math.max(1, Math.ceil(coupons.length / CUP_PAGE_SIZE));
  if (cupPage > totalCupPages) cupPage = totalCupPages;
  const pageCoupons = coupons.slice((cupPage - 1) * CUP_PAGE_SIZE, cupPage * CUP_PAGE_SIZE);

  container.innerHTML = `
    <div class="subtabs-row">
      <button type="button" class="subtab-btn ${cupTab === 'cupons' ? 'active' : ''}" data-ctab="cupons">
        <i class="fa-solid fa-ticket"></i> Cupons de Desconto (${coupons.length})
      </button>
      <button type="button" class="subtab-btn ${cupTab === 'promos' ? 'active' : ''}" data-ctab="promos">
        <i class="fa-solid fa-percent"></i> Promoções por Categoria / Produto (${promos.length})
      </button>
    </div>

    ${cupTab === 'cupons'
      ? `
        <div class="section-toolbar">
          <p style="font-size:13px; color:var(--muted);">Crie cupons em %, valor fixo (R$) ou Frete Grátis. Eles funcionam na hora no checkout da loja.</p>
          <button type="button" class="btn-neon-admin" id="btnNewCoupon"><i class="fa-solid fa-plus"></i> Criar Cupom</button>
        </div>

        <div class="stack-list">
          ${pageCoupons.length
            ? pageCoupons
                .map(c => {
                  const typeLabel =
                    c.type === 'free_shipping'
                      ? 'Frete Grátis'
                      : c.type === 'fixed'
                        ? `${formatBRL(c.value)} OFF`
                        : `${c.value}% OFF`;
                  return `
                    <article class="row-card">
                      <div class="row-card-head">
                        <div>
                          <strong style="font-family:monospace; font-size:16px; background:#000; color:var(--neon); padding:4px 10px; border-radius:6px;">${ui.esc(c.code)}</strong>
                          <span class="pill-badge pill-cat" style="margin-left:8px;">${typeLabel}</span>
                          <span class="pill-badge ${c.active ? 'pill-active' : 'pill-hidden'}" style="margin-left:4px;">${c.active ? 'Ativo' : 'Inativo'}</span>
                        </div>
                        <div style="display:flex; gap:6px; flex-wrap:wrap;">
                          <button type="button" class="btn-outline-admin" data-edit-cup="${c.id}"><i class="fa-solid fa-pen"></i> Editar</button>
                          <button type="button" class="btn-outline-admin" data-tog-cup="${c.id}">${c.active ? 'Desativar' : 'Ativar'}</button>
                          <button type="button" class="btn-danger-admin" data-del-cup="${c.id}" aria-label="Excluir cupom"><i class="fa-solid fa-trash"></i></button>
                        </div>
                      </div>
                      <div style="font-size:13px; color:var(--muted); display:flex; gap:14px; flex-wrap:wrap;">
                        <span>Usados: <strong>${c.usedCount || 0}${c.maxUses ? ` / ${c.maxUses}` : ' (ilimitado)'}</strong></span>
                        <span>Mínimo: <strong>${c.minOrder ? formatBRL(c.minOrder) : 'Sem mínimo'}</strong></span>
                        <span>Por cliente: <strong>${c.maxPerCustomer || 'Ilimitado'}</strong></span>
                        <span>Validade: <strong>${c.startDate || 'Hoje'} até ${c.endDate || 'Indeterminado'}</strong></span>
                      </div>
                    </article>
                  `;
                })
                .join('')
            : ui.emptyState({ icon: 'fa-ticket', title: 'Nenhum cupom cadastrado', text: 'Crie cupons de desconto em %, valor fixo ou frete grátis para aumentar suas vendas.', ctaLabel: 'Criar primeiro cupom', ctaId: 'btnEmptyNewCoupon' })}
        </div>
        <div id="cupPaginationMount"></div>
      `
      : `
        <div class="section-toolbar">
          <p style="font-size:13px; color:var(--muted);">Aplique descontos automáticos por campeonato/categoria ou produto. O preço antigo aparece riscado na vitrine.</p>
          <button type="button" class="btn-neon-admin" id="btnNewPromo"><i class="fa-solid fa-plus"></i> Nova Promoção</button>
        </div>

        <div class="stack-list">
          ${promos
            .map(pr => {
              const targetName =
                pr.targetType === 'product'
                  ? products.find(p => p.id === pr.targetId)?.name || pr.targetId
                  : categories.find(c => c.id === pr.targetId)?.label || pr.targetId;
              return `
                <article class="row-card">
                  <div class="row-card-head">
                    <div>
                      <strong style="font-size:15px;">${ui.esc(pr.title)}</strong>
                      <span class="pill-badge pill-cat" style="margin-left:6px;">-${pr.discountPercent}% OFF</span>
                      <span class="pill-badge ${pr.active ? 'pill-active' : 'pill-hidden'}" style="margin-left:4px;">${pr.active ? 'Ativa na vitrine' : 'Pausada'}</span>
                    </div>
                    <div style="display:flex; gap:6px;">
                      <button type="button" class="btn-outline-admin" data-tog-promo="${pr.id}">${pr.active ? 'Pausar' : 'Ativar'}</button>
                      <button type="button" class="btn-danger-admin" data-del-promo="${pr.id}"><i class="fa-solid fa-trash"></i></button>
                    </div>
                  </div>
                  <div style="font-size:12px; color:var(--muted);">
                    Alvo (${pr.targetType === 'product' ? 'Produto' : 'Categoria/Liga'}): <strong>${ui.esc(targetName)}</strong> •
                    Período: <strong>${pr.startDate || 'Imediato'} até ${pr.endDate || 'Sem fim'}</strong>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      `}
  `;

  container.querySelectorAll('[data-ctab]').forEach(b => {
    b.addEventListener('click', () => {
      cupTab = b.getAttribute('data-ctab');
      renderCouponsAndPromos(container, ui);
    });
  });

  ui.renderPagination(container.querySelector('#cupPaginationMount'), {
    total: coupons.length,
    page: cupPage,
    pageSize: CUP_PAGE_SIZE,
    label: 'cupons',
    onPage: (next) => { cupPage = next; renderCouponsAndPromos(container, ui); }
  });

  container.querySelector('#btnEmptyNewCoupon')?.addEventListener('click', () => openCouponModal(null, container, ui));
  container.querySelector('#btnNewCoupon')?.addEventListener('click', () => openCouponModal(null, container, ui));
  container.querySelectorAll('[data-edit-cup]').forEach(b => {
    b.addEventListener('click', () => {
      const c = coupons.find(x => x.id === b.getAttribute('data-edit-cup'));
      if (c) openCouponModal(c, container, ui);
    });
  });
  container.querySelectorAll('[data-tog-cup]').forEach(b => {
    b.addEventListener('click', () => {
      API.toggleCoupon(b.getAttribute('data-tog-cup'));
      ui.toast('Status do cupom atualizado!');
      renderCouponsAndPromos(container, ui);
    });
  });
  container.querySelectorAll('[data-del-cup]').forEach(b => {
    b.addEventListener('click', () => {
      if (!confirm('Excluir este cupom?')) return;
      API.deleteCoupon(b.getAttribute('data-del-cup'));
      ui.toast('Cupom excluído.');
      renderCouponsAndPromos(container, ui);
    });
  });

  container.querySelector('#btnNewPromo')?.addEventListener('click', () => openPromoModal(categories, products, container, ui));
  container.querySelectorAll('[data-tog-promo]').forEach(b => {
    b.addEventListener('click', () => {
      API.togglePromotion(b.getAttribute('data-tog-promo'));
      ui.toast('Promoção atualizada na vitrine!');
      renderCouponsAndPromos(container, ui);
    });
  });
  container.querySelectorAll('[data-del-promo]').forEach(b => {
    b.addEventListener('click', () => {
      if (!confirm('Excluir esta promoção?')) return;
      API.deletePromotion(b.getAttribute('data-del-promo'));
      ui.toast('Promoção excluída.');
      renderCouponsAndPromos(container, ui);
    });
  });
}

function openCouponModal(coupon, parentContainer, ui) {
  const isEdit = Boolean(coupon);
  const html = `
    <form id="couponForm">
      <div class="form-grid-2">
        <div class="field-group">
          <label>Código do Cupom *</label>
          <input type="text" id="cCode" class="field-input" style="text-transform:uppercase;" placeholder="EX: BEMVINDO10" value="${ui.esc(isEdit ? coupon.code : '')}" required>
        </div>
        <div class="field-group">
          <label>Tipo de Desconto *</label>
          <select id="cType" class="field-input">
            <option value="percent" ${isEdit && coupon.type === 'percent' ? 'selected' : ''}>Percentual (%)</option>
            <option value="fixed" ${isEdit && coupon.type === 'fixed' ? 'selected' : ''}>Valor Fixo (R$)</option>
            <option value="free_shipping" ${isEdit && coupon.type === 'free_shipping' ? 'selected' : ''}>Frete Grátis</option>
          </select>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="field-group">
          <label>Valor (% ou R$)</label>
          <input type="number" id="cVal" class="field-input" step="0.01" min="0" value="${isEdit ? coupon.value : 10}">
        </div>
        <div class="field-group">
          <label>Pedido Mínimo (R$)</label>
          <input type="number" id="cMin" class="field-input" step="0.01" min="0" value="${isEdit ? coupon.minOrder : 0}">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="field-group">
          <label>Data Início</label>
          <input type="date" id="cStart" class="field-input" value="${ui.esc(isEdit ? coupon.startDate : '')}">
        </div>
        <div class="field-group">
          <label>Data Fim</label>
          <input type="date" id="cEnd" class="field-input" value="${ui.esc(isEdit ? coupon.endDate : '')}">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="field-group">
          <label>Limite Total de Usos (0 = ilimitado)</label>
          <input type="number" id="cMaxUses" class="field-input" min="0" value="${isEdit ? coupon.maxUses : 0}">
        </div>
        <div class="field-group">
          <label>Limite por Cliente (0 = ilimitado)</label>
          <input type="number" id="cMaxCust" class="field-input" min="0" value="${isEdit ? coupon.maxPerCustomer : 1}">
        </div>
      </div>
      <label class="toggle-pill-check" style="margin-bottom:14px;">
        <input type="checkbox" id="cActive" ${isEdit ? (coupon.active ? 'checked' : '') : 'checked'}> Cupom ativo
      </label>
      <div class="modal-sticky-footer">
        <button type="button" class="btn-outline-admin" data-close-modal>Cancelar</button>
        <button type="submit" class="btn-primary-admin">Salvar Cupom</button>
      </div>
    </form>
  `;

  ui.openModal(isEdit ? `Editar Cupom ${coupon.code}` : 'Criar Novo Cupom', html, (body) => {
    body.querySelector('#couponForm').addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        API.saveCoupon(
          {
            code: body.querySelector('#cCode').value,
            type: body.querySelector('#cType').value,
            value: body.querySelector('#cVal').value,
            minOrder: body.querySelector('#cMin').value,
            startDate: body.querySelector('#cStart').value,
            endDate: body.querySelector('#cEnd').value,
            maxUses: body.querySelector('#cMaxUses').value,
            maxPerCustomer: body.querySelector('#cMaxCust').value,
            active: body.querySelector('#cActive').checked
          },
          isEdit ? coupon.id : null
        );
        ui.closeModal();
        ui.toast('Cupom salvo com sucesso!');
        renderCouponsAndPromos(parentContainer, ui);
      } catch (err) {
        ui.toast(err.message);
      }
    });
  });
}

function openPromoModal(categories, products, parentContainer, ui) {
  const html = `
    <form id="promoForm">
      <div class="field-group">
        <label>Nome da Promoção *</label>
        <input type="text" id="prTitle" class="field-input" placeholder="Ex: Premier League com 15% OFF até domingo" required>
      </div>
      <div class="form-grid-2">
        <div class="field-group">
          <label>Aplicar em</label>
          <select id="prType" class="field-input">
            <option value="category">Categoria / Campeonato</option>
            <option value="product">Produto específico</option>
          </select>
        </div>
        <div class="field-group">
          <label>Desconto (%)</label>
          <input type="number" id="prPct" class="field-input" min="1" max="90" value="15" required>
        </div>
      </div>
      <div class="field-group">
        <label>Escolha o Alvo *</label>
        <select id="prTarget" class="field-input" required></select>
      </div>
      <div class="form-grid-2">
        <div class="field-group"><label>Início</label><input type="date" id="prStart" class="field-input"></div>
        <div class="field-group"><label>Fim</label><input type="date" id="prEnd" class="field-input"></div>
      </div>
      <div class="modal-sticky-footer">
        <button type="button" class="btn-outline-admin" data-close-modal>Cancelar</button>
        <button type="submit" class="btn-primary-admin">Ativar Promoção</button>
      </div>
    </form>
  `;

  ui.openModal('Nova Promoção', html, (body) => {
    const typeSel = body.querySelector('#prType');
    const targetSel = body.querySelector('#prTarget');
    const fillTargets = () => {
      targetSel.innerHTML =
        typeSel.value === 'product'
          ? products.map(p => `<option value="${p.id}">${ui.esc(p.name)}</option>`).join('')
          : categories.map(c => `<option value="${c.id}">${ui.esc(c.label)}</option>`).join('');
    };
    fillTargets();
    typeSel.addEventListener('change', fillTargets);

    body.querySelector('#promoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      API.savePromotion({
        title: body.querySelector('#prTitle').value,
        targetType: typeSel.value,
        targetId: targetSel.value,
        discountPercent: body.querySelector('#prPct').value,
        startDate: body.querySelector('#prStart').value,
        endDate: body.querySelector('#prEnd').value,
        active: true
      });
      ui.closeModal();
      ui.toast('Promoção criada e aplicada na vitrine!');
      renderCouponsAndPromos(parentContainer, ui);
    });
  });
}

// ========================================================
// MÓDULO 2: BANNERS, FAIXA TOPO, DESTAQUES E SEÇÕES DA HOME
// ========================================================
export async function renderVitrineSection(container, ui) {
  const [settings, { data: products }] = await Promise.all([API.getSettings(), API.adminGetProducts()]);
  const banners = API.getBanners();
  const featured = products
    .filter(p => p.featured)
    .sort((a, b) => (a.featuredOrder || 999) - (b.featuredOrder || 999));

  container.innerHTML = `
    <!-- Faixa do Topo + Seções Ligáveis -->
    <div class="grid-2">
      <form id="topBarForm" class="admin-card">
        <h3>Faixa de Aviso do Topo</h3>
        <p class="card-desc">Edite o texto e as cores da barra superior da loja.</p>
        <div class="field-group">
          <label>Texto da Faixa</label>
          <input type="text" id="vNoticeText" class="field-input" value="${ui.esc(settings.noticeBar)}">
        </div>
        <div class="form-grid-2">
          <div class="field-group">
            <label>Cor de Fundo</label>
            <input type="color" id="vNoticeBg" class="field-input" style="height:44px; padding:4px;" value="${ui.esc(settings.noticeBgColor || '#000000')}">
          </div>
          <div class="field-group">
            <label>Cor do Texto</label>
            <input type="color" id="vNoticeFg" class="field-input" style="height:44px; padding:4px;" value="${ui.esc(settings.noticeTextColor || '#ffffff')}">
          </div>
        </div>
        <button type="submit" class="btn-primary-admin">Salvar Faixa do Topo</button>
      </form>

      <form id="sectionsToggleForm" class="admin-card">
        <h3>Seções da Página Inicial</h3>
        <p class="card-desc">Ligue ou desligue blocos da página inicial sem mexer em código.</p>
        <div class="stack-list" style="margin-bottom:16px;">
          <label class="toggle-pill-check"><input type="checkbox" id="secLanc" ${settings.sections?.lancamentos !== false ? 'checked' : ''}> Exibir Lançamentos / Vitrine</label>
          <label class="toggle-pill-check"><input type="checkbox" id="secTimes" ${settings.sections?.comprePorTime !== false ? 'checked' : ''}> Exibir Compre por Time</label>
          <label class="toggle-pill-check"><input type="checkbox" id="secCats" ${settings.sections?.categorias !== false ? 'checked' : ''}> Exibir Compre por Categoria</label>
          <label class="toggle-pill-check"><input type="checkbox" id="secLigas" ${settings.sections?.ligas !== false ? 'checked' : ''}> Exibir Ligas &amp; Campeonatos</label>
        </div>
        <button type="submit" class="btn-primary-admin">Salvar Seções da Home</button>
      </form>
    </div>

    <!-- Banners da Home -->
    <div class="admin-card">
      <div class="row-card-head">
        <div>
          <h3>Banners Principais da Home</h3>
          <p class="card-desc" style="margin-bottom:0;">Adicione banners com imagem, título, link, ordem e status.</p>
        </div>
        <button type="button" class="btn-neon-admin" id="btnAddBanner"><i class="fa-solid fa-plus"></i> Adicionar Banner</button>
      </div>
      <div class="stack-list">
        ${banners
          .map(
            (b, i) => `
          <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap; padding:12px; border:1px solid var(--border); border-radius:10px; background:${b.active ? '#fff' : '#f8fafc'};">
            <img src="${resolveAssetPath(b.image, 1)}" alt="" style="width:96px; height:60px; object-fit:cover; border-radius:6px;" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
            <div style="flex:1; min-width:180px;">
              <strong>#${i + 1} — ${ui.esc(b.titleLine1)} ${ui.esc(b.titleLine2)}</strong>
              <span class="pill-badge ${b.active ? 'pill-active' : 'pill-hidden'}" style="margin-left:6px;">${b.active ? 'Ativo' : 'Inativo'}</span>
              <div style="font-size:12px; color:var(--muted);">${ui.esc(b.subtitle)}</div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn-outline-admin" data-ban-up="${b.id}" title="Subir">↑</button>
              <button type="button" class="btn-outline-admin" data-ban-dn="${b.id}" title="Descer">↓</button>
              <button type="button" class="btn-outline-admin" data-ban-edit="${b.id}">Editar</button>
              <button type="button" class="btn-outline-admin" data-ban-tog="${b.id}">${b.active ? 'Desativar' : 'Ativar'}</button>
              <button type="button" class="btn-danger-admin" data-ban-del="${b.id}"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <!-- Ordem dos Produtos em Destaque -->
    <div class="admin-card">
      <h3>Ordem dos Produtos em Destaque na Home</h3>
      <p class="card-desc">Use as setas para definir quais camisas aparecem primeiro na vitrine.</p>
      <div class="stack-list">
        ${featured
          .map(
            (p, i) => `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; background:#f8fafc; border-radius:8px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span class="pill-badge pill-cat">#${i + 1}</span>
              <img src="${resolveAssetPath(p.images?.[0], 1)}" alt="" style="width:36px; height:40px; object-fit:cover; border-radius:4px;" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
              <strong style="font-size:13px;">${ui.esc(p.name)}</strong>
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn-outline-admin" data-feat-up="${p.id}">↑ Subir</button>
              <button type="button" class="btn-outline-admin" data-feat-dn="${p.id}">↓ Descer</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  container.querySelector('#topBarForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await API.adminSaveSettings({
      noticeBar: container.querySelector('#vNoticeText').value,
      noticeBgColor: container.querySelector('#vNoticeBg').value,
      noticeTextColor: container.querySelector('#vNoticeFg').value
    });
    ui.toast('Faixa do topo atualizada na loja!');
  });

  container.querySelector('#sectionsToggleForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await API.adminSaveSettings({
      sections: {
        lancamentos: container.querySelector('#secLanc').checked,
        comprePorTime: container.querySelector('#secTimes').checked,
        categorias: container.querySelector('#secCats').checked,
        ligas: container.querySelector('#secLigas').checked
      }
    });
    ui.toast('Seções da home atualizadas!');
  });

  container.querySelector('#btnAddBanner')?.addEventListener('click', () => openBannerModal(null, container, ui));
  container.querySelectorAll('[data-ban-edit]').forEach(b => {
    b.addEventListener('click', () => openBannerModal(banners.find(x => x.id === b.getAttribute('data-ban-edit')), container, ui));
  });
  container.querySelectorAll('[data-ban-up]').forEach(b => b.addEventListener('click', () => { API.moveBanner(b.getAttribute('data-ban-up'), -1); renderVitrineSection(container, ui); }));
  container.querySelectorAll('[data-ban-dn]').forEach(b => b.addEventListener('click', () => { API.moveBanner(b.getAttribute('data-ban-dn'), 1); renderVitrineSection(container, ui); }));
  container.querySelectorAll('[data-ban-tog]').forEach(b => b.addEventListener('click', () => { API.toggleBanner(b.getAttribute('data-ban-tog')); ui.toast('Banner atualizado!'); renderVitrineSection(container, ui); }));
  container.querySelectorAll('[data-ban-del]').forEach(b => b.addEventListener('click', () => { if (confirm('Excluir banner?')) { API.deleteBanner(b.getAttribute('data-ban-del')); renderVitrineSection(container, ui); } }));

  container.querySelectorAll('[data-feat-up]').forEach(b => b.addEventListener('click', () => { API.moveFeaturedProduct(b.getAttribute('data-feat-up'), -1); ui.toast('Ordem atualizada!'); renderVitrineSection(container, ui); }));
  container.querySelectorAll('[data-feat-dn]').forEach(b => b.addEventListener('click', () => { API.moveFeaturedProduct(b.getAttribute('data-feat-dn'), 1); ui.toast('Ordem atualizada!'); renderVitrineSection(container, ui); }));
}

function openBannerModal(banner, parentContainer, ui) {
  const isEdit = Boolean(banner);
  const categories = API.getCategories();
  let bannerImg = isEdit ? banner.image : '';

  const html = `
    <form id="bannerForm">
      <div class="field-group"><label>Selo Superior</label><input type="text" id="bBadge" class="field-input" value="${ui.esc(isEdit ? banner.badge : 'DEX IMPORTS OFICIAL')}"></div>
      <div class="form-grid-2">
        <div class="field-group"><label>Título Linha 1 *</label><input type="text" id="bT1" class="field-input" value="${ui.esc(isEdit ? banner.titleLine1 : '')}" required></div>
        <div class="field-group"><label>Destaque Neon (Linha 2)</label><input type="text" id="bT2" class="field-input" value="${ui.esc(isEdit ? banner.titleLine2 : '')}"></div>
      </div>
      <div class="field-group"><label>Texto / Subtítulo</label><textarea id="bSub" class="field-input" rows="2">${ui.esc(isEdit ? banner.subtitle : '')}</textarea></div>
      <div class="form-grid-2">
        <div class="field-group"><label>Texto do Botão</label><input type="text" id="bCta" class="field-input" value="${ui.esc(isEdit ? banner.ctaText : 'Ver Ofertas')}"></div>
        <div class="field-group">
          <label>Filtro / Destino ao clicar</label>
          <select id="bFilter" class="field-input">
            <option value="todos">Todos os Mantos</option>
            ${categories.map(c => `<option value="${c.id}" ${isEdit && banner.filterTarget === c.id ? 'selected' : ''}>${ui.esc(c.label)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="field-group">
        <label>Imagem do Banner</label>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
          <input type="file" id="bFile" accept="image/*" style="display:none;">
          <button type="button" class="btn-neon-admin" id="btnPickBannerImg"><i class="fa-solid fa-camera"></i> Enviar imagem</button>
          <input type="url" id="bImgUrl" class="field-input" style="flex:1;" placeholder="Ou cole URL..." value="${ui.esc(bannerImg)}">
        </div>
      </div>
      <div class="modal-sticky-footer">
        <button type="button" class="btn-outline-admin" data-close-modal>Cancelar</button>
        <button type="submit" class="btn-primary-admin">Salvar Banner</button>
      </div>
    </form>
  `;

  ui.openModal(isEdit ? 'Editar Banner' : 'Novo Banner da Home', html, (body) => {
    const fInp = body.querySelector('#bFile');
    body.querySelector('#btnPickBannerImg').addEventListener('click', () => fInp.click());
    fInp.addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      bannerImg = await API.adminUploadImage(f);
      body.querySelector('#bImgUrl').value = bannerImg;
      ui.toast('Imagem carregada!');
    });

    body.querySelector('#bannerForm').addEventListener('submit', (e) => {
      e.preventDefault();
      API.saveBanner(
        {
          badge: body.querySelector('#bBadge').value,
          titleLine1: body.querySelector('#bT1').value,
          titleLine2: body.querySelector('#bT2').value,
          subtitle: body.querySelector('#bSub').value,
          ctaText: body.querySelector('#bCta').value,
          filterTarget: body.querySelector('#bFilter').value,
          image: body.querySelector('#bImgUrl').value.trim() || bannerImg
        },
        isEdit ? banner.id : null
      );
      ui.closeModal();
      ui.toast('Banner salvo!');
      renderVitrineSection(parentContainer, ui);
    });
  });
}

// ========================================================
// MÓDULO 3: CATEGORIAS / CAMPEONATOS & TIMES COM FOTO
// ========================================================
export function renderCategoriesAndTeams(container, ui) {
  const categories = API.getCategories();
  const teams = API.getTeams();

  container.innerHTML = `
    <div class="grid-2">
      <!-- Categorias / Campeonatos -->
      <div class="admin-card">
        <div class="row-card-head">
          <div>
            <h3>Categorias &amp; Campeonatos</h3>
            <p class="card-desc" style="margin-bottom:0;">Cada categoria tem foto própria na vitrine.</p>
          </div>
          <button type="button" class="btn-neon-admin" id="btnNewCat"><i class="fa-solid fa-plus"></i> Nova</button>
        </div>
        <div class="stack-list">
          ${categories
            .map(
              c => `
            <div style="display:flex; align-items:center; gap:10px; padding:9px; border:1px solid var(--border); border-radius:8px;">
              <img src="${resolveAssetPath(c.image, 1)}" alt="" style="width:48px; height:48px; object-fit:cover; border-radius:6px;" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
              <div style="flex:1; min-width:0;">
                <strong style="font-size:13px;">${ui.esc(c.label)}</strong>
                <div style="font-size:11px; color:var(--muted);">${c.type === 'league' ? 'Campeonato / Liga' : 'Coleção / Categoria'}</div>
              </div>
              <button type="button" class="btn-outline-admin" data-edit-cat="${c.id}">Editar</button>
              <button type="button" class="btn-danger-admin" data-del-cat="${c.id}"><i class="fa-solid fa-trash"></i></button>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <!-- Times -->
      <div class="admin-card">
        <div class="row-card-head">
          <div>
            <h3>Times / Clubes &amp; Seleções</h3>
            <p class="card-desc" style="margin-bottom:0;">Escudos exibidos na seção "Compre por Time".</p>
          </div>
          <button type="button" class="btn-neon-admin" id="btnNewTeam"><i class="fa-solid fa-plus"></i> Novo Time</button>
        </div>
        <div class="stack-list">
          ${teams
            .map(
              t => `
            <div style="display:flex; align-items:center; gap:10px; padding:9px; border:1px solid var(--border); border-radius:8px;">
              <img src="${resolveAssetPath(t.shield, 1)}" alt="" style="width:42px; height:42px; object-fit:contain; border-radius:50%; background:#f8fafc; padding:4px; border:1px solid var(--border);" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
              <div style="flex:1; min-width:0;">
                <strong style="font-size:13px;">${ui.esc(t.name)}</strong>
                <div style="font-size:11px; color:var(--muted);">Aba: ${ui.esc(t.league)}</div>
              </div>
              <button type="button" class="btn-outline-admin" data-edit-team="${t.id}">Editar</button>
              <button type="button" class="btn-danger-admin" data-del-team="${t.id}"><i class="fa-solid fa-trash"></i></button>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;

  container.querySelector('#btnNewCat')?.addEventListener('click', () => openCatModal(null, container, ui));
  container.querySelectorAll('[data-edit-cat]').forEach(b => b.addEventListener('click', () => openCatModal(categories.find(c => c.id === b.getAttribute('data-edit-cat')), container, ui)));
  container.querySelectorAll('[data-del-cat]').forEach(b => b.addEventListener('click', () => { if (confirm('Excluir categoria?')) { API.deleteCategory(b.getAttribute('data-del-cat')); ui.toast('Categoria excluída.'); renderCategoriesAndTeams(container, ui); } }));

  container.querySelector('#btnNewTeam')?.addEventListener('click', () => openTeamModal(null, container, ui));
  container.querySelectorAll('[data-edit-team]').forEach(b => b.addEventListener('click', () => openTeamModal(teams.find(t => t.id === b.getAttribute('data-edit-team')), container, ui)));
  container.querySelectorAll('[data-del-team]').forEach(b => b.addEventListener('click', () => { if (confirm('Excluir time?')) { API.deleteTeam(b.getAttribute('data-del-team')); ui.toast('Time excluído.'); renderCategoriesAndTeams(container, ui); } }));
}

function openCatModal(cat, parentContainer, ui) {
  const isEdit = Boolean(cat);
  const html = `
    <form id="catForm">
      <div class="field-group"><label>Nome da Categoria / Campeonato *</label><input type="text" id="catLabel" class="field-input" value="${ui.esc(isEdit ? cat.label : '')}" required></div>
      <div class="field-group">
        <label>Onde destacar na Home</label>
        <select id="catType" class="field-input">
          <option value="league" ${isEdit && cat.type === 'league' ? 'selected' : ''}>Ligas &amp; Campeonatos</option>
          <option value="category" ${isEdit && cat.type === 'category' ? 'selected' : ''}>Compre por Categoria</option>
        </select>
      </div>
      <div class="field-group">
        <label>Foto da Categoria</label>
        <div style="display:flex; gap:8px;">
          <input type="file" id="catFile" accept="image/*" style="display:none;">
          <button type="button" class="btn-neon-admin" id="btnPickCatImg"><i class="fa-solid fa-camera"></i> Enviar foto</button>
          <input type="text" id="catImg" class="field-input" placeholder="Ou URL..." value="${ui.esc(isEdit ? cat.image : '')}">
        </div>
      </div>
      <div class="modal-sticky-footer">
        <button type="button" class="btn-outline-admin" data-close-modal>Cancelar</button>
        <button type="submit" class="btn-primary-admin">Salvar Categoria</button>
      </div>
    </form>
  `;
  ui.openModal(isEdit ? 'Editar Categoria' : 'Nova Categoria / Campeonato', html, (body) => {
    const f = body.querySelector('#catFile');
    body.querySelector('#btnPickCatImg').addEventListener('click', () => f.click());
    f.addEventListener('change', async (e) => {
      if (e.target.files?.[0]) body.querySelector('#catImg').value = await API.adminUploadImage(e.target.files[0]);
    });
    body.querySelector('#catForm').addEventListener('submit', (e) => {
      e.preventDefault();
      API.saveCategory({ label: body.querySelector('#catLabel').value, type: body.querySelector('#catType').value, image: body.querySelector('#catImg').value }, isEdit ? cat.id : null);
      ui.closeModal();
      ui.toast('Categoria salva!');
      renderCategoriesAndTeams(parentContainer, ui);
    });
  });
}

function openTeamModal(team, parentContainer, ui) {
  const isEdit = Boolean(team);
  const html = `
    <form id="teamForm">
      <div class="field-group"><label>Nome do Time *</label><input type="text" id="tName" class="field-input" value="${ui.esc(isEdit ? team.name : '')}" required></div>
      <div class="field-group">
        <label>Aba de Liga</label>
        <select id="tLeague" class="field-input">
          <option value="brasileirao" ${isEdit && team.league === 'brasileirao' ? 'selected' : ''}>Brasileirão Série A</option>
          <option value="premier" ${isEdit && team.league === 'premier' ? 'selected' : ''}>Grandes Europeus</option>
          <option value="selecoes" ${isEdit && team.league === 'selecoes' ? 'selected' : ''}>Seleções Mundiais</option>
        </select>
      </div>
      <div class="field-group">
        <label>Foto / Escudo do Time</label>
        <div style="display:flex; gap:8px;">
          <input type="file" id="tFile" accept="image/*" style="display:none;">
          <button type="button" class="btn-neon-admin" id="btnPickTeamImg"><i class="fa-solid fa-camera"></i> Enviar foto</button>
          <input type="text" id="tShield" class="field-input" placeholder="Ou URL..." value="${ui.esc(isEdit ? team.shield : '')}">
        </div>
      </div>
      <div class="modal-sticky-footer">
        <button type="button" class="btn-outline-admin" data-close-modal>Cancelar</button>
        <button type="submit" class="btn-primary-admin">Salvar Time</button>
      </div>
    </form>
  `;
  ui.openModal(isEdit ? 'Editar Time' : 'Adicionar Time', html, (body) => {
    const f = body.querySelector('#tFile');
    body.querySelector('#btnPickTeamImg').addEventListener('click', () => f.click());
    f.addEventListener('change', async (e) => {
      if (e.target.files?.[0]) body.querySelector('#tShield').value = await API.adminUploadImage(e.target.files[0]);
    });
    body.querySelector('#teamForm').addEventListener('submit', (e) => {
      e.preventDefault();
      API.saveTeam({ name: body.querySelector('#tName').value, league: body.querySelector('#tLeague').value, shield: body.querySelector('#tShield').value }, isEdit ? team.id : null);
      ui.closeModal();
      ui.toast('Time salvo!');
      renderCategoriesAndTeams(parentContainer, ui);
    });
  });
}
