/**
 * ============================================================================
 * PAPÁ TOY — SISTEMA DE INTERACCIONES Y CONFIGURADOR DE PEDIDOS WHATSAPP
 * Emil Kowalski & Impeccable Craft Standards
 * ============================================================================
 */

(function () {
  'use strict';

  // Configuración Centralizada (Fácil de actualizar sin tocar el core)
  const CONFIG = {
    // Número oficial de WhatsApp (Formato internacional sin signos: Código país + número)
    whatsappNumber: '5215537098284',
    whatsappDisplay: '+52 1 55 3709 8284',
    currency: 'MXN',
    storeName: 'Papá Toy',
    defaultProduct: {
      name: 'Papas Clásicas',
      price: 65,
      image: '',
      desc: 'El clásico que nunca falla con queso y sazonador especial.'
    }
  };

  // Estado del configurador de pedido
  let orderState = {
    productName: CONFIG.defaultProduct.name,
    basePrice: CONFIG.defaultProduct.price,
    size: 'Chica',
    sizeExtra: 0,
    toppings: [],
    quantity: 1,
    notes: ''
  };

  /* --------------------------------------------------------------------------
     1. SISTEMA DE TOASTS DE NOTIFICACIÓN
     -------------------------------------------------------------------------- */
  const toast = {
    show: function (message, type = 'success') {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toastEl = document.createElement('div');
      toastEl.className = 'toast-item flex items-center gap-3 bg-[#101A30]/95 backdrop-blur-md text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-white/20 opacity-0 transform translate-y-3';
      
      const icon = type === 'success' 
        ? '<span class="text-xl">🍟</span>' 
        : '<span class="text-xl">✨</span>';

      toastEl.innerHTML = `
        ${icon}
        <span class="text-sm font-semibold">${message}</span>
      `;

      container.appendChild(toastEl);

      // Trigger animation
      requestAnimationFrame(() => {
        toastEl.classList.remove('opacity-0', 'translate-y-4');
        toastEl.classList.add('opacity-100', 'translate-y-0');
      });

      // Auto dismiss
      setTimeout(() => {
        toastEl.classList.remove('opacity-100', 'translate-y-0');
        toastEl.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toastEl.remove(), 250);
      }, 3500);
    }
  };

  /* --------------------------------------------------------------------------
     2. NAVBAR SCROLL & INTERSECTION OBSERVER
     -------------------------------------------------------------------------- */
  function initNavbar() {
    const navbar = document.getElementById('main-navbar');
    const navInner = document.getElementById('nav-inner');
    const navLogo = document.getElementById('nav-logo');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbar || !navInner) return;

    // Control inteligente de visibilidad de cabecera:
    // Se esconde al bajar, reaparece al scrollear hacia arriba un poco, y estilo hero al inicio
    let lastScrollY = window.scrollY;
    let accumulatedUp = 0;

    function handleNavbarScroll() {
      const currentScrollY = window.scrollY;

      // 1. Si está en el tope del Hero (primeros 60px)
      if (currentScrollY <= 60) {
        navbar.classList.remove('navbar-hidden', 'navbar-scrolled');
        accumulatedUp = 0;
        lastScrollY = currentScrollY;
        return;
      }

      // 2. Si va scrolleando hacia abajo
      if (currentScrollY > lastScrollY) {
        // Al bajar: esconder la cabecera de inmediato
        navbar.classList.add('navbar-hidden');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
        accumulatedUp = 0;
      } else {
        // 3. Si va scrolleando hacia arriba
        accumulatedUp += (lastScrollY - currentScrollY);
        // Cuando sube un poco (al menos 8px)
        if (accumulatedUp >= 8) {
          navbar.classList.remove('navbar-hidden');
          navbar.classList.add('navbar-scrolled');
        }
      }

      lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    window.addEventListener('resize', handleNavbarScroll, { passive: true });
    handleNavbarScroll();

    // Mobile menu toggle
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        window.toggleMobileMenu();
      });

      // Close on link click
      const mobileLinks = document.querySelectorAll('.mobile-link');
      mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
          if (!mobileMenu.classList.contains('hidden')) {
            window.toggleMobileMenu();
          }
        });
      });
    }

    // Active Section Indicator via IntersectionObserver
    const sections = document.querySelectorAll('section[id], footer[id]');
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('text-[#F4510B]');
            } else {
              link.classList.remove('text-[#F4510B]');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(sec => sectionObserver.observe(sec));
  }

  window.toggleMobileMenu = function () {
    const mobileMenu = document.getElementById('mobile-menu');
    if (!mobileMenu) return;
    mobileMenu.classList.toggle('hidden');
  };

  /* --------------------------------------------------------------------------
     3. FILTROS DE MENÚ
     -------------------------------------------------------------------------- */
  function initMenuFilters() {
    const filterButtons = document.querySelectorAll('.menu-filter-btn');
    const productCards = document.querySelectorAll('#menu-grid > [data-category]');

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        // Update button styles
        filterButtons.forEach(b => {
          b.classList.remove('bg-[#F4510B]', 'text-white', 'shadow-sm');
          b.classList.add('bg-[#FEEBD0]', 'text-[#101A30]');
        });
        btn.classList.add('bg-[#F4510B]', 'text-white', 'shadow-sm');
        btn.classList.remove('bg-[#FEEBD0]', 'text-[#101A30]');

        // Filter cards with subtle transition
        productCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
            requestAnimationFrame(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            });
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.96)';
            setTimeout(() => {
              if (btn.getAttribute('data-filter') !== 'all' && card.getAttribute('data-category') !== filter) {
                card.style.display = 'none';
              }
            }, 180);
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. CONFIGURADOR DE PEDIDO MODAL (WHATSAPP ORDER BUILDER)
     -------------------------------------------------------------------------- */
  function updateOrderTotal() {
    const totalPriceEl = document.getElementById('order-total-price');
    if (!totalPriceEl) return;

    let toppingsTotal = 0;
    const toppingCheckboxes = document.querySelectorAll('input[name="order-topping"]:checked');
    orderState.toppings = [];

    toppingCheckboxes.forEach(cb => {
      const price = parseFloat(cb.getAttribute('data-price') || 0);
      toppingsTotal += price;
      orderState.toppings.push({
        name: cb.value,
        price: price
      });
    });

    const singleUnitPrice = orderState.basePrice + orderState.sizeExtra + toppingsTotal;
    const grandTotal = singleUnitPrice * orderState.quantity;

    totalPriceEl.textContent = `$${grandTotal} ${CONFIG.currency}`;
  }

  window.openCustomizer = function (name, price, image, desc) {
    orderState.productName = name;
    orderState.basePrice = price;
    orderState.size = 'Chica';
    orderState.sizeExtra = 0;
    orderState.quantity = 1;
    orderState.toppings = [];

    // Actualizar elementos del modal
    const nameEl = document.getElementById('modal-product-name');
    const descEl = document.getElementById('modal-product-desc');
    const imgEl = document.getElementById('modal-product-img');
    const qtyEl = document.getElementById('order-qty');
    const notesEl = document.getElementById('order-notes');

    if (nameEl) nameEl.textContent = name;
    if (descEl) descEl.textContent = desc || 'Personaliza a tu gusto con todo el flow';
    if (imgEl && image) imgEl.src = image;
    if (qtyEl) qtyEl.textContent = '1';
    if (notesEl) notesEl.value = '';

    // Resetear radios de tamaño a Chica
    const sizeRadios = document.querySelectorAll('input[name="order-size"]');
    sizeRadios.forEach(radio => {
      radio.checked = (radio.value === 'Chica');
      updateSizeLabelStyles();
    });

    // Resetear checkboxes de toppings
    const toppingCheckboxes = document.querySelectorAll('input[name="order-topping"]');
    toppingCheckboxes.forEach(cb => {
      cb.checked = false;
    });

    updateOrderTotal();
    window.openOrderModal();
  };

  window.openOrderModal = function () {
    const modal = document.getElementById('order-modal');
    const backdrop = document.getElementById('order-modal-backdrop');
    if (!modal) return;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      if (backdrop) {
        backdrop.classList.remove('opacity-0');
        backdrop.classList.add('opacity-100');
      }
      const content = modal.querySelector('.modal-content');
      if (content) {
        content.classList.remove('scale-95', 'opacity-0');
        content.classList.add('scale-100', 'opacity-100');
      }
    });
  };

  window.closeOrderModal = function () {
    const modal = document.getElementById('order-modal');
    const backdrop = document.getElementById('order-modal-backdrop');
    if (!modal) return;

    if (backdrop) {
      backdrop.classList.remove('opacity-100');
      backdrop.classList.add('opacity-0');
    }
    const content = modal.querySelector('.modal-content');
    if (content) {
      content.classList.remove('scale-100', 'opacity-100');
      content.classList.add('scale-95', 'opacity-0');
    }

    setTimeout(() => {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }, 200);
  };

  function updateSizeLabelStyles() {
    const sizeRadios = document.querySelectorAll('input[name="order-size"]');
    sizeRadios.forEach(radio => {
      const label = radio.closest('.size-option-label');
      if (radio.checked) {
        label.classList.add('border-[#F4510B]', 'bg-[#FFF0E8]');
        label.classList.remove('border-gray-200');
      } else {
        label.classList.remove('border-[#F4510B]', 'bg-[#FFF0E8]');
        label.classList.add('border-gray-200');
      }
    });
  }

  function initModalListeners() {
    // Size changes
    const sizeRadios = document.querySelectorAll('input[name="order-size"]');
    sizeRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        orderState.size = radio.value;
        orderState.sizeExtra = parseFloat(radio.getAttribute('data-extra') || 0);
        updateSizeLabelStyles();
        updateOrderTotal();
      });
    });

    // Topping changes
    const toppingCheckboxes = document.querySelectorAll('input[name="order-topping"]');
    toppingCheckboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        updateOrderTotal();
      });
    });

    // Modal backdrop click
    const modal = document.getElementById('order-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          window.closeOrderModal();
        }
      });
    }

    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        window.closeOrderModal();
      }
    });
  }

  window.incrementQty = function () {
    if (orderState.quantity < 20) {
      orderState.quantity++;
      const qtyEl = document.getElementById('order-qty');
      if (qtyEl) qtyEl.textContent = orderState.quantity;
      updateOrderTotal();
    }
  };

  window.decrementQty = function () {
    if (orderState.quantity > 1) {
      orderState.quantity--;
      const qtyEl = document.getElementById('order-qty');
      if (qtyEl) qtyEl.textContent = orderState.quantity;
      updateOrderTotal();
    }
  };

  /* --------------------------------------------------------------------------
     5. SISTEMA DE CARRITO Y ANIMACIÓN DE PAPAS CAYENDO
     -------------------------------------------------------------------------- */
  let cart = [];

  function triggerFallingFries(fromElement) {
    const cartBtn = document.getElementById('floating-cart-btn');
    if (!cartBtn) return;

    let startX = window.innerWidth / 2;
    let startY = window.innerHeight / 2;

    if (fromElement && typeof fromElement.getBoundingClientRect === 'function') {
      const rect = fromElement.getBoundingClientRect();
      startX = rect.left + (rect.width / 2);
      startY = rect.top + (rect.height / 2);
    }

    const endRect = cartBtn.getBoundingClientRect();
    const endX = endRect.left + (endRect.width / 2);
    const endY = endRect.top + (endRect.height / 2);

    // Crear emoji volador
    const flyer = document.createElement('div');
    flyer.className = 'flying-fries-emoji';
    flyer.textContent = '🍟';
    flyer.style.left = `${startX}px`;
    flyer.style.top = `${startY}px`;
    document.body.appendChild(flyer);

    const deltaX = endX - startX;
    const deltaY = endY - startY;

    // Animación física parabólica hacia el botón del carrito
    const animation = flyer.animate([
      {
        transform: 'translate(-50%, -50%) scale(1.3) rotate(0deg)',
        opacity: 1
      },
      {
        transform: `translate(${-50 + deltaX * 0.4}px, ${-50 + deltaY * 0.2 - 80}px) scale(1.6) rotate(160deg)`,
        opacity: 1,
        offset: 0.35
      },
      {
        transform: `translate(${-50 + deltaX * 0.85}px, ${-50 + deltaY * 0.85}px) scale(0.9) rotate(320deg)`,
        opacity: 0.95,
        offset: 0.85
      },
      {
        transform: `translate(${-50 + deltaX}px, ${-50 + deltaY}px) scale(0.3) rotate(380deg)`,
        opacity: 0
      }
    ], {
      duration: 650,
      easing: 'cubic-bezier(0.2, 0.8, 0.25, 1)'
    });

    animation.onfinish = () => {
      flyer.remove();
      // Efecto rebote en el botón del carrito
      cartBtn.classList.remove('cart-bounce');
      void cartBtn.offsetWidth; // trigger reflow
      cartBtn.classList.add('cart-bounce');

      const countBadge = document.getElementById('cart-count-badge');
      if (countBadge) {
        countBadge.classList.add('scale-150');
        setTimeout(() => countBadge.classList.remove('scale-150'), 250);
      }
    };
  }

  function updateCartCounters() {
    const countBadge = document.getElementById('cart-count-badge');
    const navBadge = document.getElementById('nav-cart-badge');
    const totalBadge = document.getElementById('cart-total-badge');
    const floatingBtn = document.getElementById('floating-cart-btn');

    const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = cart.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);

    if (countBadge) countBadge.textContent = totalQty;
    if (navBadge) navBadge.textContent = totalQty;
    if (totalBadge) totalBadge.textContent = `$${totalPrice} ${CONFIG.currency}`;

    if (floatingBtn) {
      if (totalQty > 0) {
        floatingBtn.classList.remove('opacity-70');
        floatingBtn.classList.add('opacity-100');
      }
    }
  }

  window.addToCartDirect = function (btn, name, price, defaultSize = 'Chica') {
    cart.push({
      id: Date.now() + Math.random(),
      name: name,
      size: defaultSize,
      toppings: [],
      unitPrice: price,
      quantity: 1,
      notes: ''
    });

    updateCartCounters();
    triggerFallingFries(btn);
    toast.show(`¡${name} añadida al carrito! 🍟`, 'success');

    // Feedback táctil en el botón
    if (btn) {
      const originalHtml = btn.innerHTML;
      btn.innerHTML = `<span>¡Añadido! ✓</span><span class="text-base">🍟</span>`;
      btn.classList.add('bg-[#F4510B]');
      setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.classList.remove('bg-[#F4510B]');
      }, 1200);
    }
  };

  window.addConfiguredItemToCart = function (btn) {
    const singleUnitPrice = orderState.basePrice + orderState.sizeExtra + orderState.toppings.reduce((acc, t) => acc + t.price, 0);

    cart.push({
      id: Date.now() + Math.random(),
      name: orderState.productName,
      size: orderState.size,
      toppings: [...orderState.toppings],
      unitPrice: singleUnitPrice,
      quantity: orderState.quantity,
      notes: orderState.notes || ''
    });

    updateCartCounters();
    window.closeOrderModal();
    triggerFallingFries(btn || document.getElementById('floating-cart-btn'));
    toast.show(`¡${orderState.productName} añadida al carrito! 🍟`, 'success');
  };

  window.openCartDrawer = function () {
    window.renderCartUI();
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    if (!drawer) return;

    drawer.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      if (backdrop) backdrop.classList.remove('opacity-0');
      const panel = drawer.querySelector('.cart-panel');
      if (panel) panel.classList.remove('translate-x-full');
    });
  };

  window.closeCartDrawer = function () {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    if (!drawer) return;

    if (backdrop) backdrop.classList.add('opacity-0');
    const panel = drawer.querySelector('.cart-panel');
    if (panel) panel.classList.add('translate-x-full');

    setTimeout(() => {
      drawer.classList.add('hidden');
      document.body.style.overflow = '';
    }, 280);
  };

  window.updateCartQty = function (index, delta) {
    if (cart[index]) {
      cart[index].quantity += delta;
      if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
      }
      updateCartCounters();
      window.renderCartUI();
    }
  };

  window.removeCartItem = function (index) {
    if (cart[index]) {
      const removed = cart.splice(index, 1);
      updateCartCounters();
      window.renderCartUI();
      if (removed[0]) {
        toast.show(`Se eliminó ${removed[0].name}`, 'info');
      }
    }
  };

  window.clearCart = function () {
    cart = [];
    updateCartCounters();
    window.renderCartUI();
    toast.show('El carrito fue vaciado', 'info');
  };

  window.renderCartUI = function () {
    const listEl = document.getElementById('cart-items-list');
    const subtotalEl = document.getElementById('cart-subtotal-price');
    const totalEl = document.getElementById('cart-grand-total');
    const checkoutBtn = document.getElementById('cart-checkout-btn');
    if (!listEl) return;

    if (cart.length === 0) {
      listEl.innerHTML = `
        <div class="py-16 px-4 text-center flex flex-col items-center justify-center">
          <span class="text-5xl mb-4 select-none animate-bounce">🍟</span>
          <h4 class="font-display text-2xl text-[#101A30] mb-2">Tu carrito está vacío</h4>
          <p class="text-slate-500 text-sm max-w-xs mb-6 font-medium">
            ¡Agrega tus papas favoritas preparadas con todo el flow callejero!
          </p>
          <a href="#menu" onclick="window.closeCartDrawer()" class="btn-tactile bg-[#F4510B] hover:bg-[#DC3E00] text-white text-sm font-bold px-6 py-2.5 rounded-full shadow-md">
            Ver el Menú
          </a>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = '$0 MXN';
      if (totalEl) totalEl.textContent = '$0 MXN';
      if (checkoutBtn) {
        checkoutBtn.disabled = true;
        checkoutBtn.classList.add('opacity-50', 'cursor-not-allowed');
      }
      return;
    }

    if (checkoutBtn) {
      checkoutBtn.disabled = false;
      checkoutBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }

    let grandTotal = 0;
    let html = '';

    cart.forEach((item, index) => {
      const itemSubtotal = item.unitPrice * item.quantity;
      grandTotal += itemSubtotal;

      let toppingsHtml = '';
      if (item.toppings && item.toppings.length > 0) {
        const names = item.toppings.map(t => `<span class="bg-orange-50 text-[#F4510B] border border-orange-200/60 px-2 py-0.5 rounded-md text-[11px] font-semibold">${t.name}</span>`).join(' ');
        toppingsHtml = `<div class="flex flex-wrap gap-1 mt-1.5">${names}</div>`;
      }

      html += `
        <div class="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex flex-col gap-2 relative group hover:border-[#F4510B]/40 transition-colors">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h5 class="font-bold text-[#101A30] text-base leading-tight">${item.name}</h5>
              <div class="flex items-center gap-2 mt-1">
                <span class="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">${item.size}</span>
                <span class="text-xs text-slate-500 font-semibold">$${item.unitPrice} c/u</span>
              </div>
              ${toppingsHtml}
              ${item.notes ? `<p class="text-[11px] text-slate-400 mt-1 italic">Nota: ${item.notes}</p>` : ''}
            </div>
            <button onclick="window.removeCartItem(${index})" class="text-slate-400 hover:text-rose-500 p-1.5 rounded-lg hover:bg-rose-50 transition-colors" title="Eliminar del carrito" aria-label="Eliminar ${item.name}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-slate-100 mt-1">
            <div class="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
              <button onclick="window.updateCartQty(${index}, -1)" class="w-6 h-6 rounded bg-white text-slate-700 font-black hover:bg-[#F4510B] hover:text-white flex items-center justify-center transition-colors text-xs active:scale-90">-</button>
              <span class="text-xs font-bold text-slate-800 w-5 text-center">${item.quantity}</span>
              <button onclick="window.updateCartQty(${index}, 1)" class="w-6 h-6 rounded bg-white text-slate-700 font-black hover:bg-[#F4510B] hover:text-white flex items-center justify-center transition-colors text-xs active:scale-90">+</button>
            </div>
            <span class="font-display text-base text-[#F4510B] font-bold">$${itemSubtotal} ${CONFIG.currency}</span>
          </div>
        </div>
      `;
    });

    listEl.innerHTML = html;
    if (subtotalEl) subtotalEl.textContent = `$${grandTotal} ${CONFIG.currency}`;
    if (totalEl) totalEl.textContent = `$${grandTotal} ${CONFIG.currency}`;
  };

  window.checkoutWhatsAppCart = function () {
    if (cart.length === 0) {
      toast.show('Tu carrito está vacío. ¡Elige unas papas!', 'error');
      return;
    }

    let grandTotal = 0;
    let msg = `Hola Papá Toy, me gustaría hacer el siguiente pedido:\n\n`;
    msg += `*Detalle del Carrito:*\n`;

    cart.forEach((item, index) => {
      const itemSubtotal = item.unitPrice * item.quantity;
      grandTotal += itemSubtotal;
      const toppingsList = item.toppings && item.toppings.length > 0
        ? item.toppings.map(t => t.name).join(', ')
        : 'Ninguno';

      msg += `${index + 1}. *${item.name}* (${item.size}) x${item.quantity} - $${itemSubtotal} ${CONFIG.currency}\n`;
      msg += `   Toppings: ${toppingsList}\n`;
      if (item.notes) {
        msg += `   Notas: ${item.notes}\n`;
      }
    });

    msg += `\n*Total estimado:* $${grandTotal} ${CONFIG.currency}\n\n`;
    msg += `¿Me confirman disponibilidad y tiempo aproximado? Muchas gracias.`;

    const encodedMsg = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMsg}`;

    toast.show('¡Abriendo WhatsApp con tu pedido!', 'success');

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      window.closeCartDrawer();
    }, 400);
  };

  /* --------------------------------------------------------------------------
     6. GENERADOR DE PEDIDO INDIVIDUAL (MODAL) A WHATSAPP
     -------------------------------------------------------------------------- */
  window.sendWhatsAppOrder = function () {
    const notesInput = document.getElementById('order-notes');
    orderState.notes = notesInput ? notesInput.value.trim() : '';

    let toppingsText = 'Ninguno';
    if (orderState.toppings.length > 0) {
      toppingsText = orderState.toppings.map(t => `- ${t.name}`).join('\n');
    }

    const singleUnitPrice = orderState.basePrice + orderState.sizeExtra + orderState.toppings.reduce((acc, t) => acc + t.price, 0);
    const total = singleUnitPrice * orderState.quantity;

    // Mensaje limpio, discreto y sin caracteres especiales que se corrompan
    let msg = `Hola Papá Toy, me gustaría hacer el siguiente pedido:\n\n`;
    msg += `*Producto:* ${orderState.productName}\n`;
    msg += `*Tamaño:* ${orderState.size}\n`;
    msg += `*Cantidad:* ${orderState.quantity}\n`;
    msg += `*Toppings:*\n${toppingsText}\n`;
    if (orderState.notes) {
      msg += `*Notas:* ${orderState.notes}\n`;
    }
    msg += `\n*Total estimado:* $${total} ${CONFIG.currency}\n\n`;
    msg += `¿Me confirman disponibilidad y tiempo aproximado? Muchas gracias.`;

    const encodedMsg = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMsg}`;

    toast.show('¡Abriendo WhatsApp para enviar tu pedido!', 'success');

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      window.closeOrderModal();
    }, 400);
  };

  /* --------------------------------------------------------------------------
     6. SCROLL REVEAL SUAVE (OBSERVER)
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    // Los elementos se mantienen visibles por defecto para accesibilidad y SEO
  }

  /* --------------------------------------------------------------------------
     INICIALIZACIÓN AL CARGAR EL DOM
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMenuFilters();
    initModalListeners();
    initScrollReveal();
    console.log('🍟 Papá Toy Web App inicializada con éxito.');
  });

})();
