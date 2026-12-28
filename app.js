(() => {
  'use strict';

  const STORAGE_KEY = 'extrema_pasion_state_v1';

  const DEFAULT_SETTINGS = {
    companyName: 'Extrema Pasión',
    tagline: 'Tequilas, Cremas de Licor y Licores Artesanales',
    phone: '',
    address: '',
    email: '',
    // Información Fiscal Editable (lista para actualizar)
    showFiscalOnNote: false,
    fiscalName: '',
    rfc: '',
    fiscalRegime: '',
    fiscalAddress: '',
    fiscalZip: '',
    fiscalEmail: '',
    // Agente y folio
    agentName: 'Agente de Ventas',
    agentPhone: '',
    agentRoute: 'Ruta Principal',
    folioPrefix: 'EP-',
    nextFolio: 1001,
    accentColor: '#7a1f2b',
    footerNote: 'Mercancía recibida a entera satisfacción. Venta exclusiva a mayores de edad. Esta nota de remisión es un comprobante de entrega y no sustituye factura fiscal (CFDI).',
    logoDataUrl: './logo-extrema-pasion.jpg'
  };

  const DEFAULT_CLIENTS = [
    {
      id: 'cli-1',
      business: 'Vinatería La Antigua',
      contact: 'Sr. Alejandro Ruiz',
      phone: '33 2190 3341',
      address: 'Av. Vallarta 1420, Col. Americana, Guadalajara, Jal.',
      ref: 'Frente a la glorieta, local esquina',
      rfc: '',
      preferredTier: 'mayoreo'
    },
    {
      id: 'cli-2',
      business: 'Restaurante & Bar El Agave',
      contact: 'Lic. Mariana Soto',
      phone: '33 6012 7784',
      address: 'Calle Morelos 518, Col. Centro, Zapopan, Jal.',
      ref: 'Entrega por entrada de proveedores',
      rfc: '',
      preferredTier: 'menudeo'
    },
    {
      id: 'cli-3',
      business: 'Distribuidora de Licores del Pacífico',
      contact: 'Ing. Patricia Vega',
      phone: '33 9182 1105',
      address: 'Periférico Sur 2100, Bodega 4, Tlaquepaque, Jal.',
      ref: 'Patio de maniobras portón gris',
      rfc: '',
      preferredTier: 'especial'
    }
  ];

  // Catálogo oficial Extrema Pasión (36 productos en 6 líneas)
  const DEFAULT_PRODUCTS = [
    // TEQUILAS 750 ML PREMIUM
    { id: 'ep-1', sku: 'TEQ-P01', name: 'Tequila Blanco Premium 750 ml', category: 'Tequilas 750 ml Premium', unit: 'botella 750ml', menudeo: 290, mayoreo: 290, especial: 290, imageDataUrl: '' },
    { id: 'ep-2', sku: 'TEQ-P02', name: 'Tequila Reposado Premium 750 ml', category: 'Tequilas 750 ml Premium', unit: 'botella 750ml', menudeo: 300, mayoreo: 300, especial: 300, imageDataUrl: '' },
    { id: 'ep-3', sku: 'TEQ-P03', name: 'Tequila Añejo Premium 750 ml', category: 'Tequilas 750 ml Premium', unit: 'botella 750ml', menudeo: 330, mayoreo: 330, especial: 330, imageDataUrl: '' },
    { id: 'ep-4', sku: 'TEQ-P04', name: 'Tequila Extra Añejo Premium 750 ml', category: 'Tequilas 750 ml Premium', unit: 'botella 750ml', menudeo: 350, mayoreo: 350, especial: 350, imageDataUrl: '' },
    { id: 'ep-5', sku: 'TEQ-P05', name: 'Tequila Cristalino Premium 750 ml', category: 'Tequilas 750 ml Premium', unit: 'botella 750ml', menudeo: 400, mayoreo: 400, especial: 400, imageDataUrl: '' },

    // TEQUILAS 750 ML REPUJADO
    { id: 'ep-6', sku: 'TEQ-R01', name: 'Tequila Blanco Repujado 750 ml', category: 'Tequilas 750 ml Repujado', unit: 'botella 750ml', menudeo: 150, mayoreo: 150, especial: 150, imageDataUrl: '' },
    { id: 'ep-7', sku: 'TEQ-R02', name: 'Tequila Reposado Repujado 750 ml', category: 'Tequilas 750 ml Repujado', unit: 'botella 750ml', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-8', sku: 'TEQ-R03', name: 'Tequila Añejo Repujado 750 ml', category: 'Tequilas 750 ml Repujado', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },
    { id: 'ep-9', sku: 'TEQ-R04', name: 'Tequila Extra Añejo Repujado 750 ml', category: 'Tequilas 750 ml Repujado', unit: 'botella 750ml', menudeo: 200, mayoreo: 200, especial: 200, imageDataUrl: '' },
    { id: 'ep-10', sku: 'TEQ-R05', name: 'Tequila Cristalino Repujado 750 ml', category: 'Tequilas 750 ml Repujado', unit: 'botella 750ml', menudeo: 220, mayoreo: 220, especial: 220, imageDataUrl: '' },

    // TEQUILAS 5 LITROS
    { id: 'ep-11', sku: 'TEQ-5L1', name: 'Tequila Blanco 5 Litros', category: 'Tequilas 5 Litros', unit: 'garrafa 5L', menudeo: 300, mayoreo: 300, especial: 300, imageDataUrl: '' },
    { id: 'ep-12', sku: 'TEQ-5L2', name: 'Tequila Reposado 5 Litros', category: 'Tequilas 5 Litros', unit: 'garrafa 5L', menudeo: 300, mayoreo: 300, especial: 300, imageDataUrl: '' },
    { id: 'ep-13', sku: 'TEQ-5L3', name: 'Tequila Añejo 5 Litros', category: 'Tequilas 5 Litros', unit: 'garrafa 5L', menudeo: 350, mayoreo: 350, especial: 350, imageDataUrl: '' },
    { id: 'ep-14', sku: 'TEQ-5L4', name: 'Tequila Extra Añejo Premium 5 Litros', category: 'Tequilas 5 Litros', unit: 'garrafa 5L', menudeo: 600, mayoreo: 600, especial: 600, imageDataUrl: '' },
    { id: 'ep-15', sku: 'TEQ-5L5', name: 'Tequila Cristalino 5 Litros', category: 'Tequilas 5 Litros', unit: 'garrafa 5L', menudeo: 550, mayoreo: 550, especial: 550, imageDataUrl: '' },

    // CREMAS DE LICOR (750 ML · 9.6% ALC. VOL.)
    { id: 'ep-16', sku: 'CRE-01', name: 'Crema de Licor Mío Café (750 ml · 9.6%)', category: 'Cremas de Licor 750 ml', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },
    { id: 'ep-17', sku: 'CRE-02', name: 'Crema de Licor Real Almendra (750 ml · 9.6%)', category: 'Cremas de Licor 750 ml', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },
    { id: 'ep-18', sku: 'CRE-03', name: 'Crema de Licor Taro (750 ml · 9.6%)', category: 'Cremas de Licor 750 ml', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },
    { id: 'ep-19', sku: 'CRE-04', name: 'Crema de Licor Piñón (750 ml · 9.6%)', category: 'Cremas de Licor 750 ml', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },
    { id: 'ep-20', sku: 'CRE-05', name: 'Crema de Licor Gran Pistache (750 ml · 9.6%)', category: 'Cremas de Licor 750 ml', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },
    { id: 'ep-21', sku: 'CRE-06', name: 'Crema de Licor Coco (750 ml · 9.6%)', category: 'Cremas de Licor 750 ml', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },
    { id: 'ep-22', sku: 'CRE-07', name: 'Crema de Licor Chocolate (750 ml · 9.6%)', category: 'Cremas de Licor 750 ml', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },
    { id: 'ep-23', sku: 'CRE-08', name: 'Crema de Licor Irlandesa (750 ml · 9.6%)', category: 'Cremas de Licor 750 ml', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },
    { id: 'ep-24', sku: 'CRE-09', name: 'Crema de Licor Mazapán (750 ml · 9.6%)', category: 'Cremas de Licor 750 ml', unit: 'botella 750ml', menudeo: 180, mayoreo: 180, especial: 180, imageDataUrl: '' },

    // LICORES DE SABORES (1 LITRO · 14% ALC. VOL.)
    { id: 'ep-25', sku: 'LIC-01', name: 'Licor de Tamarindo (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-26', sku: 'LIC-02', name: 'Licor de Maracuyá (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-27', sku: 'LIC-03', name: 'Licor de Chocolate (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-28', sku: 'LIC-04', name: 'Licor de Almendra (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-29', sku: 'LIC-05', name: 'Licor de Fresa (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-30', sku: 'LIC-06', name: 'Licor de Coco (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-31', sku: 'LIC-07', name: 'Licor de Mojito (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-32', sku: 'LIC-08', name: 'Licor de Piña Colada (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-33', sku: 'LIC-09', name: 'Licor de Jamaica (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-34', sku: 'LIC-10', name: 'Licor de Mango-Hierbabuena (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },
    { id: 'ep-35', sku: 'LIC-11', name: 'Licor de Zarzamora (1 L · 14%)', category: 'Licores de Sabores 1 L', unit: 'botella 1L', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' },

    // EDICIÓN REPUJADO · LICOR AL TEQUILA (750 ML · 20% ALC. VOL.)
    { id: 'ep-36', sku: 'REP-01', name: 'Licor al Tequila Mango Repujado (750 ml · 20%)', category: 'Edición Repujado · Licor al Tequila', unit: 'botella 750ml', menudeo: 170, mayoreo: 170, especial: 170, imageDataUrl: '' }
  ];

  const $ = (id) => document.getElementById(id);
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  // Application State
  let state = loadState();
  let currentTab = 'pedido';
  let currentManageSubtab = 'products';
  let selectedCategory = 'Todos';
  let activeRemisionOrder = null;
  let editingProductPhotoDataUrl = '';
  let quickPhotoTargetProductId = null;

  // Draft Order State
  let draft = {
    clientId: state.clients[0]?.id || '',
    globalTier: 'menudeo',
    ivaMode: 'neto',
    items: {}
  };

  let sigHasInk = false;
  let sigDrawing = false;
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
          clients: Array.isArray(parsed.clients) ? parsed.clients : clone(DEFAULT_CLIENTS),
          products: Array.isArray(parsed.products) ? parsed.products : clone(DEFAULT_PRODUCTS),
          orders: Array.isArray(parsed.orders) ? parsed.orders : []
        };
      }
    } catch (e) {
      console.warn('No se pudo cargar el estado guardado:', e);
    }
    return {
      settings: clone(DEFAULT_SETTINGS),
      clients: clone(DEFAULT_CLIENTS),
      products: clone(DEFAULT_PRODUCTS),
      orders: []
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Aviso: almacenamiento lleno; intenta con fotos más ligeras');
    }
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtMoney(n) {
    const num = Number(n) || 0;
    return '$' + num.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtDateTime(iso) {
    const d = new Date(iso);
    return d.toLocaleString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function todayInputDate() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function tierLabel(tier) {
    if (tier === 'mayoreo') return 'Mayoreo';
    if (tier === 'especial') return 'Especial';
    return 'Menudeo';
  }

  function tierShort(tier) {
    if (tier === 'mayoreo') return 'MAY';
    if (tier === 'especial') return 'ESP';
    return 'MEN';
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function applyAccentColor(hex) {
    const color = hex || '#7a1f2b';
    document.documentElement.style.setProperty('--accent', color);
    const clean = color.replace('#', '');
    if (clean.length === 6) {
      const r = parseInt(clean.slice(0, 2), 16);
      const g = parseInt(clean.slice(2, 4), 16);
      const b = parseInt(clean.slice(4, 6), 16);
      document.documentElement.style.setProperty('--accent-hover', `rgb(${Math.max(0, r - 18)}, ${Math.max(0, g - 18)}, ${Math.max(0, b - 18)})`);
      document.documentElement.style.setProperty('--accent-soft', `rgba(${r}, ${g}, ${b}, 0.11)`);
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', color);
  }

  function initials(name) {
    const parts = String(name || 'EP').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  // Minimalist Bottle SVG Icon for products without uploaded photo yet
  function bottlePlaceholderSvg(size = 24) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="M10 2v4.5L7.5 9.8A3 3 0 0 0 7 11.5V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-8.5a3 3 0 0 0-.5-1.7L14 6.5V2"/><path d="M7 14h10"/></svg>`;
  }

  // Client-side image compression for product photos & brand logo
  function compressImageFile(file, maxDim = 420, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  // Fiscal summary helper
  function hasFiscalData(c) {
    return Boolean(c && (c.fiscalName || c.rfc || c.fiscalRegime || c.fiscalAddress || c.fiscalZip || c.fiscalEmail));
  }

  function buildFiscalLines(c) {
    if (!c || !c.showFiscalOnNote || !hasFiscalData(c)) return [];
    const lines = [];
    const line1 = [c.fiscalName, c.rfc ? `RFC: ${c.rfc}` : ''].filter(Boolean).join(' · ');
    if (line1) lines.push(line1);
    const line2 = [c.fiscalRegime ? `Régimen: ${c.fiscalRegime}` : '', c.fiscalZip ? `C.P. ${c.fiscalZip}` : ''].filter(Boolean).join(' · ');
    if (line2) lines.push(line2);
    const line3 = [c.fiscalAddress, c.fiscalEmail ? `Facturación: ${c.fiscalEmail}` : ''].filter(Boolean).join(' · ');
    if (line3) lines.push(line3);
    return lines;
  }

  // Spanish Number to Words (Pesos Mexicanos MXN)
  function numberToSpanishWords(amount) {
    const num = Math.max(0, Number(amount) || 0);
    const entero = Math.floor(num);
    const centStr = String(Math.round((num - entero) * 100)).padStart(2, '0');
    const unidades = ['', 'UN', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
    const especiales = ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISÉIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE'];
    const decenas = ['', 'DIEZ', 'VEINTE', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
    const centenas = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];

    function menor1000(n) {
      if (n === 0) return '';
      if (n === 100) return 'CIEN';
      let out = '';
      const c = Math.floor(n / 100);
      const r = n % 100;
      if (c > 0) out += centenas[c] + (r > 0 ? ' ' : '');
      if (r >= 10 && r <= 19) out += especiales[r - 10];
      else if (r >= 21 && r <= 29) out += 'VEINTI' + unidades[r - 20];
      else {
        const d = Math.floor(r / 10);
        const u = r % 10;
        if (d > 0) out += decenas[d] + (u > 0 ? ' Y ' : '');
        if (u > 0) out += unidades[u];
      }
      return out.trim();
    }

    function convertir(n) {
      if (n === 0) return 'CERO';
      const millones = Math.floor(n / 1000000);
      const miles = Math.floor((n % 1000000) / 1000);
      const resto = n % 1000;
      const parts = [];
      if (millones > 0) parts.push(millones === 1 ? 'UN MILLÓN' : `${menor1000(millones)} MILLONES`);
      if (miles > 0) parts.push(miles === 1 ? 'MIL' : `${menor1000(miles)} MIL`);
      if (resto > 0) parts.push(menor1000(resto));
      return parts.join(' ').trim();
    }

    return `${convertir(entero)} ${entero === 1 ? 'PESO' : 'PESOS'} ${centStr}/100 M.N.`;
  }

  // Pricing & Totals
  function getProductBasePrice(product, tier) {
    if (tier === 'mayoreo') return Number(product.mayoreo) || 0;
    if (tier === 'especial') return Number(product.especial) || 0;
    return Number(product.menudeo) || 0;
  }

  function getItemUnitPrice(product, cartItem) {
    if (cartItem.tier === 'especial' && cartItem.customPrice !== null && cartItem.customPrice !== undefined && cartItem.customPrice !== '') {
      const val = Number(cartItem.customPrice);
      return Number.isFinite(val) && val >= 0 ? val : getProductBasePrice(product, 'especial');
    }
    return getProductBasePrice(product, cartItem.tier);
  }

  function getDraftLines() {
    const lines = [];
    for (const key of Object.keys(draft.items)) {
      const ci = draft.items[key];
      if (!ci || ci.qty <= 0) continue;
      const prod = state.products.find((p) => p.id === ci.productId);
      if (!prod) continue;
      const unitPrice = getItemUnitPrice(prod, ci);
      lines.push({
        productId: prod.id,
        sku: prod.sku,
        name: prod.name,
        unit: prod.unit,
        qty: ci.qty,
        tier: ci.tier,
        customPrice: ci.customPrice,
        unitPrice,
        lineTotal: +(unitPrice * ci.qty).toFixed(2)
      });
    }
    return lines;
  }

  function computeTotals(lines, ivaMode) {
    const rawSum = lines.reduce((acc, l) => acc + l.lineTotal, 0);
    const totalUnits = lines.reduce((acc, l) => acc + l.qty, 0);
    let subtotal = rawSum;
    let iva = 0;
    let total = rawSum;
    if (ivaMode === 'desglosado') {
      subtotal = rawSum / 1.16;
      iva = rawSum - subtotal;
      total = rawSum;
    } else if (ivaMode === 'mas_iva') {
      subtotal = rawSum;
      iva = rawSum * 0.16;
      total = rawSum + iva;
    }
    return {
      itemCount: lines.length,
      totalUnits,
      subtotal: +subtotal.toFixed(2),
      iva: +iva.toFixed(2),
      total: +total.toFixed(2)
    };
  }

  // =====================================================
  // RENDERING
  // =====================================================
  function renderHeader() {
    const s = state.settings;
    $('header-company-name').textContent = s.companyName || 'Extrema Pasión';
    const routePart = s.agentRoute ? ` · ${s.agentRoute}` : '';
    $('header-agent-name').textContent = `${s.agentName || 'Agente de Ventas'}${routePart}`;
    $('header-next-folio').textContent = `${s.folioPrefix || 'EP-'}${s.nextFolio || 1}`;

    const logoWrap = $('header-logo-wrap');
    if (s.logoDataUrl) {
      logoWrap.innerHTML = `<img src="${escapeHtml(s.logoDataUrl)}" alt="Logo" />`;
    } else {
      logoWrap.textContent = initials(s.companyName);
    }
    applyAccentColor(s.accentColor);
  }

  function renderClientPicker() {
    const sel = $('order-client-select');
    if (!state.clients.length) {
      sel.innerHTML = `<option value="">-- Sin clientes guardados --</option>`;
      draft.clientId = '';
    } else {
      if (!state.clients.some((c) => c.id === draft.clientId)) {
        draft.clientId = state.clients[0].id;
      }
      sel.innerHTML = state.clients
        .map((c) => `<option value="${escapeHtml(c.id)}" ${c.id === draft.clientId ? 'selected' : ''}>${escapeHtml(c.business)} — ${escapeHtml(c.contact)}</option>`)
        .join('');
    }
    renderSelectedClientPreview();
  }

  function renderSelectedClientPreview() {
    const box = $('selected-client-preview');
    const client = state.clients.find((c) => c.id === draft.clientId);
    if (!client) {
      box.innerHTML = `<div style="color:var(--text-muted); font-size:13px;">Agrega un cliente destino usando <strong>+ Nuevo rápido</strong> para emitir la nota.</div>`;
      return;
    }
    const tierCls = `badge-${client.preferredTier || 'menudeo'}`;
    box.innerHTML = `
      <div class="client-preview-name">
        <span>${escapeHtml(client.business)}</span>
        <span class="badge ${tierCls}">Tarifa ${tierLabel(client.preferredTier)}</span>
      </div>
      <div class="client-preview-meta">
        <span><strong>Recibe:</strong> ${escapeHtml(client.contact)}${client.phone ? ` · Tel: ${escapeHtml(client.phone)}` : ''}</span>
        <span><strong>Entrega:</strong> ${escapeHtml(client.address)}</span>
        ${client.ref ? `<span><strong>Ref.:</strong> ${escapeHtml(client.ref)}</span>` : ''}
        ${client.rfc ? `<span><strong>RFC:</strong> ${escapeHtml(client.rfc)}</span>` : ''}
      </div>
    `;
  }

  function renderTierAndIvaControls() {
    document.querySelectorAll('.tier-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tier === draft.globalTier);
    });
    document.querySelectorAll('.iva-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.iva === draft.ivaMode);
    });
    const hintMap = {
      menudeo: 'Tarifa menudeo activa',
      mayoreo: 'Tarifa mayoreo activa',
      especial: 'Precio especial editable'
    };
    $('active-tier-hint').textContent = hintMap[draft.globalTier] || '';
  }

  function renderCategories() {
    const cats = ['Todos', ...Array.from(new Set(state.products.map((p) => p.category || 'General')))];
    if (!cats.includes(selectedCategory)) selectedCategory = 'Todos';
    $('category-strip').innerHTML = cats
      .map((cat) => `<button type="button" class="cat-chip ${cat === selectedCategory ? 'active' : ''}" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`)
      .join('');

    const dl = $('category-suggestions');
    if (dl) {
      dl.innerHTML = cats
        .filter((c) => c !== 'Todos')
        .map((c) => `<option value="${escapeHtml(c)}"></option>`)
        .join('');
    }
  }

  function renderOrderCatalog() {
    const query = ($('catalog-search').value || '').trim().toLowerCase();
    const listEl = $('order-product-list');

    const filtered = state.products.filter((p) => {
      const catMatch = selectedCategory === 'Todos' || (p.category || 'General') === selectedCategory;
      if (!catMatch) return false;
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        (p.sku || '').toLowerCase().includes(query) ||
        (p.category || '').toLowerCase().includes(query)
      );
    });

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="empty-state card">
          <strong>No se encontraron productos</strong>
          <p>Prueba otro término o agrega nuevos productos en la pestaña Catálogo.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered.map((p) => {
      const ci = draft.items[p.id];
      const inCart = Boolean(ci && ci.qty > 0);
      const activeTier = inCart ? ci.tier : draft.globalTier;
      const unitPrice = inCart ? getItemUnitPrice(p, ci) : getProductBasePrice(p, activeTier);
      const lineSub = inCart ? unitPrice * ci.qty : 0;

      const thumbHtml = p.imageDataUrl
        ? `<div class="prod-thumb"><img src="${escapeHtml(p.imageDataUrl)}" alt="${escapeHtml(p.name)}" /></div>`
        : `<div class="prod-thumb">${bottlePlaceholderSvg(24)}</div>`;

      return `
        <div class="product-card ${inCart ? 'in-cart' : ''}" data-product-id="${escapeHtml(p.id)}">
          <div class="product-top">
            ${thumbHtml}
            <div class="product-info">
              <div class="product-meta">
                ${p.sku ? `<span class="sku-tag">${escapeHtml(p.sku)}</span>` : ''}
                <span>${escapeHtml(p.unit)}</span>
              </div>
              <h3 class="product-name">${escapeHtml(p.name)}</h3>
              <div class="price-pills">
                <span class="price-tag ${activeTier === 'menudeo' ? 'active-menudeo' : ''}">Men ${fmtMoney(p.menudeo)}</span>
                <span class="price-tag ${activeTier === 'mayoreo' ? 'active-mayoreo' : ''}">May ${fmtMoney(p.mayoreo)}</span>
                <span class="price-tag ${activeTier === 'especial' ? 'active-especial' : ''}">Esp ${fmtMoney(inCart && ci.tier === 'especial' ? unitPrice : p.especial)}</span>
              </div>
            </div>
            ${!inCart ? `
              <div class="product-actions">
                <button type="button" class="qty-btn add-primary" data-action="inc" data-id="${escapeHtml(p.id)}" aria-label="Agregar ${escapeHtml(p.name)}">+</button>
              </div>
            ` : ''}
          </div>

          ${inCart ? `
            <div class="product-cart-row">
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-action="dec" data-id="${escapeHtml(p.id)}" aria-label="Restar cantidad">−</button>
                <input type="number" class="qty-val tabular" data-action="set-qty" data-id="${escapeHtml(p.id)}" value="${ci.qty}" min="1" step="1" aria-label="Cantidad" />
                <button type="button" class="qty-btn" data-action="inc" data-id="${escapeHtml(p.id)}" aria-label="Sumar cantidad">+</button>
              </div>
              <span class="line-subtotal tabular">${fmtMoney(lineSub)}</span>
            </div>
            <div class="item-override-bar">
              <div class="mini-tier-group" role="group" aria-label="Tarifa de este producto">
                <button type="button" class="mini-tier-btn ${ci.tier === 'menudeo' ? 'active' : ''}" data-action="item-tier" data-id="${escapeHtml(p.id)}" data-tier="menudeo">Men</button>
                <button type="button" class="mini-tier-btn ${ci.tier === 'mayoreo' ? 'active' : ''}" data-action="item-tier" data-id="${escapeHtml(p.id)}" data-tier="mayoreo">May</button>
                <button type="button" class="mini-tier-btn ${ci.tier === 'especial' ? 'active' : ''}" data-action="item-tier" data-id="${escapeHtml(p.id)}" data-tier="especial">Esp</button>
              </div>
              ${ci.tier === 'especial' ? `
                <label class="custom-price-wrap">
                  <span>Precio $:</span>
                  <input type="number" class="custom-price-input" data-action="custom-price" data-id="${escapeHtml(p.id)}" value="${unitPrice}" min="0" step="0.01" />
                </label>
              ` : `
                <span style="font-size:11.5px; color:var(--text-muted);" class="tabular">P.U. ${fmtMoney(unitPrice)}</span>
              `}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  function renderFloatingBar() {
    const lines = getDraftLines();
    const totals = computeTotals(lines, draft.ivaMode);
    const bar = $('floating-cart-bar');
    const clearBtn = $('btn-clear-cart');
    const navBadge = $('nav-cart-badge');

    if (lines.length === 0) {
      bar.classList.add('hidden');
      clearBtn.hidden = true;
      navBadge.hidden = true;
      return;
    }

    clearBtn.hidden = false;
    navBadge.hidden = false;
    navBadge.textContent = String(totals.totalUnits);
    $('cart-bar-count').textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'producto' : 'productos'} · ${totals.totalUnits} ${totals.totalUnits === 1 ? 'unidad' : 'unidades'}`;
    $('cart-bar-total').textContent = fmtMoney(totals.total);

    bar.classList.toggle('hidden', currentTab !== 'pedido');
  }

  function renderHistory() {
    const query = ($('history-search').value || '').trim().toLowerCase();
    const totalSum = state.orders.reduce((acc, o) => acc + (Number(o.totals?.total) || 0), 0);
    $('stat-orders-count').textContent = String(state.orders.length);
    $('stat-orders-total').textContent = fmtMoney(totalSum);

    const listEl = $('history-list');
    const filtered = state.orders.filter((o) => {
      if (!query) return true;
      return (
        (o.folio || '').toLowerCase().includes(query) ||
        (o.client?.business || '').toLowerCase().includes(query) ||
        (o.client?.contact || '').toLowerCase().includes(query)
      );
    });

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="empty-state card">
          <strong>Aún no hay remisiones emitidas</strong>
          <p>Levanta tu primer pedido en la pestaña Pedido y genera tu nota personalizada.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered.map((o) => `
      <div class="order-card">
        <div class="order-card-top">
          <div>
            <div class="order-folio">${escapeHtml(o.folio)}</div>
            <h3 class="order-client">${escapeHtml(o.client?.business || 'Cliente')}</h3>
          </div>
          <div class="order-total tabular">${fmtMoney(o.totals?.total)}</div>
        </div>
        <div class="order-meta">
          <span>${fmtDateTime(o.createdAt)} · ${o.totals?.totalUnits || 0} uds.</span>
          <span class="badge badge-${o.globalTier || 'menudeo'}">${tierLabel(o.globalTier)}</span>
        </div>
        <div class="order-actions">
          <button type="button" class="btn btn-primary btn-sm" data-history-action="view" data-order-id="${escapeHtml(o.id)}" style="flex:1;">Ver Nota</button>
          <button type="button" class="btn btn-secondary btn-sm" data-history-action="duplicate" data-order-id="${escapeHtml(o.id)}">Duplicar</button>
          <button type="button" class="icon-btn danger" data-history-action="delete" data-order-id="${escapeHtml(o.id)}" aria-label="Eliminar pedido">🗑</button>
        </div>
      </div>
    `).join('');
  }

  function renderManageProducts() {
    const countEl = $('products-count-label');
    if (countEl) countEl.textContent = String(state.products.length);

    const query = ($('manage-product-search').value || '').trim().toLowerCase();
    const listEl = $('manage-product-list');
    const filtered = state.products.filter((p) => {
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        (p.sku || '').toLowerCase().includes(query) ||
        (p.category || '').toLowerCase().includes(query)
      );
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state card"><p>No hay productos que coincidan.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered.map((p) => `
      <div class="manage-row">
        <button type="button" class="prod-thumb prod-thumb-btn" data-prod-action="photo" data-id="${escapeHtml(p.id)}" title="Agregar o cambiar imagen">
          ${p.imageDataUrl
            ? `<img src="${escapeHtml(p.imageDataUrl)}" alt="${escapeHtml(p.name)}" />`
            : bottlePlaceholderSvg(24)}
          <span class="prod-thumb-cam" aria-hidden="true">📷</span>
        </button>
        <div class="manage-info">
          <h3 class="manage-title">${escapeHtml(p.name)}</h3>
          <p class="manage-sub">${p.sku ? `${escapeHtml(p.sku)} · ` : ''}${escapeHtml(p.unit)} · ${escapeHtml(p.category || 'General')}</p>
          <div class="price-pills" style="margin-top:6px;">
            <span class="price-tag active-menudeo">Men ${fmtMoney(p.menudeo)}</span>
            <span class="price-tag active-mayoreo">May ${fmtMoney(p.mayoreo)}</span>
            <span class="price-tag active-especial">Esp ${fmtMoney(p.especial)}</span>
          </div>
        </div>
        <div class="manage-actions">
          <button type="button" class="icon-btn" data-prod-action="edit" data-id="${escapeHtml(p.id)}" aria-label="Editar">✎</button>
          <button type="button" class="icon-btn danger" data-prod-action="delete" data-id="${escapeHtml(p.id)}" aria-label="Eliminar">🗑</button>
        </div>
      </div>
    `).join('');
  }

  function renderManageClients() {
    const query = ($('manage-client-search').value || '').trim().toLowerCase();
    const listEl = $('manage-client-list');
    const filtered = state.clients.filter((c) => {
      if (!query) return true;
      return (
        c.business.toLowerCase().includes(query) ||
        c.contact.toLowerCase().includes(query) ||
        (c.address || '').toLowerCase().includes(query)
      );
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state card"><p>No hay clientes guardados.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered.map((c) => `
      <div class="manage-row">
        <div class="manage-info">
          <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
            <h3 class="manage-title">${escapeHtml(c.business)}</h3>
            <span class="badge badge-${c.preferredTier || 'menudeo'}">${tierLabel(c.preferredTier)}</span>
          </div>
          <p class="manage-sub">${escapeHtml(c.contact)}${c.phone ? ` · ${escapeHtml(c.phone)}` : ''}</p>
          <p class="manage-sub">${escapeHtml(c.address)}</p>
        </div>
        <div class="manage-actions">
          <button type="button" class="icon-btn" data-cli-action="edit" data-id="${escapeHtml(c.id)}" aria-label="Editar">✎</button>
          <button type="button" class="icon-btn danger" data-cli-action="delete" data-id="${escapeHtml(c.id)}" aria-label="Eliminar">🗑</button>
        </div>
      </div>
    `).join('');
  }

  function updateFiscalStatusBadge() {
    const badge = $('fiscal-status-badge');
    if (!badge) return;
    const filled = Boolean(
      ($('cfg-fiscal-name').value || '').trim() ||
      ($('cfg-rfc').value || '').trim() ||
      ($('cfg-fiscal-regime').value || '').trim() ||
      ($('cfg-fiscal-address').value || '').trim()
    );
    const active = $('cfg-show-fiscal').checked;
    if (!filled) {
      badge.className = 'badge badge-especial';
      badge.textContent = 'Pendiente';
    } else if (active) {
      badge.className = 'badge badge-mayoreo';
      badge.textContent = 'Activa en nota';
    } else {
      badge.className = 'badge badge-neutral';
      badge.textContent = 'Guardada (oculta)';
    }
  }

  function renderSettingsForm() {
    const s = state.settings;
    $('cfg-company').value = s.companyName || '';
    $('cfg-tagline').value = s.tagline || '';
    $('cfg-phone').value = s.phone || '';
    $('cfg-address').value = s.address || '';
    $('cfg-email').value = s.email || '';

    // Fiscal fields
    $('cfg-show-fiscal').checked = Boolean(s.showFiscalOnNote);
    $('cfg-fiscal-name').value = s.fiscalName || '';
    $('cfg-rfc').value = s.rfc || '';
    $('cfg-fiscal-regime').value = s.fiscalRegime || '';
    $('cfg-fiscal-address').value = s.fiscalAddress || '';
    $('cfg-fiscal-zip').value = s.fiscalZip || '';
    $('cfg-fiscal-email').value = s.fiscalEmail || '';
    updateFiscalStatusBadge();

    // Agent & folio
    $('cfg-agent-name').value = s.agentName || '';
    $('cfg-agent-phone').value = s.agentPhone || '';
    $('cfg-agent-route').value = s.agentRoute || '';
    $('cfg-folio-prefix').value = s.folioPrefix || 'EP-';
    $('cfg-next-folio').value = s.nextFolio || 1;
    $('cfg-footer-note').value = s.footerNote || '';

    const preview = $('settings-logo-preview');
    if (s.logoDataUrl) {
      preview.innerHTML = `<img src="${escapeHtml(s.logoDataUrl)}" alt="Logotipo de empresa" />`;
    } else {
      preview.innerHTML = `<span style="font-weight:800; color:var(--accent); font-size:20px;">${escapeHtml(initials(s.companyName))}</span>`;
    }

    document.querySelectorAll('#accent-swatches .swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.color === s.accentColor);
    });
  }

  function renderProductPhotoPreview() {
    const box = $('prod-photo-preview');
    const removeBtn = $('btn-remove-prod-photo');
    if (editingProductPhotoDataUrl) {
      box.innerHTML = `<img src="${escapeHtml(editingProductPhotoDataUrl)}" alt="Foto del producto" />`;
      removeBtn.hidden = false;
    } else {
      box.innerHTML = bottlePlaceholderSvg(30);
      removeBtn.hidden = true;
    }
  }

  // =====================================================
  // CHECKOUT & SIGNATURE MODAL
  // =====================================================
  function openCheckoutModal() {
    const lines = getDraftLines();
    if (!lines.length) {
      showToast('Agrega al menos un producto al pedido');
      return;
    }
    const client = state.clients.find((c) => c.id === draft.clientId);
    if (!client) {
      showToast('Selecciona o crea un cliente destino primero');
      return;
    }

    $('checkout-client-box').innerHTML = `
      <div class="client-preview-name">
        <span>${escapeHtml(client.business)}</span>
        <span class="badge badge-${draft.globalTier}">Tarifa ${tierLabel(draft.globalTier)}</span>
      </div>
      <div class="client-preview-meta">
        <span>${escapeHtml(client.contact)}${client.phone ? ` · ${escapeHtml(client.phone)}` : ''}</span>
        <span>${escapeHtml(client.address)}</span>
      </div>
    `;

    renderCheckoutItemsAndTotals();
    if (!$('order-delivery-date').value) {
      $('order-delivery-date').value = todayInputDate();
    }
    openModal('checkout-modal');
    resizeSignatureCanvas();
  }

  function renderCheckoutItemsAndTotals() {
    const lines = getDraftLines();
    const totals = computeTotals(lines, draft.ivaMode);
    if (!lines.length) {
      closeModal('checkout-modal');
      return;
    }

    $('checkout-items-list').innerHTML = lines.map((line) => `
      <div class="checkout-item">
        <div class="checkout-item-head">
          <div style="min-width:0; flex:1;">
            <strong style="font-size:13.5px;">${escapeHtml(line.name)}</strong>
            <div style="font-size:12px; color:var(--text-muted);" class="tabular">
              ${line.qty} ${escapeHtml(line.unit)} × ${fmtMoney(line.unitPrice)}
              <span class="badge badge-${line.tier}" style="margin-left:4px;">${tierShort(line.tier)}</span>
            </div>
          </div>
          <div style="text-align:right; flex-shrink:0;">
            <div class="tabular" style="font-weight:800; font-size:14px;">${fmtMoney(line.lineTotal)}</div>
            <button type="button" style="font-size:11.5px; color:var(--danger); font-weight:600; padding:2px 0;" data-checkout-remove="${escapeHtml(line.productId)}">Quitar</button>
          </div>
        </div>
      </div>
    `).join('');

    const ivaNote = draft.ivaMode === 'neto'
      ? 'Precios netos (IVA incluido)'
      : draft.ivaMode === 'desglosado'
        ? 'IVA 16% desglosado de precios netos'
        : 'IVA 16% agregado al subtotal';

    $('checkout-totals-box').innerHTML = `
      <div class="total-line">
        <span>Artículos / Unidades</span>
        <span class="tabular">${totals.itemCount} prod. (${totals.totalUnits} uds.)</span>
      </div>
      ${draft.ivaMode !== 'neto' ? `
        <div class="total-line">
          <span>Subtotal</span>
          <span class="tabular">${fmtMoney(totals.subtotal)}</span>
        </div>
        <div class="total-line">
          <span>IVA (16%)</span>
          <span class="tabular">${fmtMoney(totals.iva)}</span>
        </div>
      ` : ''}
      <div class="total-line grand">
        <span>Total a pagar</span>
        <span class="tabular">${fmtMoney(totals.total)}</span>
      </div>
      <div style="font-size:11px; color:var(--text-muted); margin-top:4px;">${ivaNote}</div>
    `;
  }

  function initSignaturePad() {
    const canvas = $('signature-canvas');
    const ctx = canvas.getContext('2d');
    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height)
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      sigDrawing = true;
      sigHasInk = true;
      $('sig-hint').hidden = true;
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!sigDrawing) return;
      e.preventDefault();
      const p = getPos(e);
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#181c19';
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    const stopDraw = () => { sigDrawing = false; };
    canvas.addEventListener('pointerup', stopDraw);
    canvas.addEventListener('pointercancel', stopDraw);
    $('btn-clear-sig').addEventListener('click', clearSignature);
  }

  function resizeSignatureCanvas() {
    const canvas = $('signature-canvas');
    if (sigHasInk) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0) {
      canvas.width = Math.round(rect.width * 2);
      canvas.height = Math.round(130 * 2);
    }
  }

  function clearSignature() {
    const canvas = $('signature-canvas');
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
    sigHasInk = false;
    $('sig-hint').hidden = false;
  }

  // =====================================================
  // EMIT & RENDER NOTA DE REMISIÓN
  // =====================================================
  function emitRemision() {
    const lines = getDraftLines();
    if (!lines.length) {
      showToast('Agrega productos antes de generar la nota');
      return;
    }
    const client = state.clients.find((c) => c.id === draft.clientId);
    if (!client) {
      showToast('Selecciona un cliente destino');
      return;
    }

    const s = state.settings;
    const folioNum = Number(s.nextFolio) || 1;
    const folio = `${s.folioPrefix || 'EP-'}${folioNum}`;
    const totals = computeTotals(lines, draft.ivaMode);
    const sigDataUrl = sigHasInk ? $('signature-canvas').toDataURL('image/png') : '';

    const order = {
      id: uid('ord'),
      folio,
      createdAt: new Date().toISOString(),
      deliveryDate: $('order-delivery-date').value || todayInputDate(),
      paymentMethod: $('order-payment-method').value || 'Efectivo',
      notes: ($('order-notes').value || '').trim(),
      globalTier: draft.globalTier,
      ivaMode: draft.ivaMode,
      company: clone(s),
      client: clone(client),
      items: lines,
      totals,
      signatureDataUrl: sigDataUrl
    };

    state.orders.unshift(order);
    state.settings.nextFolio = folioNum + 1;
    saveState();

    draft.items = {};
    $('order-notes').value = '';
    clearSignature();

    closeModal('checkout-modal');
    renderHeader();
    renderOrderCatalog();
    renderFloatingBar();
    renderHistory();
    renderSettingsForm();

    openRemisionModal(order);
    showToast(`Nota ${folio} generada con éxito`);
  }

  function openRemisionModal(order) {
    activeRemisionOrder = order;
    $('remision-modal-title').textContent = `Nota de Remisión ${order.folio}`;
    $('remision-printable').innerHTML = buildRemisionHtml(order);
    openModal('remision-modal');
  }

  function buildRemisionHtml(order) {
    const c = order.company || state.settings;
    const cl = order.client || {};
    const t = order.totals || computeTotals(order.items || [], order.ivaMode);
    const amountWords = numberToSpanishWords(t.total);
    const fiscalLines = buildFiscalLines(c);

    const rowsHtml = (order.items || []).map((item) => `
      <tr>
        <td class="rem-num" style="text-align:center; font-weight:700;">${item.qty}</td>
        <td>${escapeHtml(item.unit)}</td>
        <td>
          <strong>${escapeHtml(item.name)}</strong>
          <span class="rem-tier-mini badge-${item.tier}">${tierShort(item.tier)}</span>
          ${item.sku ? `<div style="font-size:9.5px; color:#6b746d; font-family:var(--font-mono);">${escapeHtml(item.sku)}</div>` : ''}
        </td>
        <td class="rem-num">${fmtMoney(item.unitPrice)}</td>
        <td class="rem-num" style="font-weight:700;">${fmtMoney(item.lineTotal)}</td>
      </tr>
    `).join('');

    const ivaLineHtml = order.ivaMode === 'neto'
      ? `<div class="rem-total-row" style="font-size:10.5px; color:#667068;"><span>Impuestos</span><span>IVA incluido</span></div>`
      : `
        <div class="rem-total-row"><span>Subtotal</span><span class="tabular">${fmtMoney(t.subtotal)}</span></div>
        <div class="rem-total-row"><span>IVA (16%)</span><span class="tabular">${fmtMoney(t.iva)}</span></div>
      `;

    return `
      <div class="rem-head">
        <div class="rem-company">
          ${c.logoDataUrl
            ? `<img class="rem-logo" src="${escapeHtml(c.logoDataUrl)}" alt="Logo" style="width:58px; height:48px; background:#fff;" />`
            : `<div class="rem-logo-fallback">${escapeHtml(initials(c.companyName))}</div>`
          }
          <div>
            <h3 class="rem-company-name">${escapeHtml(c.companyName)}</h3>
            <p class="rem-company-meta">
              ${c.tagline ? `${escapeHtml(c.tagline)}<br/>` : ''}
              ${c.address ? `${escapeHtml(c.address)}<br/>` : ''}
              ${[c.phone ? `Tel: ${escapeHtml(c.phone)}` : '', c.email ? escapeHtml(c.email) : ''].filter(Boolean).join(' · ')}
            </p>
          </div>
        </div>
        <div class="rem-folio-box">
          <div>
            <div class="rem-doc-type">Nota de Remisión</div>
            <div class="rem-folio-num">${escapeHtml(order.folio)}</div>
          </div>
          <div class="rem-date">${fmtDateTime(order.createdAt)}</div>
        </div>
      </div>

      ${fiscalLines.length ? `
        <div class="rem-fiscal-strip" style="margin-top:10px;">
          <div class="rem-box-title" style="margin-bottom:2px;">Datos Fiscales del Emisor</div>
          ${fiscalLines.map((ln) => `<div>${escapeHtml(ln)}</div>`).join('')}
        </div>
      ` : ''}

      <div class="rem-info-grid">
        <div class="rem-box">
          <div class="rem-box-title">Cliente Destino</div>
          <div style="font-weight:800; font-size:12.5px;">${escapeHtml(cl.business || 'Público en general')}</div>
          ${cl.contact ? `<div><strong>Recibe:</strong> ${escapeHtml(cl.contact)}</div>` : ''}
          ${cl.address ? `<div><strong>Dirección:</strong> ${escapeHtml(cl.address)}</div>` : ''}
          ${cl.ref ? `<div><strong>Ref.:</strong> ${escapeHtml(cl.ref)}</div>` : ''}
          ${cl.phone ? `<div><strong>Tel.:</strong> ${escapeHtml(cl.phone)}</div>` : ''}
          ${cl.rfc ? `<div><strong>RFC:</strong> ${escapeHtml(cl.rfc)}</div>` : ''}
        </div>
        <div class="rem-box">
          <div class="rem-box-title">Agente y Entrega</div>
          <div><strong>Agente:</strong> ${escapeHtml(c.agentName || 'No especificado')}</div>
          ${c.agentRoute ? `<div><strong>Ruta:</strong> ${escapeHtml(c.agentRoute)}</div>` : ''}
          ${c.agentPhone ? `<div><strong>WhatsApp:</strong> ${escapeHtml(c.agentPhone)}</div>` : ''}
          <div><strong>Pago:</strong> ${escapeHtml(order.paymentMethod || 'Efectivo')}</div>
          <div><strong>Entrega:</strong> ${escapeHtml(order.deliveryDate || todayInputDate())}</div>
          <div><strong>Tarifa:</strong> ${tierLabel(order.globalTier)}</div>
        </div>
      </div>

      <div class="rem-table-wrap">
        <table class="rem-table">
          <thead>
            <tr>
              <th style="text-align:center; width:44px;">Cant.</th>
              <th style="width:68px;">Und.</th>
              <th>Descripción</th>
              <th style="text-align:right; width:74px;">P. Unit.</th>
              <th style="text-align:right; width:80px;">Importe</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>

      <div class="rem-totals-area">
        <div class="rem-totals-card">
          <div class="rem-total-row"><span>Total unidades</span><span class="tabular" style="font-weight:700;">${t.totalUnits}</span></div>
          ${ivaLineHtml}
          <div class="rem-total-row final">
            <span>TOTAL</span>
            <span class="tabular">${fmtMoney(t.total)}</span>
          </div>
        </div>
        <div class="rem-amount-words">Importe con letra: ${escapeHtml(amountWords)}</div>
      </div>

      ${order.notes ? `<div class="rem-notes"><strong>Observaciones:</strong> ${escapeHtml(order.notes)}</div>` : ''}

      <div class="rem-signatures">
        <div class="rem-sig-col">
          <div class="rem-sig-img-box">
            ${order.signatureDataUrl ? `<img src="${order.signatureDataUrl}" alt="Firma de recibido" />` : ''}
          </div>
          <div><strong>Recibí de conformidad</strong></div>
          <div>${escapeHtml(cl.contact || 'Nombre y firma del cliente')}</div>
        </div>
        <div class="rem-sig-col">
          <div class="rem-sig-img-box"></div>
          <div><strong>Agente de ventas</strong></div>
          <div>${escapeHtml(c.agentName || '')}</div>
        </div>
      </div>

      ${c.footerNote ? `<div class="rem-footer-legal">${escapeHtml(c.footerNote)}</div>` : ''}
    `;
  }

  // Export Nota de Remisión as High-Res PNG
  async function downloadRemisionPng(order) {
    const c = order.company || state.settings;
    const cl = order.client || {};
    const t = order.totals;
    const accent = c.accentColor || '#7a1f2b';
    const fiscalLines = buildFiscalLines(c);

    const W = 900;
    const pad = 44;
    const items = order.items || [];
    const fiscalH = fiscalLines.length ? (34 + fiscalLines.length * 19) : 0;
    const baseHeight = 770 + fiscalH + items.length * 46 + (order.notes ? 65 : 0);

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = baseHeight;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, baseHeight);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, W, 12);

    let y = 44;
    let textStartX = pad;
    if (c.logoDataUrl) {
      try {
        const logoImg = await loadImage(c.logoDataUrl);
        const boxW = 92;
        const boxH = 74;
        const ratio = Math.min(boxW / logoImg.width, boxH / logoImg.height);
        const dw = logoImg.width * ratio;
        const dh = logoImg.height * ratio;
        ctx.drawImage(logoImg, pad + (boxW - dw) / 2, y + (boxH - dh) / 2, dw, dh);
        textStartX = pad + boxW + 16;
      } catch (_) {}
    } else {
      ctx.fillStyle = accent;
      roundRect(ctx, pad, y, 68, 68, 12);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(initials(c.companyName), pad + 34, y + 43);
      ctx.textAlign = 'left';
      textStartX = pad + 84;
    }

    ctx.fillStyle = '#161a17';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(c.companyName || '', textStartX, y + 24);
    ctx.fillStyle = '#535c55';
    ctx.font = '14px sans-serif';
    let cy = y + 46;
    if (c.tagline) { ctx.fillText(truncateText(c.tagline, 48), textStartX, cy); cy += 20; }
    if (c.address) { ctx.fillText(truncateText(c.address, 48), textStartX, cy); cy += 20; }
    const compLine = [c.phone ? `Tel: ${c.phone}` : '', c.email || ''].filter(Boolean).join(' · ');
    if (compLine) { ctx.fillText(truncateText(compLine, 48), textStartX, cy); cy += 20; }

    const fx = W - pad - 230;
    ctx.fillStyle = '#f7f6f2';
    ctx.strokeStyle = '#dcd8cd';
    ctx.lineWidth = 1.5;
    roundRect(ctx, fx, y, 230, 88, 10);
    ctx.fill(); ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = accent;
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('NOTA DE REMISIÓN', W - pad - 14, y + 24);
    ctx.fillStyle = '#161a17';
    ctx.font = 'bold 24px monospace';
    ctx.fillText(order.folio, W - pad - 14, y + 54);
    ctx.fillStyle = '#5d665f';
    ctx.font = '13px sans-serif';
    ctx.fillText(fmtDateTime(order.createdAt), W - pad - 14, y + 76);
    ctx.textAlign = 'left';

    y = Math.max(cy + 14, y + 108);
    ctx.fillStyle = accent;
    ctx.fillRect(pad, y, W - pad * 2, 3);
    y += 16;

    if (fiscalLines.length) {
      const fh = 28 + fiscalLines.length * 19;
      ctx.fillStyle = '#f8f7f3';
      ctx.strokeStyle = '#e4e0d5';
      roundRect(ctx, pad, y, W - pad * 2, fh, 9);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('DATOS FISCALES DEL EMISOR', pad + 14, y + 20);
      ctx.fillStyle = '#333b35';
      ctx.font = '12.5px sans-serif';
      fiscalLines.forEach((ln, idx) => {
        ctx.fillText(truncateText(ln, 96), pad + 14, y + 39 + idx * 19);
      });
      y += fh + 14;
    }

    const boxGap = 16;
    const leftW = Math.floor((W - pad * 2 - boxGap) * 0.58);
    const rightW = W - pad * 2 - boxGap - leftW;
    const boxH = 132;

    ctx.fillStyle = '#faf9f6';
    ctx.strokeStyle = '#e4e0d5';
    roundRect(ctx, pad, y, leftW, boxH, 10);
    ctx.fill(); ctx.stroke();
    roundRect(ctx, pad + leftW + boxGap, y, rightW, boxH, 10);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('CLIENTE DESTINO', pad + 14, y + 22);
    ctx.fillStyle = '#161a17';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(truncateText(cl.business || '', 44), pad + 14, y + 44);
    ctx.fillStyle = '#404842';
    ctx.font = '13.5px sans-serif';
    ctx.fillText(truncateText(`Recibe: ${cl.contact || ''} ${cl.phone ? '· ' + cl.phone : ''}`, 56), pad + 14, y + 66);
    ctx.fillText(truncateText(`Dir.: ${cl.address || ''}`, 56), pad + 14, y + 86);
    if (cl.ref) ctx.fillText(truncateText(`Ref.: ${cl.ref}`, 56), pad + 14, y + 106);
    if (cl.rfc) ctx.fillText(`RFC: ${cl.rfc}`, pad + 14, y + 124);

    const rx = pad + leftW + boxGap + 14;
    ctx.fillStyle = accent;
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('AGENTE Y ENTREGA', rx, y + 22);
    ctx.fillStyle = '#161a17';
    ctx.font = '13.5px sans-serif';
    ctx.fillText(`Agente: ${truncateText(c.agentName || '', 28)}`, rx, y + 46);
    ctx.fillText(`Ruta: ${truncateText(c.agentRoute || '-', 28)}`, rx, y + 66);
    ctx.fillText(`Pago: ${order.paymentMethod || 'Efectivo'}`, rx, y + 86);
    ctx.fillText(`Entrega: ${order.deliveryDate || ''}`, rx, y + 106);
    ctx.fillText(`Tarifa: ${tierLabel(order.globalTier)}`, rx, y + 124);

    y += boxH + 20;

    ctx.fillStyle = accent;
    roundRect(ctx, pad, y, W - pad * 2, 34, 6);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('CANT.', pad + 12, y + 22);
    ctx.fillText('UND.', pad + 72, y + 22);
    ctx.fillText('DESCRIPCIÓN', pad + 178, y + 22);
    ctx.textAlign = 'right';
    ctx.fillText('P. UNIT.', W - pad - 130, y + 22);
    ctx.fillText('IMPORTE', W - pad - 14, y + 22);
    ctx.textAlign = 'left';
    y += 34;

    items.forEach((item, idx) => {
      const rowH = 44;
      if (idx % 2 === 1) {
        ctx.fillStyle = '#faf9f5';
        ctx.fillRect(pad, y, W - pad * 2, rowH);
      }
      ctx.fillStyle = '#161a17';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(String(item.qty), pad + 18, y + 26);
      ctx.font = '12.5px sans-serif';
      ctx.fillStyle = '#4e5650';
      ctx.fillText(truncateText(item.unit, 13), pad + 72, y + 26);
      ctx.fillStyle = '#161a17';
      ctx.font = 'bold 13.5px sans-serif';
      ctx.fillText(truncateText(`${item.name} [${tierShort(item.tier)}]`, 44), pad + 178, y + 24);
      if (item.sku) {
        ctx.fillStyle = '#757e77';
        ctx.font = '11px monospace';
        ctx.fillText(item.sku, pad + 178, y + 39);
      }
      ctx.textAlign = 'right';
      ctx.fillStyle = '#333b35';
      ctx.font = '14px sans-serif';
      ctx.fillText(fmtMoney(item.unitPrice), W - pad - 130, y + 26);
      ctx.fillStyle = '#161a17';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(fmtMoney(item.lineTotal), W - pad - 14, y + 26);
      ctx.textAlign = 'left';

      ctx.strokeStyle = '#ece9e1';
      ctx.beginPath();
      ctx.moveTo(pad, y + rowH);
      ctx.lineTo(W - pad, y + rowH);
      ctx.stroke();
      y += rowH;
    });

    y += 18;
    const totW = 300;
    const totX = W - pad - totW;
    const totH = order.ivaMode === 'neto' ? 92 : 124;
    ctx.fillStyle = '#f8f7f3';
    ctx.strokeStyle = '#dfdbd0';
    roundRect(ctx, totX, y, totW, totH, 10);
    ctx.fill(); ctx.stroke();

    let ty = y + 26;
    ctx.font = '14px sans-serif';
    ctx.fillStyle = '#4e5650';
    ctx.fillText('Total unidades:', totX + 14, ty);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#161a17';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(String(t.totalUnits), totX + totW - 14, ty);
    ctx.textAlign = 'left';
    ty += 24;

    if (order.ivaMode === 'neto') {
      ctx.fillStyle = '#677069';
      ctx.font = '12.5px sans-serif';
      ctx.fillText('Impuestos: IVA incluido', totX + 14, ty);
      ty += 12;
    } else {
      ctx.fillStyle = '#4e5650';
      ctx.font = '14px sans-serif';
      ctx.fillText('Subtotal:', totX + 14, ty);
      ctx.textAlign = 'right';
      ctx.fillText(fmtMoney(t.subtotal), totX + totW - 14, ty);
      ctx.textAlign = 'left';
      ty += 22;
      ctx.fillText('IVA (16%):', totX + 14, ty);
      ctx.textAlign = 'right';
      ctx.fillText(fmtMoney(t.iva), totX + totW - 14, ty);
      ctx.textAlign = 'left';
      ty += 14;
    }

    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(totX + 14, ty);
    ctx.lineTo(totX + totW - 14, ty);
    ctx.stroke();

    ty += 24;
    ctx.fillStyle = accent;
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('TOTAL:', totX + 14, ty);
    ctx.textAlign = 'right';
    ctx.fillText(fmtMoney(t.total), totX + totW - 14, ty);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#4e5650';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('IMPORTE CON LETRA:', pad, y + 24);
    ctx.font = '13px sans-serif';
    wrapText(ctx, numberToSpanishWords(t.total), pad, y + 46, W - pad * 2 - totW - 24, 19);

    y += totH + 22;
    if (order.notes) {
      ctx.fillStyle = '#faf9f6';
      ctx.fillRect(pad, y, W - pad * 2, 46);
      ctx.fillStyle = accent;
      ctx.fillRect(pad, y, 4, 46);
      ctx.fillStyle = '#333b35';
      ctx.font = '13px sans-serif';
      ctx.fillText(truncateText(`Observaciones: ${order.notes}`, 92), pad + 14, y + 28);
      y += 62;
    }

    const sigY = y + 14;
    const sigColW = 320;
    const leftSigX = pad + 40;
    const rightSigX = W - pad - sigColW - 40;

    if (order.signatureDataUrl) {
      try {
        const sigImg = await loadImage(order.signatureDataUrl);
        ctx.drawImage(sigImg, leftSigX + 55, sigY, 210, 62);
      } catch (_) {}
    }

    ctx.strokeStyle = '#8b938d';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(leftSigX, sigY + 68);
    ctx.lineTo(leftSigX + sigColW, sigY + 68);
    ctx.moveTo(rightSigX, sigY + 68);
    ctx.lineTo(rightSigX + sigColW, sigY + 68);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#252b27';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('Recibí de conformidad', leftSigX + sigColW / 2, sigY + 88);
    ctx.fillText('Agente de ventas', rightSigX + sigColW / 2, sigY + 88);
    ctx.fillStyle = '#5f6861';
    ctx.font = '12px sans-serif';
    ctx.fillText(cl.contact || 'Cliente', leftSigX + sigColW / 2, sigY + 106);
    ctx.fillText(c.agentName || '', rightSigX + sigColW / 2, sigY + 106);

    if (c.footerNote) {
      ctx.fillStyle = '#707872';
      ctx.font = '11.5px sans-serif';
      ctx.fillText(truncateText(c.footerNote, 118), W / 2, sigY + 142);
    }

    const link = document.createElement('a');
    link.download = `Nota_${order.folio.replace(/[^a-zA-Z0-9-_]/g, '')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast(`Imagen ${link.download} descargada`);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function truncateText(text, max) {
    const s = String(text || '');
    return s.length > max ? s.slice(0, max - 1) + '…' : s;
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text).split(' ');
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + ' ';
      if (ctx.measureText(test).width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, y);
        line = words[i] + ' ';
        y += lineHeight;
      } else {
        line = test;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), x, y);
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function buildWhatsAppText(order) {
    const c = order.company || state.settings;
    const cl = order.client || {};
    const t = order.totals;
    const fiscal = buildFiscalLines(c);
    const lines = [
      `*NOTA DE REMISIÓN ${order.folio}*`,
      `*${c.companyName}*`,
      ...(fiscal.length ? fiscal : []),
      `Fecha: ${fmtDateTime(order.createdAt)}`,
      `Agente: ${c.agentName}${c.agentRoute ? ` (${c.agentRoute})` : ''}`,
      ``,
      `*Cliente destino:* ${cl.business || ''}`,
      cl.contact ? `Recibe: ${cl.contact}` : '',
      cl.address ? `Dirección: ${cl.address}` : '',
      cl.ref ? `Ref.: ${cl.ref}` : '',
      ``,
      `*Detalle del pedido:*`,
      ...(order.items || []).map((i) => `• ${i.qty} ${i.unit} — ${i.name} [${tierShort(i.tier)}] (${fmtMoney(i.unitPrice)} c/u) = *${fmtMoney(i.lineTotal)}*`),
      ``,
      order.ivaMode !== 'neto' ? `Subtotal: ${fmtMoney(t.subtotal)}\nIVA (16%): ${fmtMoney(t.iva)}` : `Impuestos: Precios netos (IVA incluido)`,
      `*TOTAL: ${fmtMoney(t.total)} MXN* (${t.totalUnits} uds.)`,
      `Forma de pago: ${order.paymentMethod}`,
      order.notes ? `Notas: ${order.notes}` : ''
    ].filter((line) => line !== '');
    return lines.join('\n');
  }

  // =====================================================
  // MODALS, NAVIGATION & CSV
  // =====================================================
  function openModal(id) { $(id).classList.add('open'); }
  function closeModal(id) { $(id).classList.remove('open'); }

  function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.tab-view').forEach((v) => v.classList.toggle('active', v.id === `view-${tab}`));
    document.querySelectorAll('.nav-item').forEach((n) => n.classList.toggle('active', n.dataset.tab === tab));
    renderFloatingBar();
    if (tab === 'historial') renderHistory();
    if (tab === 'gestion') {
      renderManageProducts();
      renderManageClients();
    }
    if (tab === 'config') renderSettingsForm();
  }

  function exportCatalogCsv() {
    const header = ['SKU', 'Nombre', 'Categoria', 'Unidad', 'Menudeo', 'Mayoreo', 'Especial'];
    const rows = state.products.map((p) =>
      [p.sku, p.name, p.category, p.unit, p.menudeo, p.mayoreo, p.especial]
        .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = '\uFEFF' + [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'catalogo_extrema_pasion.csv';
    a.click();
    showToast('Catálogo exportado a CSV');
  }

  function parseCsvLine(line) {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
        else inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        out.push(cur.trim()); cur = '';
      } else cur += ch;
    }
    out.push(cur.trim());
    return out;
  }

  function importCatalogCsv(file) {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '').replace(/^\uFEFF/, '');
      const lines = text.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) {
        showToast('El CSV debe tener encabezado y al menos un producto');
        return;
      }
      let added = 0;
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i]);
        if (cols.length < 5) continue;
        const [sku, name, category, unit, men, may, esp] = cols;
        if (!name) continue;
        const m = parseFloat(men) || 0;
        const my = parseFloat(may) || m;
        const es = parseFloat(esp) || my;
        state.products.push({
          id: uid('ep'),
          sku: sku || '',
          name,
          category: category || 'General',
          unit: unit || 'botella 750ml',
          menudeo: m,
          mayoreo: my,
          especial: es,
          imageDataUrl: ''
        });
        added++;
      }
      saveState();
      renderCategories();
      renderOrderCatalog();
      renderManageProducts();
      showToast(`${added} productos importados`);
    };
    reader.readAsText(file);
  }

  // =====================================================
  // EVENT WIRING
  // =====================================================
  function bindEvents() {
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.remove('open');
      });
    });

    $('order-client-select').addEventListener('change', (e) => {
      draft.clientId = e.target.value;
      const client = state.clients.find((c) => c.id === draft.clientId);
      if (client && client.preferredTier && client.preferredTier !== draft.globalTier) {
        setGlobalTier(client.preferredTier);
        showToast(`Tarifa ajustada a ${tierLabel(client.preferredTier)} (${client.business})`);
      }
      renderSelectedClientPreview();
    });

    $('btn-edit-selected-client').addEventListener('click', () => {
      const client = state.clients.find((c) => c.id === draft.clientId);
      openClientModal(client || null);
    });

    $('btn-toggle-quick-client').addEventListener('click', () => {
      const form = $('quick-client-form');
      form.hidden = !form.hidden;
      if (!form.hidden) $('qc-business').focus();
    });

    $('btn-cancel-quick-client').addEventListener('click', () => { $('quick-client-form').hidden = true; });

    $('btn-save-quick-client').addEventListener('click', () => {
      const business = $('qc-business').value.trim();
      const contact = $('qc-contact').value.trim();
      const address = $('qc-address').value.trim();
      if (!business || !contact || !address) {
        showToast('Completa negocio, contacto y dirección');
        return;
      }
      const newClient = {
        id: uid('cli'),
        business,
        contact,
        phone: $('qc-phone').value.trim(),
        address,
        ref: $('qc-ref').value.trim(),
        rfc: $('qc-rfc').value.trim().toUpperCase(),
        preferredTier: draft.globalTier
      };
      state.clients.unshift(newClient);
      draft.clientId = newClient.id;
      saveState();

      ['qc-business', 'qc-contact', 'qc-phone', 'qc-address', 'qc-ref', 'qc-rfc'].forEach((id) => { $(id).value = ''; });
      $('quick-client-form').hidden = true;
      renderClientPicker();
      renderManageClients();
      showToast(`Cliente "${business}" guardado`);
    });

    document.querySelectorAll('.tier-btn').forEach((btn) => {
      btn.addEventListener('click', () => setGlobalTier(btn.dataset.tier));
    });

    document.querySelectorAll('.iva-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        draft.ivaMode = btn.dataset.iva;
        renderTierAndIvaControls();
        renderFloatingBar();
      });
    });

    $('catalog-search').addEventListener('input', renderOrderCatalog);
    $('category-strip').addEventListener('click', (e) => {
      const chip = e.target.closest('.cat-chip');
      if (!chip) return;
      selectedCategory = chip.dataset.category;
      renderCategories();
      renderOrderCatalog();
    });

    $('btn-clear-cart').addEventListener('click', () => {
      draft.items = {};
      renderOrderCatalog();
      renderFloatingBar();
      showToast('Pedido limpiado');
    });

    $('order-product-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      if (action === 'inc') adjustCartQty(id, 1);
      else if (action === 'dec') adjustCartQty(id, -1);
      else if (action === 'item-tier' && draft.items[id]) {
        const tier = btn.dataset.tier;
        draft.items[id].tier = tier;
        draft.items[id].manualTier = true;
        if (tier === 'especial' && draft.items[id].customPrice === null) {
          const p = state.products.find((x) => x.id === id);
          draft.items[id].customPrice = p ? p.especial : 0;
        }
        renderOrderCatalog();
        renderFloatingBar();
      }
    });

    $('order-product-list').addEventListener('input', (e) => {
      const el = e.target;
      const action = el.dataset.action;
      const id = el.dataset.id;
      if (!action || !id || !draft.items[id]) return;
      if (action === 'set-qty') {
        const val = parseInt(el.value, 10);
        if (Number.isFinite(val) && val > 0) {
          draft.items[id].qty = val;
          updateProductCardSubtotal(id);
          renderFloatingBar();
        }
      } else if (action === 'custom-price') {
        const val = parseFloat(el.value);
        draft.items[id].customPrice = Number.isFinite(val) && val >= 0 ? val : 0;
        updateProductCardSubtotal(id);
        renderFloatingBar();
      }
    });

    $('btn-open-checkout').addEventListener('click', openCheckoutModal);

    $('checkout-items-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-checkout-remove]');
      if (!btn) return;
      delete draft.items[btn.dataset.checkoutRemove];
      renderOrderCatalog();
      renderFloatingBar();
      renderCheckoutItemsAndTotals();
    });

    $('btn-emit-remision').addEventListener('click', emitRemision);
    $('btn-rem-print').addEventListener('click', () => window.print());
    $('btn-rem-png').addEventListener('click', () => {
      if (activeRemisionOrder) downloadRemisionPng(activeRemisionOrder);
    });
    $('btn-rem-whatsapp').addEventListener('click', () => {
      if (!activeRemisionOrder) return;
      const text = encodeURIComponent(buildWhatsAppText(activeRemisionOrder));
      const phone = String(activeRemisionOrder.client?.phone || '').replace(/\D/g, '');
      const fullPhone = phone.length === 10 ? `52${phone}` : phone;
      window.open(fullPhone ? `https://wa.me/${fullPhone}?text=${text}` : `https://wa.me/?text=${text}`, '_blank', 'noopener');
    });
    $('btn-rem-copy').addEventListener('click', async () => {
      if (!activeRemisionOrder) return;
      const text = buildWhatsAppText(activeRemisionOrder);
      try {
        await navigator.clipboard.writeText(text);
        showToast('Resumen copiado al portapapeles');
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast('Resumen copiado');
      }
    });

    $('history-search').addEventListener('input', renderHistory);
    $('history-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-history-action]');
      if (!btn) return;
      const order = state.orders.find((o) => o.id === btn.dataset.orderId);
      if (!order) return;
      const act = btn.dataset.historyAction;
      if (act === 'view') {
        openRemisionModal(order);
      } else if (act === 'duplicate') {
        draft.items = {};
        draft.globalTier = order.globalTier || 'menudeo';
        draft.ivaMode = order.ivaMode || 'neto';
        if (state.clients.some((c) => c.id === order.client?.id)) draft.clientId = order.client.id;
        (order.items || []).forEach((it) => {
          if (state.products.some((p) => p.id === it.productId)) {
            draft.items[it.productId] = {
              productId: it.productId,
              qty: it.qty,
              tier: it.tier,
              customPrice: it.customPrice ?? null,
              manualTier: true
            };
          }
        });
        renderClientPicker();
        renderTierAndIvaControls();
        renderOrderCatalog();
        renderFloatingBar();
        switchTab('pedido');
        showToast(`Pedido ${order.folio} cargado para editar`);
      } else if (act === 'delete') {
        state.orders = state.orders.filter((o) => o.id !== order.id);
        saveState();
        renderHistory();
        showToast('Remisión eliminada del historial');
      }
    });

    document.querySelectorAll('.subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentManageSubtab = btn.dataset.subtab;
        document.querySelectorAll('.subtab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        $('manage-products-pane').hidden = currentManageSubtab !== 'products';
        $('manage-clients-pane').hidden = currentManageSubtab !== 'clients';
      });
    });

    // Products management & 1-tap photo upload
    $('manage-product-search').addEventListener('input', renderManageProducts);
    $('btn-add-product').addEventListener('click', () => openProductModal(null));
    $('btn-export-csv').addEventListener('click', exportCatalogCsv);
    $('input-import-csv').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) importCatalogCsv(file);
      e.target.value = '';
    });

    $('input-quick-prod-photo').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      const targetId = quickPhotoTargetProductId;
      e.target.value = '';
      if (!file || !targetId) return;
      try {
        const compressed = await compressImageFile(file, 420, 0.82);
        const prod = state.products.find((p) => p.id === targetId);
        if (prod) {
          prod.imageDataUrl = compressed;
          saveState();
          renderOrderCatalog();
          renderManageProducts();
          showToast(`Foto actualizada para ${prod.name}`);
        }
      } catch (_) {
        showToast('No se pudo procesar la imagen');
      }
    });

    $('manage-product-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-prod-action]');
      if (!btn) return;
      const p = state.products.find((x) => x.id === btn.dataset.id);
      if (!p) return;
      const act = btn.dataset.prodAction;
      if (act === 'photo') {
        quickPhotoTargetProductId = p.id;
        $('input-quick-prod-photo').click();
      } else if (act === 'edit') {
        openProductModal(p);
      } else if (act === 'delete') {
        state.products = state.products.filter((x) => x.id !== p.id);
        delete draft.items[p.id];
        saveState();
        renderCategories();
        renderOrderCatalog();
        renderManageProducts();
        renderFloatingBar();
        showToast('Producto eliminado');
      }
    });

    $('input-prod-photo').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      try {
        editingProductPhotoDataUrl = await compressImageFile(file, 420, 0.82);
        renderProductPhotoPreview();
        showToast('Foto lista (guarda el producto para aplicar)');
      } catch (_) {
        showToast('No se pudo leer la imagen');
      }
    });

    $('btn-remove-prod-photo').addEventListener('click', () => {
      editingProductPhotoDataUrl = '';
      renderProductPhotoPreview();
    });

    $('product-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('prod-id').value;
      const prodData = {
        id: id || uid('ep'),
        name: $('prod-name').value.trim(),
        sku: $('prod-sku').value.trim().toUpperCase(),
        unit: $('prod-unit').value.trim() || 'botella 750ml',
        category: $('prod-category').value.trim() || 'General',
        menudeo: parseFloat($('prod-menudeo').value) || 0,
        mayoreo: parseFloat($('prod-mayoreo').value) || 0,
        especial: parseFloat($('prod-especial').value) || 0,
        imageDataUrl: editingProductPhotoDataUrl || ''
      };
      if (id) {
        const idx = state.products.findIndex((x) => x.id === id);
        if (idx >= 0) state.products[idx] = prodData;
      } else {
        state.products.unshift(prodData);
      }
      saveState();
      closeModal('product-modal');
      renderCategories();
      renderOrderCatalog();
      renderManageProducts();
      renderFloatingBar();
      showToast(id ? 'Producto actualizado' : 'Nuevo producto agregado');
    });

    // Clients management
    $('manage-client-search').addEventListener('input', renderManageClients);
    $('btn-add-client').addEventListener('click', () => openClientModal(null));
    $('manage-client-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cli-action]');
      if (!btn) return;
      const c = state.clients.find((x) => x.id === btn.dataset.id);
      if (!c) return;
      if (btn.dataset.cliAction === 'edit') openClientModal(c);
      else if (btn.dataset.cliAction === 'delete') {
        state.clients = state.clients.filter((x) => x.id !== c.id);
        saveState();
        renderClientPicker();
        renderManageClients();
        showToast('Cliente eliminado');
      }
    });

    $('client-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('cli-id').value;
      const cliData = {
        id: id || uid('cli'),
        business: $('cli-business').value.trim(),
        contact: $('cli-contact').value.trim(),
        phone: $('cli-phone').value.trim(),
        address: $('cli-address').value.trim(),
        ref: $('cli-ref').value.trim(),
        rfc: $('cli-rfc').value.trim().toUpperCase(),
        preferredTier: $('cli-tier').value || 'menudeo'
      };
      if (id) {
        const idx = state.clients.findIndex((x) => x.id === id);
        if (idx >= 0) state.clients[idx] = cliData;
      } else {
        state.clients.unshift(cliData);
        draft.clientId = cliData.id;
      }
      saveState();
      closeModal('client-modal');
      renderClientPicker();
      renderManageClients();
      showToast(id ? 'Cliente actualizado' : 'Cliente guardado');
    });

    // Settings, Brand Logo & Fiscal Info
    $('accent-swatches').addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch-btn');
      if (!btn) return;
      state.settings.accentColor = btn.dataset.color;
      applyAccentColor(btn.dataset.color);
      renderSettingsForm();
    });

    ['cfg-show-fiscal', 'cfg-fiscal-name', 'cfg-rfc', 'cfg-fiscal-regime', 'cfg-fiscal-address'].forEach((id) => {
      $(id).addEventListener('input', updateFiscalStatusBadge);
      $(id).addEventListener('change', updateFiscalStatusBadge);
    });

    $('input-logo-upload').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      try {
        state.settings.logoDataUrl = await compressImageFile(file, 360, 0.88);
        saveState();
        renderHeader();
        renderSettingsForm();
        showToast('Logotipo actualizado');
      } catch (_) {
        showToast('No se pudo cargar el logotipo');
      }
    });

    $('btn-remove-logo').addEventListener('click', () => {
      state.settings.logoDataUrl = '';
      saveState();
      renderHeader();
      renderSettingsForm();
      showToast('Logotipo quitado');
    });

    $('settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.settings = {
        ...state.settings,
        companyName: $('cfg-company').value.trim() || 'Extrema Pasión',
        tagline: $('cfg-tagline').value.trim(),
        phone: $('cfg-phone').value.trim(),
        address: $('cfg-address').value.trim(),
        email: $('cfg-email').value.trim(),
        showFiscalOnNote: $('cfg-show-fiscal').checked,
        fiscalName: $('cfg-fiscal-name').value.trim(),
        rfc: $('cfg-rfc').value.trim().toUpperCase(),
        fiscalRegime: $('cfg-fiscal-regime').value.trim(),
        fiscalAddress: $('cfg-fiscal-address').value.trim(),
        fiscalZip: $('cfg-fiscal-zip').value.trim(),
        fiscalEmail: $('cfg-fiscal-email').value.trim(),
        agentName: $('cfg-agent-name').value.trim() || 'Agente de Ventas',
        agentPhone: $('cfg-agent-phone').value.trim(),
        agentRoute: $('cfg-agent-route').value.trim(),
        folioPrefix: $('cfg-folio-prefix').value.trim() || 'EP-',
        nextFolio: Math.max(1, parseInt($('cfg-next-folio').value, 10) || 1),
        footerNote: $('cfg-footer-note').value.trim()
      };
      saveState();
      renderHeader();
      updateFiscalStatusBadge();
      showToast('Personalización e información fiscal guardadas');
    });

    $('btn-preview-sample-remision').addEventListener('click', () => {
      const sampleClient = state.clients[0] || {
        business: 'Vinatería La Antigua',
        contact: 'Sr. Alejandro Ruiz',
        phone: '33 2190 3341',
        address: 'Av. Vallarta 1420, Col. Americana, Guadalajara, Jal.',
        ref: 'Local esquina'
      };
      const sampleProducts = [state.products[0], state.products[15] || state.products[1], state.products[24] || state.products[2]].filter(Boolean);
      const sampleItems = sampleProducts.map((p, idx) => {
        const tier = idx === 0 ? 'menudeo' : idx === 1 ? 'mayoreo' : 'especial';
        const price = getProductBasePrice(p, tier);
        return {
          productId: p.id,
          sku: p.sku,
          name: p.name,
          unit: p.unit,
          qty: idx + 2,
          tier,
          unitPrice: price,
          lineTotal: +(price * (idx + 2)).toFixed(2)
        };
      });
      // Read live unsaved fiscal/company values for preview too
      const previewCompany = {
        ...state.settings,
        companyName: $('cfg-company').value.trim() || state.settings.companyName,
        showFiscalOnNote: $('cfg-show-fiscal').checked,
        fiscalName: $('cfg-fiscal-name').value.trim(),
        rfc: $('cfg-rfc').value.trim().toUpperCase(),
        fiscalRegime: $('cfg-fiscal-regime').value.trim(),
        fiscalAddress: $('cfg-fiscal-address').value.trim(),
        fiscalZip: $('cfg-fiscal-zip').value.trim(),
        fiscalEmail: $('cfg-fiscal-email').value.trim()
      };
      openRemisionModal({
        id: 'preview',
        folio: `${state.settings.folioPrefix || 'EP-'}${state.settings.nextFolio || 1}`,
        createdAt: new Date().toISOString(),
        deliveryDate: todayInputDate(),
        paymentMethod: 'Efectivo',
        notes: 'Vista previa de tu Nota de Remisión Extrema Pasión.',
        globalTier: 'menudeo',
        ivaMode: draft.ivaMode,
        company: previewCompany,
        client: sampleClient,
        items: sampleItems,
        totals: computeTotals(sampleItems, draft.ivaMode),
        signatureDataUrl: ''
      });
    });

    $('btn-backup-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `respaldo_extrema_pasion_${todayInputDate()}.json`;
      a.click();
      showToast('Respaldo JSON descargado');
    });

    $('input-restore-json').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          if (!parsed.settings || !Array.isArray(parsed.products)) throw new Error('Formato inválido');
          state = {
            settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
            clients: Array.isArray(parsed.clients) ? parsed.clients : [],
            products: parsed.products,
            orders: Array.isArray(parsed.orders) ? parsed.orders : []
          };
          saveState();
          draft.items = {};
          renderAll();
          showToast('Datos restaurados correctamente');
        } catch (_) {
          showToast('Archivo JSON inválido');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
  }

  function setGlobalTier(tier) {
    draft.globalTier = tier;
    Object.values(draft.items).forEach((ci) => {
      if (!ci.manualTier) {
        ci.tier = tier;
        if (tier === 'especial' && ci.customPrice === null) {
          const p = state.products.find((x) => x.id === ci.productId);
          ci.customPrice = p ? p.especial : 0;
        }
      }
    });
    renderTierAndIvaControls();
    renderOrderCatalog();
    renderFloatingBar();
  }

  function adjustCartQty(productId, delta) {
    const prod = state.products.find((p) => p.id === productId);
    if (!prod) return;
    const existing = draft.items[productId];
    if (!existing && delta > 0) {
      draft.items[productId] = {
        productId,
        qty: 1,
        tier: draft.globalTier,
        customPrice: draft.globalTier === 'especial' ? prod.especial : null,
        manualTier: false
      };
    } else if (existing) {
      existing.qty += delta;
      if (existing.qty <= 0) delete draft.items[productId];
    }
    renderOrderCatalog();
    renderFloatingBar();
  }

  function updateProductCardSubtotal(productId) {
    const card = document.querySelector(`.product-card[data-product-id="${CSS.escape(productId)}"]`);
    const ci = draft.items[productId];
    const prod = state.products.find((p) => p.id === productId);
    if (!card || !ci || !prod) return;
    const unitPrice = getItemUnitPrice(prod, ci);
    const subEl = card.querySelector('.line-subtotal');
    if (subEl) subEl.textContent = fmtMoney(unitPrice * ci.qty);
    const espTag = card.querySelector('.price-tag.active-especial');
    if (espTag && ci.tier === 'especial') espTag.textContent = `Esp ${fmtMoney(unitPrice)}`;
  }

  function openProductModal(prod) {
    $('product-modal-title').textContent = prod ? 'Editar producto' : 'Nuevo producto';
    $('prod-id').value = prod?.id || '';
    $('prod-name').value = prod?.name || '';
    $('prod-sku').value = prod?.sku || '';
    $('prod-unit').value = prod?.unit || 'botella 750ml';
    $('prod-category').value = prod?.category || '';
    $('prod-menudeo').value = prod?.menudeo ?? '';
    $('prod-mayoreo').value = prod?.mayoreo ?? '';
    $('prod-especial').value = prod?.especial ?? '';
    editingProductPhotoDataUrl = prod?.imageDataUrl || '';
    renderProductPhotoPreview();
    openModal('product-modal');
  }

  function openClientModal(cli) {
    $('client-modal-title').textContent = cli ? 'Editar cliente' : 'Nuevo cliente';
    $('cli-id').value = cli?.id || '';
    $('cli-business').value = cli?.business || '';
    $('cli-contact').value = cli?.contact || '';
    $('cli-phone').value = cli?.phone || '';
    $('cli-address').value = cli?.address || '';
    $('cli-ref').value = cli?.ref || '';
    $('cli-rfc').value = cli?.rfc || '';
    $('cli-tier').value = cli?.preferredTier || 'menudeo';
    openModal('client-modal');
  }

  function renderAll() {
    renderHeader();
    renderClientPicker();
    renderTierAndIvaControls();
    renderCategories();
    renderOrderCatalog();
    renderFloatingBar();
    renderHistory();
    renderManageProducts();
    renderManageClients();
    renderSettingsForm();
  }

  let deferredInstallPrompt = null;

  function initPwaInstall() {
    const btn = $('btn-install-app');
    const badge = $('install-status-badge');
    if (!btn) return;

    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) {
      if (badge) { badge.textContent = 'App instalada'; badge.className = 'badge badge-mayoreo'; }
      btn.textContent = 'Ya está instalada en este celular';
      btn.disabled = true;
      btn.style.opacity = '0.65';
      return;
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (badge) badge.textContent = 'Lista para instalar';
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      if (badge) badge.textContent = 'App instalada';
      btn.textContent = 'Ya está instalada en este celular';
      btn.disabled = true;
      showToast('Extrema Pasión instalada en tu celular');
    });

    btn.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        if (choice && choice.outcome === 'accepted') {
          showToast('Instalando Extrema Pasión...');
        }
      } else {
        openModal('install-modal');
      }
    });
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  bindEvents();
  initSignaturePad();
  initPwaInstall();
  renderAll();
})();
