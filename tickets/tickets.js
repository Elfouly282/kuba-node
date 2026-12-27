const page = document.getElementById('page');
const mobileBar = document.getElementById('mobile-bar');
const params = new URLSearchParams(location.search);
const state = {
  ad: null,
  date: '',
  qty: {},
  extras: {},
  quote: null,
};

const esc = (value) => String(value || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const money = (value) => `${Math.round(Number(value) || 0).toLocaleString('ar-EG')} جنيه`;

const media = (url) => {
  if (!url) return '';
  const local = String(url).replace(/^https?:\/\/[^/]+/, location.origin);
  return local.includes('?') ? local : `${local}?v=20261227`;
};

const ymd = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const addDays = (count) => {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + count);
  return date;
};

const dayName = (date) => date.toLocaleDateString('ar-EG', { weekday: 'long' });
const dayShort = (date) => date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });

const selectedTickets = () => Object.entries(state.qty)
  .filter(([, quantity]) => quantity > 0)
  .map(([id, quantity]) => `${id}:${quantity}`)
  .join(',');

const selectedExtras = () => Object.entries(state.extras)
  .filter(([, on]) => on)
  .map(([id]) => id)
  .join(',');

const ticketById = (id) => (state.ad.tickets || []).find((item) => item.id === id);

async function loadListing() {
  let id = params.get('id');
  if (!id) {
    const list = await fetch('/api/v1/advertisements?limit=100', {
      headers: { 'Accept-Language': 'ar' },
    }).then((res) => res.json());
    const ads = list.data?.advertisements || [];
    const park = ads.find((item) => item.booking?.mode === 'ticket' || item.type === 'theme_park');
    id = park && (park.id || park._id);
  }
  if (!id) throw new Error('مفيش مدينة ملاهي ظاهرة.');

  const res = await fetch(`/api/v1/advertisements/${id}`, {
    headers: { 'Accept-Language': 'ar' },
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.message || 'تعذر تحميل التذاكر');
  state.ad = body.data.advertisement;
  state.date = ymd(new Date());
  (state.ad.tickets || []).forEach((ticket) => { state.qty[ticket.id] = 0; });
  (state.ad.stay?.addOns || []).forEach((item) => { state.extras[item.id || item._id] = false; });
  render();
}

function render() {
  const ad = state.ad;
  const photos = [ad.image, ...(ad.images || [])].map(media).filter(Boolean);
  const cover = photos[0] || '';
  const side = photos.filter((src) => src !== cover).slice(0, 2);
  if (side.length < 2 && cover) {
    while (side.length < 2) side.push(cover);
  }
  const hours = ad.attributes?.opening_hours || 'السبت–الخميس 10 ص–7 م، الجمعة حتى 9 م';
  const place = ad.address || [ad.city?.name, ad.region?.name, ad.location].filter(Boolean).join(' · ');
  const days = [0, 1, 2, 3, 4, 5, 6].map((offset) => {
    const date = addDays(offset);
    const value = ymd(date);
    const label = offset === 0 ? 'النهارده' : offset === 1 ? 'بكرة' : dayName(date);
    return `<button type="button" class="day${state.date === value ? ' active' : ''}" data-date="${value}"><small>${esc(label)}</small>${esc(dayShort(date))}</button>`;
  }).join('');

  page.innerHTML = `
    <section class="hero">
      <img src="${esc(cover)}" alt="${esc(ad.title)}">
      <div class="side-photos">
        ${side.map((src) => `<img src="${esc(src)}" alt="">`).join('') || `<img src="${esc(cover)}" alt="">`}
      </div>
    </section>
    <section class="wrap">
      <div>
        <h1>${esc(ad.title || 'دريم بارك القاهرة')}</h1>
        <p class="place">${esc(place)}</p>
        <p class="app-note">الحجز ده من تطبيق كوبا تورز. التذكرة هتوصلك على حسابك في الأبلكيشن.</p>
        <div class="chips">
          <span class="chip">${esc(hours)}</span>
          <span class="chip">الأطفال أقل من 3 سنين مجانًا</span>
          <span class="chip">من 3 سنين التذكرة كاملة</span>
        </div>
        <div class="how">
          <div><b>1</b> اختار يوم الزيارة</div>
          <div><b>2</b> اختار التذكرة والعدد</div>
          <div><b>3</b> زوّد إضافات لو حابب</div>
          <div><b>4</b> شوف الإجمالي واحجز</div>
        </div>

        <section class="step">
          <h2 class="step-title">1. يوم الزيارة</h2>
          <p class="hint">اختار اليوم اللي هتروح فيه. التذكرة ليوم واحد.</p>
          <div class="days">${days}</div>
          <input id="visit-date" type="date" min="${ymd(new Date())}" value="${esc(state.date)}">
        </section>

        <section class="step">
          <h2 class="step-title">2. نوع التذكرة والعدد</h2>
          <p class="hint">كل باقة ليها سعر ومميزات. زوّد العدد بالزرار +.</p>
          ${(ad.tickets || []).map(ticketCard).join('')}
        </section>

        <section class="step">
          <h2 class="step-title">3. إضافات اختيارية</h2>
          <p class="hint">الألعاب المدفوعة ودريم زوو مش داخلين في تذكرة الدخول.</p>
          ${(ad.stay?.addOns || []).map(extraCard).join('') || '<p class="hint">مفيش إضافات.</p>'}
        </section>
      </div>
      <aside class="summary" id="summary"></aside>
    </section>
  `;

  page.querySelectorAll('[data-date]').forEach((button) => {
    button.addEventListener('click', () => setDate(button.dataset.date));
  });
  document.getElementById('visit-date').addEventListener('change', (event) => setDate(event.target.value));
  page.querySelectorAll('[data-qty]').forEach((button) => {
    button.addEventListener('click', () => changeQty(button.dataset.id, Number(button.dataset.qty)));
  });
  page.querySelectorAll('[data-extra]').forEach((input) => {
    input.addEventListener('change', () => {
      state.extras[input.dataset.extra] = input.checked;
      input.closest('.extra')?.classList.toggle('selected', input.checked);
      refreshQuote();
    });
  });
  renderSummary();
}

function ticketCard(ticket) {
  const quantity = state.qty[ticket.id] || 0;
  const hasOffer = Number(ticket.basePrice) > Number(ticket.finalPrice);
  const includes = (ticket.includes || []).map((item) => `<li>${esc(item)}</li>`).join('');
  const family = ticket.audience === 'family';
  return `
    <article class="ticket${quantity ? ' selected' : ''}" data-ticket="${esc(ticket.id)}">
      <div>
        <h3>${esc(ticket.title)}</h3>
        <p>${esc(String(ticket.description || '').replace(/\s*السعر المعلن.*$/, ''))}</p>
        <ul class="includes">${includes}</ul>
        <div class="price">
          ${money(ticket.finalPrice)}
          <span class="unit">${family ? ' للباقة' : ' للفرد'}</span>
          ${hasOffer ? `<span class="was">${money(ticket.basePrice)}</span><span class="offer"> عرض</span>` : ''}
        </div>
      </div>
      <div class="qty">
        <button type="button" data-qty="-1" data-id="${esc(ticket.id)}">−</button>
        <span data-count="${esc(ticket.id)}">${quantity}</span>
        <button type="button" data-qty="1" data-id="${esc(ticket.id)}">+</button>
      </div>
    </article>
  `;
}

function extraCard(item) {
  const id = item.id || item._id;
  const on = Boolean(state.extras[id]);
  return `
    <label class="extra${on ? ' selected' : ''}">
      <div>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.description || '')}</p>
        <div class="price">${money(item.price)}</div>
      </div>
      <input type="checkbox" data-extra="${esc(id)}" ${on ? 'checked' : ''}>
    </label>
  `;
}

function setDate(value) {
  if (!value) return;
  state.date = value;
  page.querySelectorAll('[data-date]').forEach((button) => {
    button.classList.toggle('active', button.dataset.date === value);
  });
  const input = document.getElementById('visit-date');
  if (input) input.value = value;
  refreshQuote();
  renderSummary();
}

function changeQty(id, delta) {
  const ticket = ticketById(id);
  const max = Number(ticket?.maxPerBooking) || 10;
  const next = Math.max(0, Math.min(max, (state.qty[id] || 0) + delta));
  state.qty[id] = next;
  const count = page.querySelector(`[data-count="${id}"]`);
  if (count) count.textContent = String(next);
  page.querySelector(`[data-ticket="${id}"]`)?.classList.toggle('selected', next > 0);
  refreshQuote();
}

function visitLabel() {
  if (!state.date) return '';
  const date = new Date(`${state.date}T12:00:00`);
  return date.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
}

function renderSummary() {
  const box = document.getElementById('summary');
  const empty = !selectedTickets();
  const ticketLines = (state.quote?.selectedTickets || []).map((item) => ({
    label: item.title,
    quantity: item.quantity,
    amount: item.amount,
  }));
  const extraLines = (state.quote?.selectedAddOns || []).map((item) => ({
    label: item.title,
    amount: item.price,
  }));
  const lines = [...ticketLines, ...extraLines];
  const total = money(state.quote?.total || 0);
  const html = `
    <h2>ملخص الحجز</h2>
    <p class="visit">يوم الزيارة: ${esc(visitLabel())}</p>
    ${empty ? '<p class="hint">اختار تذكرة واحدة على الأقل من الخطوة 2.</p>' : lines.map((line) => `
      <div class="line"><span>${esc(line.label)}${line.quantity ? ` × ${line.quantity}` : ''}</span><strong>${money(line.amount)}</strong></div>
    `).join('')}
    <div class="total"><span>الإجمالي</span><span>${total}</span></div>
    <button class="book" id="book-btn" ${empty || !state.quote ? 'disabled' : ''}>احجز من كوبا تورز</button>
    <p class="note" id="book-note">الدفع عند الوصول من خلال حجزك في تطبيق كوبا تورز.</p>
  `;
  if (box) {
    box.innerHTML = html;
    document.getElementById('book-btn')?.addEventListener('click', book);
  }
  const mobileTotal = document.getElementById('mobile-total');
  const mobileBook = document.getElementById('mobile-book');
  if (mobileBar) mobileBar.hidden = false;
  if (mobileTotal) mobileTotal.textContent = total;
  if (mobileBook) {
    mobileBook.disabled = empty || !state.quote;
    mobileBook.onclick = book;
  }
}

let quoteTimer;
function refreshQuote() {
  clearTimeout(quoteTimer);
  quoteTimer = setTimeout(runQuote, 160);
}

async function runQuote() {
  const tickets = selectedTickets();
  if (!tickets || !state.date) {
    state.quote = null;
    renderSummary();
    return;
  }
  const extras = selectedExtras();
  const url = `/api/v1/bookings/check?advertisement=${state.ad.id}&date=${state.date}&tickets=${encodeURIComponent(tickets)}${extras ? `&addOns=${encodeURIComponent(extras)}` : ''}`;
  const res = await fetch(url, { headers: { 'Accept-Language': 'ar' } });
  const body = await res.json();
  if (!res.ok) {
    state.quote = null;
    renderSummary();
    const note = document.getElementById('book-note');
    if (note) note.textContent = body.message || 'اليوم ده مش متاح.';
    return;
  }
  state.quote = { ...body.data.quote, available: body.data.available };
  renderSummary();
}

async function book() {
  const note = document.getElementById('book-note');
  const token = localStorage.getItem('token') || localStorage.getItem('kuba_token') || '';
  if (!token) {
    if (note) note.textContent = 'السعر ظاهر. سجّل دخولك في تطبيق كوبا تورز عشان تحفظ الحجز.';
    return;
  }
  const tickets = Object.entries(state.qty)
    .filter(([, quantity]) => quantity > 0)
    .map(([id, quantity]) => ({ id, quantity }));
  const addOns = Object.entries(state.extras).filter(([, on]) => on).map(([id]) => id);
  const res = await fetch('/api/v1/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      'Accept-Language': 'ar',
    },
    body: JSON.stringify({
      advertisement: state.ad.id,
      date: state.date,
      tickets,
      addOns,
      paymentMethod: 'on_arrival',
      guestDetails: { adults: 1, children: 0 },
    }),
  });
  const body = await res.json();
  if (!res.ok) {
    if (note) note.textContent = body.message || 'الحجز ماتسجلش.';
    return;
  }
  const reference = body.data?.booking?.reference || body.data?.booking?.confirmation?.reference || '';
  if (note) note.outerHTML = `<div class="ok">تم الحجز من تطبيق كوبا تورز. رقم الحجز: ${esc(reference || 'تم الحفظ')}</div>`;
}

loadListing().catch((error) => {
  page.innerHTML = `<p class="error">${esc(error.message)}</p>`;
});
