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
    // Reemplaza este valor con el número oficial del negocio cuando esté disponible.
    whatsappNumber: '5215500000000',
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
      toastEl.className = 'toast-item flex items-center gap-3 bg-[#101A30] text-white px-5 py-3.5 rounded-2xl shadow-xl border border-white/10 opacity-0 transform translate-y-4';
      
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

    // Control de visibilidad de cabecera: visible en el Hero, se esconde al pasar del Hero
    function checkNavbarVisibility() {
      const hero = document.getElementById('inicio');
      if (!hero) return;

      const heroBottom = hero.offsetTop + hero.offsetHeight;
      const passedHero = window.scrollY >= (heroBottom - 80);

      if (passedHero) {
        navbar.classList.add('navbar-hidden');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
      } else {
        navbar.classList.remove('navbar-hidden');
      }
    }

    window.addEventListener('scroll', checkNavbarVisibility, { passive: true });
    window.addEventListener('resize', checkNavbarVisibility, { passive: true });
    checkNavbarVisibility();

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
              link.classList.add('text-[#F4510B]', 'bg-[#FEEBD0]');
              link.classList.remove('text-[#101A30]');
            } else {
              link.classList.remove('text-[#F4510B]', 'bg-[#FEEBD0]');
              link.classList.add('text-[#101A30]');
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
     5. GENERADOR DE MENSAJE Y ENVÍO A WHATSAPP
     -------------------------------------------------------------------------- */
  window.sendWhatsAppOrder = function () {
    const notesInput = document.getElementById('order-notes');
    orderState.notes = notesInput ? notesInput.value.trim() : '';

    let toppingsText = 'Ninguno adicional';
    if (orderState.toppings.length > 0) {
      toppingsText = orderState.toppings.map(t => `• ${t.name}`).join('\n   ');
    }

    const singleUnitPrice = orderState.basePrice + orderState.sizeExtra + orderState.toppings.reduce((acc, t) => acc + t.price, 0);
    const total = singleUnitPrice * orderState.quantity;

    // Mensaje estructurado con flow callejero profesional
    let msg = `🍟 *¡HOLA PAPÁ TOY! QUIERO UN PEDIDO CON FLOW* 🍟\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `📦 *Producto:* ${orderState.productName}\n`;
    msg += `📏 *Tamaño:* ${orderState.size}\n`;
    msg += `🔢 *Cantidad:* ${orderState.quantity}\n`;
    msg += `🧀 *Toppings:* \n   ${toppingsText}\n`;
    if (orderState.notes) {
      msg += `📝 *Instrucciones:* ${orderState.notes}\n`;
    }
    msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `💰 *Total estimado:* $${total} ${CONFIG.currency}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `📍 *¿Me confirman tiempo estimado de preparación?* ¡Muchas gracias! 🙌`;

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
