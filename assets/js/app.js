/**
 * Cortes & Origen — Lógica interactiva de catálogo, filtros, carrito y WhatsApp
 */

const WHATSAPP_NUMBER = '51999888777';

const PRODUCTS = [
  // ================= CARNES NACIONALES =================
  {
    id: 'nac-lomo-fino',
    name: 'Lomo Fino de Res',
    category: 'nacional',
    originBadge: 'Nacional',
    presentation: 'Empacado al vacío · Pieza limpia',
    pricePerKg: 58.00,
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=800&q=80',
    description: 'El corte más tierno de la res, ideal para medallones, lomo saltado gourmet o a la parrilla.'
  },
  {
    id: 'nac-bife-ancho',
    name: 'Bife Ancho Nacional',
    category: 'nacional',
    originBadge: 'Nacional',
    presentation: 'Empacado al vacío · Madurado',
    pricePerKg: 46.00,
    image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=800&q=80',
    description: 'Excelente infiltración de grasa que aporta jugosidad y sabor intenso a la brasa.'
  },
  {
    id: 'nac-bife-angosto',
    name: 'Bife Angosto Nacional',
    category: 'nacional',
    originBadge: 'Nacional',
    presentation: 'Empacado al vacío · Corte parejo',
    pricePerKg: 44.00,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
    description: 'Corte magro con cordón de grasa lateral que sella perfecto en parrilla o sartén.'
  },
  {
    id: 'nac-asado-tira',
    name: 'Asado de Tira',
    category: 'nacional',
    originBadge: 'Nacional',
    presentation: 'Empacado al vacío · Con hueso',
    pricePerKg: 34.00,
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80',
    description: 'Costilla de res cortada transversalmente, infaltable en parrillas y cocciones lentas.'
  },
  {
    id: 'nac-cadera',
    name: 'Cadera / Cuadril',
    category: 'nacional',
    originBadge: 'Nacional',
    presentation: 'Fresco o al vacío · Porcionado',
    pricePerKg: 36.00,
    image: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=800&q=80',
    description: 'Corte versátil y rendidor para bistecs, milanesas y parrilla diaria.'
  },
  {
    id: 'nac-huachalomo',
    name: 'Huachalomo',
    category: 'nacional',
    originBadge: 'Nacional',
    presentation: 'Empacado al vacío · Fresco',
    pricePerKg: 32.00,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    description: 'Corte jugoso con vetas naturales, perfecto para guisos, estofados y parrilla.'
  },
  {
    id: 'nac-falda',
    name: 'Falda de Res',
    category: 'nacional',
    originBadge: 'Nacional',
    presentation: 'Fresco por kg · Seleccionado',
    pricePerKg: 26.00,
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80',
    description: 'Ideal para caldos concentrados, sancochados, mechada y preparaciones criollas.'
  },
  {
    id: 'nac-molida',
    name: 'Carne Molida Especial',
    category: 'nacional',
    originBadge: 'Nacional',
    presentation: 'Empacado al vacío · 90/10 magra',
    pricePerKg: 28.00,
    image: 'https://images.unsplash.com/photo-1588347818036-558601350947?auto=format&fit=crop&w=800&q=80',
    description: 'Molida fresca del día con bajo porcentaje de grasa para hamburguesas y salsas.'
  },

  // ================= CARNES IMPORTADAS =================
  {
    id: 'imp-entrana',
    name: 'Entraña Fina',
    category: 'importado',
    originBadge: 'Importado · Argentina',
    presentation: 'Empacado al vacío · Angus',
    pricePerKg: 74.00,
    image: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=800&q=80',
    description: 'Corte delgado de sabor intenso y textura tierna, favorito de la parrilla argentina.'
  },
  {
    id: 'imp-picana',
    name: 'Picaña (Tapa de Cuadril)',
    category: 'importado',
    originBadge: 'Importado · Brasil',
    presentation: 'Empacado al vacío · Selección',
    pricePerKg: 66.00,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
    description: 'Triangular con capa de grasa uniforme que garantiza máxima jugosidad al corte.'
  },
  {
    id: 'imp-tomahawk',
    name: 'Tomahawk Steak',
    category: 'importado',
    originBadge: 'Importado · EE.UU. Prime',
    presentation: 'Empacado al vacío · Con hueso largo',
    pricePerKg: 118.00,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    description: 'Imponente bife ancho con costilla limpia, marmoleo superior y presentación de lujo.'
  },
  {
    id: 'imp-ribeye',
    name: 'Ribeye Choice / Prime',
    category: 'importado',
    originBadge: 'Importado · EE.UU.',
    presentation: 'Empacado al vacío · Alto marmoleo',
    pricePerKg: 98.00,
    image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=800&q=80',
    description: 'Suavidad excepcional gracias a su grasa intramuscular fina y pareja.'
  },
  {
    id: 'imp-new-york',
    name: 'New York Strip',
    category: 'importado',
    originBadge: 'Importado · Uruguay',
    presentation: 'Empacado al vacío · Angus',
    pricePerKg: 82.00,
    image: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=800&q=80',
    description: 'Equilibrio perfecto entre firmeza, sabor cárnico profundo y terneza.'
  },
  {
    id: 'imp-tbone',
    name: 'T-Bone Steak',
    category: 'importado',
    originBadge: 'Importado · Argentina',
    presentation: 'Empacado al vacío · Corte 1.5"',
    pricePerKg: 89.00,
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=800&q=80',
    description: 'Dos cortes en uno: la suavidad del lomo fino y el carácter del bife angosto.'
  },

  // ================= MENUDENCIAS DE RES =================
  {
    id: 'men-higado',
    name: 'Hígado de Res',
    category: 'menudencia',
    originBadge: 'Menudencia · Fresca',
    presentation: 'Limpio y refrigerado · Por kg',
    pricePerKg: 14.50,
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80',
    description: 'Seleccionado del día, sin membranas duras, rico en hierro y listo para filetear.'
  },
  {
    id: 'men-corazon',
    name: 'Corazón de Res (Anticuchero)',
    category: 'menudencia',
    originBadge: 'Menudencia · Premium',
    presentation: 'Limpio sin grasa · Al vacío',
    pricePerKg: 24.00,
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80',
    description: 'Ideal para anticuchos: desgrasado, firme, tierno y libre de olores fuertes.'
  },
  {
    id: 'men-mondongo',
    name: 'Mondongo / Panza de Res',
    category: 'menudencia',
    originBadge: 'Menudencia · Limpia',
    presentation: 'Lavado sanitario · Fresco por kg',
    pricePerKg: 16.00,
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80',
    description: 'Higienizado con agua ozonizada, blanco y listo para cau cau o mondonguito.'
  },
  {
    id: 'men-lengua',
    name: 'Lengua de Res',
    category: 'menudencia',
    originBadge: 'Menudencia · Seleccionada',
    presentation: 'Empacado al vacío · Entera',
    pricePerKg: 26.00,
    image: 'https://images.unsplash.com/photo-1588347818036-558601350947?auto=format&fit=crop&w=800&q=80',
    description: 'Textura suave y jugosa, perfecta para estofados, lengua a la parrilla o escabeche.'
  },
  {
    id: 'men-rinon',
    name: 'Riñón de Res',
    category: 'menudencia',
    originBadge: 'Menudencia · Fresca',
    presentation: 'Limpio y refrigerado · Por kg',
    pricePerKg: 13.00,
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80',
    description: 'Fresco del día, lavado y refrigerado entre 0°C y 4°C para máxima inocuidad.'
  },
  {
    id: 'men-boce',
    name: 'Boce / Pulmón de Res',
    category: 'menudencia',
    originBadge: 'Menudencia · Fresca',
    presentation: 'Fresco por kg · Seleccionado',
    pricePerKg: 11.00,
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80',
    description: 'Corte tradicional para chanfainita y preparaciones criollas de alta rotación.'
  },
  {
    id: 'men-patas-cola',
    name: 'Patas y Cola de Res',
    category: 'menudencia',
    originBadge: 'Menudencia · Fresca',
    presentation: 'Trozado limpio · Por kg',
    pricePerKg: 17.50,
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80',
    description: 'Ricas en colágeno natural para caldos, rabo encendido y guisos de cocción lenta.'
  },
  {
    id: 'men-mollejas',
    name: 'Mollejas de Res',
    category: 'menudencia',
    originBadge: 'Menudencia · Parrillera',
    presentation: 'Empacado al vacío · Limpia',
    pricePerKg: 32.00,
    image: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=800&q=80',
    description: 'Delicado manjar parrillero: crujiente por fuera y cremoso por dentro.'
  }
];

const WEIGHT_OPTIONS = [
  { label: '1 kg', kg: 1 },
  { label: '2 kg', kg: 2 },
  { label: '5 kg', kg: 5 },
  { label: 'Caja mayorista (15 kg)', kg: 15 }
];

// Estado global
let currentFilter = 'all';
let cart = [];

// Referencias DOM
const productGrid = document.getElementById('productGrid');
const catalogCounter = document.getElementById('catalogCounter');
const filterTabs = document.querySelectorAll('.filter-tab');
const navFilterLinks = document.querySelectorAll('[data-nav-filter]');

const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartCountBadge = document.getElementById('cartCountBadge');
const cartTotalItems = document.getElementById('cartTotalItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const sendWhatsAppOrderBtn = document.getElementById('sendWhatsAppOrderBtn');
const clearCartBtn = document.getElementById('clearCartBtn');

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const b2bForm = document.getElementById('b2bForm');
const toastNotification = document.getElementById('toastNotification');
const toastMessage = document.getElementById('toastMessage');

/**
 * Formatea moneda en Soles (S/)
 */
function formatPrice(amount) {
  return `S/ ${amount.toFixed(2)}`;
}

/**
 * Muestra notificación toast temporal
 */
function showToast(message) {
  toastMessage.textContent = message;
  toastNotification.classList.remove('opacity-0');
  toastNotification.classList.add('opacity-100');
  setTimeout(() => {
    toastNotification.classList.remove('opacity-100');
    toastNotification.classList.add('opacity-0');
  }, 2400);
}

/**
 * Devuelve clases de badge según categoría
 */
function getBadgeClasses(category) {
  if (category === 'importado') {
    return 'bg-bronze/20 text-bronze-dark border border-bronze/40';
  }
  if (category === 'menudencia') {
    return 'bg-emerald-50 text-emerald-800 border border-emerald-200';
  }
  return 'bg-burgundy/10 text-burgundy border border-burgundy/20';
}

/**
 * Renderiza el catálogo filtrado
 */
function renderProducts(filter = 'all') {
  const filtered = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(item => item.category === filter);

  catalogCounter.textContent = `Mostrando ${filtered.length} producto${filtered.length === 1 ? '' : 's'}`;

  productGrid.innerHTML = filtered.map(product => {
    const badgeClass = getBadgeClasses(product.category);
    const weightOptionsHtml = WEIGHT_OPTIONS.map(opt =>
      `<option value="${opt.kg}">${opt.label} (${formatPrice(product.pricePerKg * opt.kg)})</option>`
    ).join('');

    return `
      <article class="bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group">
        <div class="relative h-48 overflow-hidden bg-stone-100">
          <img src="${product.image}" alt="${product.name}" loading="lazy"
               class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
          <span class="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md bg-white/90 ${badgeClass}">
            ${product.originBadge}
          </span>
        </div>

        <div class="p-5 flex-1 flex flex-col">
          <div class="text-[11px] font-medium text-stone-500 uppercase tracking-wider mb-1">
            ${product.presentation}
          </div>
          <h3 class="font-display text-xl font-bold text-charcoal mb-1.5 leading-snug">
            ${product.name}
          </h3>
          <p class="text-xs text-stone-600 leading-relaxed mb-4 flex-1">
            ${product.description}
          </p>

          <div class="pt-3 border-t border-stone-100 space-y-3">
            <div class="flex items-baseline justify-between">
              <span class="text-xs text-stone-500">Precio referencial</span>
              <span class="font-display text-xl font-bold text-burgundy">
                ${formatPrice(product.pricePerKg)} <span class="text-xs font-sans font-normal text-stone-500">/ kg</span>
              </span>
            </div>

            <div>
              <label for="weight-${product.id}" class="sr-only">Seleccionar peso</label>
              <select id="weight-${product.id}"
                      class="w-full text-xs font-medium bg-cream border border-stone-200 rounded-lg px-3 py-2 text-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy">
                ${weightOptionsHtml}
              </select>
            </div>

            <button type="button"
                    onclick="addToCart('${product.id}')"
                    class="w-full bg-burgundy hover:bg-burgundy-dark text-white text-sm font-semibold py-2.5 rounded-lg transition flex items-center justify-center gap-2 shadow-sm">
              <i class="fa-solid fa-plus"></i>
              <span>Agregar a mi pedido</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/**
 * Actualiza estado visual de pestañas de filtro
 */
function setActiveFilter(filter) {
  currentFilter = filter;
  filterTabs.forEach(tab => {
    const isMatch = tab.dataset.filter === filter;
    if (isMatch) {
      tab.classList.add('bg-burgundy', 'text-white', 'shadow-sm');
      tab.classList.remove('bg-cream', 'text-charcoal', 'border', 'border-stone-200');
    } else {
      tab.classList.remove('bg-burgundy', 'text-white', 'shadow-sm');
      tab.classList.add('bg-cream', 'text-charcoal', 'border', 'border-stone-200');
    }
  });
  renderProducts(filter);
}

/**
 * Agrega un producto al carrito
 */
window.addToCart = function (productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const selectEl = document.getElementById(`weight-${productId}`);
  if (!product || !selectEl) return;

  const selectedKg = Number(selectEl.value);
  const weightObj = WEIGHT_OPTIONS.find(w => w.kg === selectedKg) || WEIGHT_OPTIONS[0];

  const existingIndex = cart.findIndex(
    item => item.id === productId && item.kg === selectedKg
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      originBadge: product.originBadge,
      pricePerKg: product.pricePerKg,
      kg: selectedKg,
      weightLabel: weightObj.label,
      quantity: 1
    });
  }

  renderCart();
  showToast(`${product.name} (${weightObj.label}) agregado`);
};

/**
 * Modifica cantidad en el carrito
 */
window.updateCartQty = function (index, delta) {
  if (!cart[index]) return;
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  renderCart();
};

/**
 * Elimina un item del carrito
 */
window.removeCartItem = function (index) {
  cart.splice(index, 1);
  renderCart();
};

/**
 * Renderiza el contenido del carrito lateral
 */
function renderCart() {
  const totalUnits = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalKg = cart.reduce((acc, item) => acc + item.kg * item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.pricePerKg * item.kg * item.quantity, 0);

  cartCountBadge.textContent = totalUnits;
  cartTotalItems.textContent = `${totalKg} kg (${totalUnits} ítem${totalUnits === 1 ? '' : 's'})`;
  cartSubtotal.textContent = formatPrice(subtotal);
  sendWhatsAppOrderBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="text-center py-14 text-stone-500">
        <i class="fa-solid fa-basket-shopping text-4xl text-stone-300 mb-3"></i>
        <p class="font-semibold text-charcoal">Tu pedido está vacío</p>
        <p class="text-xs mt-1">Selecciona cortes o menudencias del catálogo para armar tu cotización.</p>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart.map((item, idx) => {
    const lineTotal = item.pricePerKg * item.kg * item.quantity;
    return `
      <div class="bg-white p-4 rounded-xl border border-stone-200 shadow-xs flex flex-col gap-2.5">
        <div class="flex justify-between items-start gap-2">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-burgundy">${item.originBadge}</span>
            <h4 class="font-bold text-sm text-charcoal leading-tight">${item.name}</h4>
            <span class="text-xs text-stone-500">Presentación: ${item.weightLabel}</span>
          </div>
          <button type="button" onclick="removeCartItem(${idx})"
                  class="text-stone-400 hover:text-burgundy text-sm p-1" aria-label="Eliminar producto">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-stone-100">
          <div class="inline-flex items-center border border-stone-300 rounded-lg overflow-hidden">
            <button type="button" onclick="updateCartQty(${idx}, -1)"
                    class="px-2.5 py-1 bg-cream hover:bg-stone-200 text-xs font-bold">-</button>
            <span class="px-3 py-1 text-xs font-semibold">${item.quantity}</span>
            <button type="button" onclick="updateCartQty(${idx}, 1)"
                    class="px-2.5 py-1 bg-cream hover:bg-stone-200 text-xs font-bold">+</button>
          </div>
          <span class="font-bold text-sm text-burgundy">${formatPrice(lineTotal)}</span>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Abre / Cierra el Drawer del carrito
 */
function openCart() {
  cartOverlay.classList.remove('hidden');
  cartDrawer.classList.remove('translate-x-full');
}

function closeCart() {
  cartOverlay.classList.add('hidden');
  cartDrawer.classList.add('translate-x-full');
}

/**
 * Envía el pedido estructurado por WhatsApp
 */
function sendOrderToWhatsApp() {
  if (cart.length === 0) return;

  const subtotal = cart.reduce((acc, item) => acc + item.pricePerKg * item.kg * item.quantity, 0);
  const totalKg = cart.reduce((acc, item) => acc + item.kg * item.quantity, 0);

  let message = '*PEDIDO - CORTES & ORIGEN*\n';
  message += 'Hola, deseo confirmar el siguiente pedido:\n\n';

  cart.forEach((item, i) => {
    const lineTotal = item.pricePerKg * item.kg * item.quantity;
    message += `${i + 1}. *${item.name}* (${item.originBadge})\n`;
    message += `   • Presentación: ${item.weightLabel} x ${item.quantity} = ${item.kg * item.quantity} kg\n`;
    message += `   • Subtotal: ${formatPrice(lineTotal)}\n`;
  });

  message += `\n*Total aproximado:* ${totalKg} kg`;
  message += `\n*Subtotal estimado:* ${formatPrice(subtotal)}`;
  message += '\n\nPor favor confirmar disponibilidad y horario de entrega.';

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// ================= EVENT LISTENERS =================
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => setActiveFilter(tab.dataset.filter));
});

navFilterLinks.forEach(link => {
  link.addEventListener('click', () => {
    setActiveFilter(link.dataset.navFilter);
    mobileMenu.classList.add('hidden');
  });
});

openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

clearCartBtn.addEventListener('click', () => {
  cart = [];
  renderCart();
});

sendWhatsAppOrderBtn.addEventListener('click', sendOrderToWhatsApp);

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

b2bForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('b2bName').value.trim();
  const ruc = document.getElementById('b2bRuc').value.trim();
  const phone = document.getElementById('b2bPhone').value.trim();
  const type = document.getElementById('b2bType').value;
  const volume = document.getElementById('b2bVolume').value;
  const products = document.getElementById('b2bProducts').value.trim();

  const text =
    `*SOLICITUD MAYORISTA (HORECA) - CORTES & ORIGEN*\n\n` +
    `• *Empresa / Nombre:* ${name}\n` +
    `• *RUC:* ${ruc}\n` +
    `• *Teléfono:* ${phone}\n` +
    `• *Tipo de negocio:* ${type}\n` +
    `• *Volumen semanal:* ${volume}\n` +
    `• *Productos de interés:* ${products}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  b2bForm.reset();
  showToast('Redirigiendo a WhatsApp Mayorista...');
});

// Inicialización
initHeroSlider();
renderProducts('all');
renderCart();

/**
 * Slider automático de imágenes de fondo en el Hero
 */
function initHeroSlider() {
  const slides = document.querySelectorAll('#heroBgSlider .hero-slide');
  if (slides.length <= 1) return;

  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('opacity-50');
    slides[current].classList.add('opacity-0');
    current = (current + 1) % slides.length;
    slides[current].classList.remove('opacity-0');
    slides[current].classList.add('opacity-50');
  }, 5000);
}
