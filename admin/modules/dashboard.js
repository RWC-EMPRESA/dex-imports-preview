import { API, formatBRL, resolveAssetPath } from '../../js/api.js';
import { CONFIG } from '../../js/config.js';

export async function renderDashboard(container, ui) {
  const m = API.getDashboardMetrics();
  const maxDay = Math.max(1, ...m.dailySeries.map(d => d.total));

  container.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon"><i class="fa-solid fa-bolt"></i></div>
        <div>
          <div class="stat-label">Vendas Hoje</div>
          <div class="stat-value">${formatBRL(m.salesToday)}</div>
          <div class="stat-sub">Semana: ${formatBRL(m.salesWeek)}</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon"><i class="fa-solid fa-calendar-days"></i></div>
        <div>
          <div class="stat-label">Vendas (30 dias)</div>
          <div class="stat-value">${formatBRL(m.salesMonth)}</div>
          <div class="stat-sub">${m.validOrdersCount} pedido(s) válido(s)</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon"><i class="fa-solid fa-chart-pie"></i></div>
        <div>
          <div class="stat-label">Ticket Médio</div>
          <div class="stat-value">${formatBRL(m.avgTicket)}</div>
          <div class="stat-sub">Total pedidos: ${m.ordersCount}</div>
        </div>
      </div>

      <div class="stat-card" style="cursor:pointer;" id="dashAwaitingCard">
        <div class="stat-icon" style="background: ${m.awaitingAction > 0 ? '#d97706' : '#000'}; color: #fff;">
          <i class="fa-solid fa-bell"></i>
        </div>
        <div>
          <div class="stat-label">Aguardando Ação</div>
          <div class="stat-value">${m.awaitingAction}</div>
          <div class="stat-sub">Novos ou pagos p/ envio</div>
        </div>
      </div>
    </div>

    <!-- Gráfico de Vendas Últimos 30 Dias -->
    <div class="admin-card">
      <div class="row-card-head" style="margin-bottom:8px;">
        <div>
          <h3>Vendas nos Últimos 30 Dias</h3>
          <p class="card-desc" style="margin-bottom:0;">Passe o dedo ou mouse sobre as barras para ver o faturamento diário.</p>
        </div>
        <button type="button" class="btn-outline-admin" id="dashGoOrders">
          <i class="fa-solid fa-receipt"></i> Ver Pedidos
        </button>
      </div>
      <div class="chart-wrap">
        <div class="chart-bars">
          ${m.dailySeries
            .map((d, idx) => {
              const pct = d.total > 0 ? Math.max(8, Math.round((d.total / maxDay) * 100)) : 2;
              const showLabel = idx % 4 === 0 || idx === m.dailySeries.length - 1;
              return `
                <div class="chart-bar-col" title="${d.label}: ${formatBRL(d.total)} (${d.count} pedido(s))">
                  <div class="chart-bar-fill ${d.total > 0 ? 'has-sales' : ''}" style="height: ${pct}%;"></div>
                  ${showLabel ? `<span class="chart-bar-label">${d.label}</span>` : ''}
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    </div>

    <div class="grid-2">
      <!-- Produtos Mais Vendidos -->
      <div class="admin-card">
        <h3>Produtos Mais Vendidos</h3>
        <p class="card-desc">Ranking por quantidade vendida nos pedidos ativos.</p>
        ${m.topProducts.length
          ? `<div class="stack-list">
              ${m.topProducts
                .map(
                  (tp, i) => `
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 12px; background:#f8fafc; border-radius:8px;">
                  <div style="font-size:13px; font-weight:700;">
                    <span class="pill-badge pill-cat" style="margin-right:6px;">#${i + 1}</span>
                    ${ui.esc(tp.name)}
                  </div>
                  <div style="text-align:right; white-space:nowrap;">
                    <strong style="font-size:13px;">${tp.qty} un.</strong>
                    <div style="font-size:11px; color:var(--muted);">${formatBRL(tp.revenue)}</div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>`
          : '<p style="font-size:13px; color:var(--muted);">Nenhuma venda registrada ainda.</p>'}
      </div>

      <!-- Alertas de Estoque Baixo / Esgotado -->
      <div class="admin-card">
        <div class="row-card-head" style="margin-bottom:6px;">
          <div>
            <h3>Alertas de Estoque Baixo</h3>
            <p class="card-desc" style="margin-bottom:0;">Tamanhos abaixo do limite configurado ou esgotados.</p>
          </div>
          <button type="button" class="btn-outline-admin" id="dashGoStock">Gerenciar</button>
        </div>

        ${m.lowStock.length
          ? `<div class="stack-list">
              ${m.lowStock
                .slice(0, 6)
                .map(
                  item => `
                <div style="display:flex; align-items:center; gap:10px; padding:9px 10px; background:#fff; border:1px solid ${item.outOfStock ? '#fca5a5' : '#fde68a'}; border-radius:8px;">
                  <img src="${resolveAssetPath(item.image, 1)}" alt="" style="width:40px; height:44px; object-fit:cover; border-radius:6px;" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
                  <div style="flex:1; min-width:0;">
                    <div style="font-size:12px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${ui.esc(item.productName)}</div>
                    <div style="font-size:11px; color:var(--muted);">Tamanho: <strong>${ui.esc(item.size)}</strong></div>
                  </div>
                  <span class="pill-badge ${item.outOfStock ? 'pill-danger' : 'pill-featured'}">
                    ${item.outOfStock ? 'ESGOTADO' : `${item.qty} un.`}
                  </span>
                </div>
              `
                )
                .join('')}
            </div>`
          : '<p style="font-size:13px; color:#166534; font-weight:700;">✅ Todo o estoque está saudável!</p>'}
      </div>
    </div>
  `;

  container.querySelector('#dashAwaitingCard')?.addEventListener('click', () => ui.navigate('pedidos'));
  container.querySelector('#dashGoOrders')?.addEventListener('click', () => ui.navigate('pedidos'));
  container.querySelector('#dashGoStock')?.addEventListener('click', () => ui.navigate('estoque'));
}
