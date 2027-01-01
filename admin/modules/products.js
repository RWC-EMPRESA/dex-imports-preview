import { CONFIG } from '../../js/config.js';
import { API, formatBRL, resolveAssetPath, getEffectiveProductPricing } from '../../js/api.js';

let searchTerm = '';
let statusFilter = 'todos';
let prodPage = 1;
const PROD_PAGE_SIZE = 10;

// ========================================================
// MÓDULO PRODUTOS (MULTI-CATEGORIA + SEO + CSV IMPORT/EXPORT)
// ========================================================
export async function renderProductsSection(container, ui) {
  const { data: products } = await API.adminGetProducts();
  const categories = API.getCategories();
  const promos = API.getPromotions();

  const filtered = products.filter(p => {
    if (statusFilter === 'ativos' && p.active === false) return false;
    if (statusFilter === 'ocultos' && p.active !== false) return false;
    if (searchTerm) {
      const t = searchTerm.toLowerCase();
      return (
        (p.name || '').toLowerCase().includes(t) ||
        (p.categories || []).join(' ').toLowerCase().includes(t)
      );
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PROD_PAGE_SIZE));
  if (prodPage > totalPages) prodPage = totalPages;
  const pageItems = filtered.slice((prodPage - 1) * PROD_PAGE_SIZE, prodPage * PROD_PAGE_SIZE);

  container.innerHTML = `
    <div class="section-toolbar">
      <div class="toolbar-filters">
        <input type="text" id="prodSearchInput" class="field-input" placeholder="Buscar camisa ou categoria..." value="${ui.esc(searchTerm)}">
        <select id="prodStatusSelect" class="field-input" style="max-width:170px;">
          <option value="todos" ${statusFilter === 'todos' ? 'selected' : ''}>Todos (${products.length})</option>
          <option value="ativos" ${statusFilter === 'ativos' ? 'selected' : ''}>Somente ativos</option>
          <option value="ocultos" ${statusFilter === 'ocultos' ? 'selected' : ''}>Somente ocultos</option>
        </select>
      </div>
      <div class="toolbar-actions">
        <button type="button" class="btn-outline-admin" id="btnExportProductsCsv" title="Baixar backup CSV">
          <i class="fa-solid fa-file-export"></i> Exportar CSV
        </button>
        <button type="button" class="btn-outline-admin" id="btnImportProductsCsv" title="Importar planilha CSV">
          <i class="fa-solid fa-file-import"></i> Importar CSV
        </button>
        <input type="file" id="csvFileInput" accept=".csv,text/csv" style="display:none;">
        <button type="button" class="btn-neon-admin" id="btnNewProduct">
          <i class="fa-solid fa-plus"></i> Adicionar produto
        </button>
      </div>
    </div>

    <div class="products-admin-grid">
      ${pageItems.length
        ? pageItems
            .map(p => {
              const isHidden = p.active === false;
              const eff = getEffectiveProductPricing(p, promos);
              const cats = (p.categories || [p.category]).map(
                cid => categories.find(c => c.id === cid)?.label || cid
              );
              return `
                <article class="product-admin-card ${isHidden ? 'is-hidden' : ''}">
                  <img src="${resolveAssetPath(p.images?.[0], 1)}" alt="${ui.esc(p.name)}" class="product-admin-thumb" loading="lazy" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
                  <div class="product-admin-body">
                    <div class="product-admin-badges">
                      <span class="pill-badge ${isHidden ? 'pill-hidden' : 'pill-active'}">${isHidden ? 'Oculto' : 'Ativo'}</span>
                      ${p.isDemoExample ? '<span class="pill-badge pill-featured" title="Produto de exemplo do catálogo inicial — edite ou substitua pelo seu catálogo real">Exemplo — trocar</span>' : ''}
                      ${cats.slice(0, 2).map(c => `<span class="pill-badge pill-cat">${ui.esc(c)}</span>`).join('')}
                      ${p.featured ? '<span class="pill-badge pill-info"><i class="fa-solid fa-star"></i> Destaque</span>' : ''}
                    </div>
                    <h3 class="product-admin-name">${ui.esc(p.name)}</h3>
                    <div class="product-admin-price">
                      <span>${formatBRL(eff.price)}</span>
                      ${eff.originalPrice ? `<span class="old">${formatBRL(eff.originalPrice)}</span>` : ''}
                    </div>
                    <div class="product-admin-sizes">
                      Tamanhos: <strong>${(p.sizes || []).join(', ')}</strong> • ${(p.images || []).length} foto(s)
                    </div>
                    <div class="product-admin-actions">
                      <button type="button" class="btn-outline-admin" data-edit="${p.id}"><i class="fa-solid fa-pen"></i> Editar</button>
                      <button type="button" class="btn-outline-admin" data-toggle="${p.id}">
                        <i class="fa-solid ${isHidden ? 'fa-eye' : 'fa-eye-slash'}"></i> ${isHidden ? 'Mostrar' : 'Ocultar'}
                      </button>
                      <button type="button" class="btn-danger-admin" data-delete="${p.id}"><i class="fa-solid fa-trash"></i> Excluir</button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('')
        : `<div style="grid-column:1/-1;">${ui.emptyState({ icon: 'fa-shirt', title: 'Nenhum produto encontrado', text: 'Tente outro termo de busca ou adicione um novo manto.', ctaLabel: 'Adicionar produto', ctaId: 'btnEmptyAddProd' })}</div>`}
    </div>
    <div id="prodPaginationMount"></div>
  `;

  ui.renderPagination(container.querySelector('#prodPaginationMount'), {
    total: filtered.length,
    page: prodPage,
    pageSize: PROD_PAGE_SIZE,
    label: 'produtos',
    onPage: (next) => { prodPage = next; renderProductsSection(container, ui); }
  });

  container.querySelector('#btnEmptyAddProd')?.addEventListener('click', () => openProductModal(null, container, ui));
  container.querySelector('#prodSearchInput')?.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    prodPage = 1;
    renderProductsSection(container, ui);
  });
  container.querySelector('#prodStatusSelect')?.addEventListener('change', (e) => {
    statusFilter = e.target.value;
    prodPage = 1;
    renderProductsSection(container, ui);
  });
  container.querySelector('#btnNewProduct')?.addEventListener('click', () => openProductModal(null, container, ui));

  container.querySelector('#btnExportProductsCsv')?.addEventListener('click', () => {
    ui.downloadFile(`dex-imports-produtos-${new Date().toISOString().slice(0, 10)}.csv`, API.exportProductsCSV());
    ui.toast('Backup de produtos (CSV) baixado!');
  });

  const csvInput = container.querySelector('#csvFileInput');
  container.querySelector('#btnImportProductsCsv')?.addEventListener('click', () => csvInput?.click());
  csvInput?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = API.importProductsCSV(text);
      ui.toast(`Importação concluída: ${res.added} novos, ${res.updated} atualizados!`);
      await renderProductsSection(container, ui);
      await ui.refreshBadges();
    } catch (err) {
      ui.toast(`Erro ao importar CSV: ${err.message}`);
    }
    e.target.value = '';
  });

  container.querySelectorAll('[data-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = products.find(x => x.id === btn.getAttribute('data-edit'));
      if (p) openProductModal(p, container, ui);
    });
  });

  container.querySelectorAll('[data-toggle]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const updated = await API.adminToggleProduct(btn.getAttribute('data-toggle'));
      ui.toast(updated?.active === false ? 'Produto ocultado da loja.' : 'Produto visível na loja!');
      await renderProductsSection(container, ui);
      await ui.refreshBadges();
    });
  });

  container.querySelectorAll('[data-delete]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const p = products.find(x => x.id === btn.getAttribute('data-delete'));
      if (!confirm(`Excluir "${p?.name || 'produto'}"? Esta ação não pode ser desfeita.`)) return;
      await API.adminDeleteProduct(btn.getAttribute('data-delete'));
      ui.toast('Produto excluído.');
      await renderProductsSection(container, ui);
      await ui.refreshBadges();
    });
  });
}

function openProductModal(product, parentContainer, ui) {
  const isEdit = Boolean(product);
  const categories = API.getCategories();
  let photos = isEdit && Array.isArray(product.images) ? [...product.images] : [];
  const selectedCats = isEdit ? (product.categories || [product.category]) : [categories[0]?.id || 'brasileirao'];
  const selectedSizes = isEdit && Array.isArray(product.sizes) ? product.sizes : ['P', 'M', 'G', 'GG'];
  const stockBySize = (isEdit && product.stockBySize) || {};

  const html = `
    <form id="v2ProductForm">
      <div class="field-group">
        <label>Nome do Produto *</label>
        <input type="text" id="pName" class="field-input" value="${ui.esc(isEdit ? product.name : '')}" required>
      </div>
      <div class="field-group">
        <label>Descrição</label>
        <textarea id="pDesc" class="field-input" rows="3">${ui.esc(isEdit ? product.description : '')}</textarea>
      </div>
      <div class="form-grid-3">
        <div class="field-group">
          <label>Preço (R$) *</label>
          <input type="number" id="pPrice" class="field-input" step="0.01" min="1" value="${isEdit ? product.price : ''}" required>
        </div>
        <div class="field-group">
          <label>Preço Antigo (opc.)</label>
          <input type="number" id="pOrig" class="field-input" step="0.01" min="0" value="${isEdit && product.originalPrice ? product.originalPrice : ''}">
        </div>
        <div class="field-group">
          <label>Etiqueta</label>
          <input type="text" id="pTag" class="field-input" placeholder="Pronta Entrega" value="${ui.esc(isEdit ? product.tag : '')}">
        </div>
      </div>

      <div class="field-group">
        <label>Categorias / Campeonatos (pode escolher mais de uma) *</label>
        <div class="multi-cat-grid">
          ${categories
            .map(
              c => `
            <label class="toggle-pill-check">
              <input type="checkbox" class="p-cat-check" value="${ui.esc(c.id)}" ${selectedCats.includes(c.id) ? 'checked' : ''}>
              ${ui.esc(c.label)}
            </label>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="field-group">
        <label>Tamanhos disponíveis e Estoque por tamanho (0 = Esgotado automático)</label>
        <div class="sizes-editor-grid">
          ${CONFIG.SIZES_PRESET.map(s => {
            const checked = selectedSizes.includes(s);
            const qty = stockBySize[s] !== undefined ? stockBySize[s] : '';
            return `
              <div class="size-stock-box ${checked ? 'checked' : ''}">
                <label class="size-check-label">
                  <input type="checkbox" class="p-size-check" value="${s}" ${checked ? 'checked' : ''}> Tam. ${s}
                </label>
                <input type="number" class="size-stock-input" data-stock-size="${s}" min="0" placeholder="Qtd (opc.)" value="${qty}">
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="field-group">
        <label>Fotos do Produto (envie várias e escolha a foto principal)</label>
        <div class="upload-box">
          <input type="file" id="pPhotoFiles" accept="image/*" multiple style="display:none;">
          <button type="button" class="btn-neon-admin" id="btnPickPhotos"><i class="fa-solid fa-camera"></i> Enviar foto</button>
          <div style="display:flex; gap:8px; margin-top:10px;">
            <input type="url" id="pPhotoUrl" class="field-input" placeholder="Ou cole URL de imagem..." style="padding:8px 10px; font-size:12px;">
            <button type="button" class="btn-outline-admin" id="btnAddUrl">Adicionar URL</button>
          </div>
        </div>
        <div id="pPhotosPreview" class="photos-preview-grid"></div>
      </div>

      <div class="form-grid-2">
        <div class="field-group">
          <label>SEO — Título para Google (opcional)</label>
          <input type="text" id="pSeoTitle" class="field-input" value="${ui.esc(isEdit ? product.seoTitle || '' : '')}">
        </div>
        <div class="field-group">
          <label>SEO — Descrição para Google (opcional)</label>
          <input type="text" id="pSeoDesc" class="field-input" value="${ui.esc(isEdit ? product.seoDescription || '' : '')}">
        </div>
      </div>

      <div style="display:flex; gap:12px; flex-wrap:wrap; margin-bottom:16px;">
        <label class="toggle-pill-check"><input type="checkbox" id="pFeatured" ${isEdit ? (product.featured ? 'checked' : '') : 'checked'}> Destaque na vitrine</label>
        <label class="toggle-pill-check"><input type="checkbox" id="pActive" ${isEdit ? (product.active !== false ? 'checked' : '') : 'checked'}> Visível na loja (ativo)</label>
      </div>

      <div class="modal-sticky-footer">
        <button type="button" class="btn-outline-admin" data-close-modal>Cancelar</button>
        <button type="submit" class="btn-primary-admin"><i class="fa-solid fa-floppy-disk"></i> Salvar produto</button>
      </div>
    </form>
  `;

  ui.openModal(isEdit ? 'Editar Produto' : 'Adicionar Novo Produto', html, (body) => {
    const renderPhotos = () => {
      const grid = body.querySelector('#pPhotosPreview');
      if (!photos.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;font-size:12px;color:var(--muted);text-align:center;">Sem fotos (usará placeholder DEX IMPORTS).</div>';
        return;
      }
      grid.innerHTML = photos
        .map(
          (src, idx) => `
        <div class="photo-preview-item ${idx === 0 ? 'is-main' : ''}">
          <img src="${resolveAssetPath(src, 1)}" alt="" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
          <div class="photo-preview-btns">
            <button type="button" class="btn-set-main" data-main="${idx}">${idx === 0 ? '★ Principal' : 'Usar capa'}</button>
            <button type="button" class="btn-del-photo" data-del="${idx}" aria-label="Remover foto">Remover</button>
          </div>
        </div>
      `
        )
        .join('');
      grid.querySelectorAll('[data-main]').forEach(b => {
        b.addEventListener('click', () => {
          const i = Number(b.getAttribute('data-main'));
          if (i > 0) {
            const [picked] = photos.splice(i, 1);
            photos.unshift(picked);
            renderPhotos();
          }
        });
      });
      grid.querySelectorAll('[data-del]').forEach(b => {
        b.addEventListener('click', () => {
          photos.splice(Number(b.getAttribute('data-del')), 1);
          renderPhotos();
        });
      });
    };

    renderPhotos();

    const fileInput = body.querySelector('#pPhotoFiles');
    body.querySelector('#btnPickPhotos')?.addEventListener('click', () => fileInput.click());
    fileInput?.addEventListener('change', async (e) => {
      for (const f of Array.from(e.target.files || [])) {
        const dataUrl = await API.adminUploadImage(f);
        photos.push(dataUrl);
      }
      renderPhotos();
      e.target.value = '';
    });

    body.querySelector('#btnAddUrl')?.addEventListener('click', () => {
      const inp = body.querySelector('#pPhotoUrl');
      if (inp.value.trim()) {
        photos.push(inp.value.trim());
        inp.value = '';
        renderPhotos();
      }
    });

    body.querySelector('#v2ProductForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const chosenCats = Array.from(body.querySelectorAll('.p-cat-check:checked')).map(c => c.value);
      if (!chosenCats.length) return ui.toast('Selecione pelo menos uma categoria.');

      const sizes = [];
      const sbs = {};
      body.querySelectorAll('.p-size-check:checked').forEach(c => {
        sizes.push(c.value);
        const inp = body.querySelector(`[data-stock-size="${c.value}"]`);
        if (inp && inp.value !== '') sbs[c.value] = Math.max(0, parseInt(inp.value, 10) || 0);
      });
      if (!sizes.length) return ui.toast('Selecione pelo menos um tamanho.');

      await API.adminSaveProduct(
        {
          name: body.querySelector('#pName').value,
          description: body.querySelector('#pDesc').value,
          price: parseFloat(body.querySelector('#pPrice').value),
          originalPrice: body.querySelector('#pOrig').value ? parseFloat(body.querySelector('#pOrig').value) : null,
          tag: body.querySelector('#pTag').value,
          categories: chosenCats,
          category: chosenCats[0],
          sizes,
          stockBySize: sbs,
          images: photos.length ? photos : [CONFIG.PLACEHOLDER_IMAGE],
          seoTitle: body.querySelector('#pSeoTitle').value,
          seoDescription: body.querySelector('#pSeoDesc').value,
          featured: body.querySelector('#pFeatured').checked,
          active: body.querySelector('#pActive').checked
        },
        isEdit ? product.id : null
      );

      ui.closeModal();
      ui.toast(isEdit ? 'Produto atualizado!' : 'Produto cadastrado na vitrine!');
      await renderProductsSection(parentContainer, ui);
      await ui.refreshBadges();
    });
  });
}

// ========================================================
// MÓDULO ESTOQUE (POR TAMANHO, ALERTAS E HISTÓRICO)
// ========================================================
let stockSearch = '';
let stockOnlyAlert = false;

export async function renderStockSection(container, ui) {
  const [{ data: products }, settings] = await Promise.all([API.adminGetProducts(), API.getSettings()]);
  const threshold = Number(settings.lowStockThreshold ?? 3);
  const logs = API.getStockLogs();

  const filtered = products.filter(p => {
    const matchText = !stockSearch || (p.name || '').toLowerCase().includes(stockSearch.toLowerCase()) || (p.team || '').toLowerCase().includes(stockSearch.toLowerCase());
    if (!matchText) return false;
    if (!stockOnlyAlert) return true;
    const sbs = p.stockBySize || {};
    return (p.sizes || []).some(s => sbs[s] !== undefined && Number(sbs[s]) <= threshold);
  });

  container.innerHTML = `
    <div class="admin-card">
      <div class="row-card-head">
        <div>
          <h3>Alerta de Estoque Baixo</h3>
          <p class="card-desc" style="margin-bottom:0;">Tamanhos com 0 unidades ficam automaticamente riscados e bloqueados (Esgotado) na loja.</p>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <label style="font-size:12px; font-weight:800;">Avisar abaixo de:</label>
          <input type="number" id="lowStockThresholdInput" class="field-input" value="${threshold}" min="1" max="50" style="width:76px; padding:7px 10px;">
          <button type="button" class="btn-outline-admin" id="btnSaveLowThreshold">Salvar</button>
        </div>
      </div>
    </div>

    <div class="section-toolbar">
      <div class="toolbar-filters">
        <input type="text" id="stockSearchInput" class="field-input" placeholder="Buscar produto ou time..." value="${ui.esc(stockSearch)}">
        <label class="toggle-pill-check">
          <input type="checkbox" id="stockAlertOnlyCheck" ${stockOnlyAlert ? 'checked' : ''}> Somente estoque baixo / esgotado
        </label>
      </div>
    </div>

    <div class="stack-list" style="margin-bottom: 24px;">
      ${filtered
        .map(p => {
          const sbs = p.stockBySize || {};
          return `
            <div class="row-card">
              <div class="row-card-head">
                <div style="display:flex; align-items:center; gap:10px;">
                  <img src="${resolveAssetPath(p.images?.[0], 1)}" alt="" style="width:44px; height:50px; object-fit:cover; border-radius:6px;" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
                  <div>
                    <strong style="font-size:14px;">${ui.esc(p.name)}</strong>
                    <div style="font-size:11px; color:var(--muted);">Total controlado: ${Object.values(sbs).reduce((a, b) => a + (Number(b) || 0), 0)} un.</div>
                  </div>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${(p.sizes || [])
                  .map(s => {
                    const qty = sbs[s] !== undefined ? Number(sbs[s]) : 0;
                    const cls = qty === 0 ? 'pill-danger' : qty <= threshold ? 'pill-featured' : 'pill-active';
                    return `
                      <div style="border:1px solid var(--border); border-radius:8px; padding:8px 10px; background:#f8fafc; display:flex; align-items:center; gap:8px;">
                        <strong style="font-size:13px;">${ui.esc(s)}</strong>
                        <span class="pill-badge ${cls}">${qty === 0 ? 'ESGOTADO' : `${qty} un.`}</span>
                        <button type="button" class="btn-outline-admin" style="padding:4px 8px;" data-adj-prod="${p.id}" data-adj-size="${s}" data-adj-delta="-1">-</button>
                        <button type="button" class="btn-outline-admin" style="padding:4px 8px;" data-adj-prod="${p.id}" data-adj-size="${s}" data-adj-delta="1">+</button>
                        <button type="button" class="btn-outline-admin" style="padding:4px 8px;" data-adj-custom="${p.id}" data-adj-size="${s}" title="Entrada/saída com motivo">±</button>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          `;
        })
        .join('')}
    </div>

    <div class="admin-card">
      <h3>Histórico de Movimentações (Entradas e Saídas)</h3>
      <p class="card-desc">Últimos ajustes manuais e baixas automáticas de vendas.</p>
      ${logs.length
        ? `<div class="table-scroll">
            <table class="admin-table">
              <thead><tr><th>Data</th><th>Produto</th><th>Tam.</th><th>Mov.</th><th>Saldo</th><th>Motivo</th><th>Usuário</th></tr></thead>
              <tbody>
                ${logs
                  .slice(0, 25)
                  .map(
                    l => `
                  <tr>
                    <td data-label="Data">${new Date(l.createdAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</td>
                    <td data-label="Produto"><strong>${ui.esc(l.productName)}</strong></td>
                    <td data-label="Tam.">${ui.esc(l.size)}</td>
                    <td data-label="Mov."><span class="pill-badge ${l.delta >= 0 ? 'pill-active' : 'pill-danger'}">${l.delta >= 0 ? '+' : ''}${l.delta}</span></td>
                    <td data-label="Saldo">${l.newQty} un.</td>
                    <td data-label="Motivo">${ui.esc(l.reason)}</td>
                    <td data-label="Usuário">${ui.esc(l.user)}</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
        : '<p style="font-size:13px; color:var(--muted);">Nenhuma movimentação registrada ainda. Use os botões + / - acima para testar.</p>'}
    </div>
  `;

  container.querySelector('#btnSaveLowThreshold')?.addEventListener('click', async () => {
    const val = Math.max(1, parseInt(container.querySelector('#lowStockThresholdInput').value, 10) || 3);
    await API.adminSaveSettings({ lowStockThreshold: val });
    ui.toast(`Alerta de estoque baixo atualizado para <= ${val} unidades!`);
    renderStockSection(container, ui);
  });

  container.querySelector('#stockSearchInput')?.addEventListener('input', (e) => {
    stockSearch = e.target.value;
    renderStockSection(container, ui);
  });

  container.querySelector('#stockAlertOnlyCheck')?.addEventListener('change', (e) => {
    stockOnlyAlert = e.target.checked;
    renderStockSection(container, ui);
  });

  container.querySelectorAll('[data-adj-delta]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-adj-prod');
      const size = btn.getAttribute('data-adj-size');
      const delta = Number(btn.getAttribute('data-adj-delta'));
      API.adjustStock(pid, size, delta, delta > 0 ? 'Reposição rápida' : 'Saída rápida');
      ui.toast('Estoque atualizado!');
      renderStockSection(container, ui);
      ui.refreshBadges();
    });
  });

  container.querySelectorAll('[data-adj-custom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-adj-custom');
      const size = btn.getAttribute('data-adj-size');
      const raw = prompt(`Ajuste de estoque (Tam. ${size}): digite +10 para entrada ou -2 para saída:`);
      if (raw === null) return;
      const delta = parseInt(raw, 10);
      if (isNaN(delta) || delta === 0) return ui.toast('Informe um número diferente de zero.');
      const reason = prompt('Motivo da movimentação:', delta > 0 ? 'Chegada de fornecedor' : 'Venda presencial / troca') || 'Ajuste manual';
      API.adjustStock(pid, size, delta, reason);
      ui.toast('Movimentação registrada!');
      renderStockSection(container, ui);
      ui.refreshBadges();
    });
  });
}
