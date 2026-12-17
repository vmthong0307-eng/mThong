"use strict";

const iconPaths = {
  back: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  eyeOff: '<path d="m3 3 18 18M10 6.2a11 11 0 0 1 2-.2c6.5 0 10 6 10 6a13 13 0 0 1-2.5 2.8M6 7.7C3.4 9.4 2 12 2 12s3.5 6 10 6a11 11 0 0 0 4.1-.8"/>',
  trash: '<path d="M4 7h16m-2 0-1 14H7L6 7m3 0V4h6v3m-5 4v6m4-6v6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 3v4"/>',
  bolt: '<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>',
  truck: '<path d="M1 4h14v13H1zM15 9h4l4 4v4h-8"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/>',
  bag: '<path d="M4 7h16l1 14H3L4 7Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  laptop: '<path d="M4 5h16v11H4zM2 19h20"/>',
  headphones: '<path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/>',
  watch: '<rect x="6" y="6" width="12" height="12" rx="4"/><path d="m9 6 1-4h4l1 4m-6 12 1 4h4l1-4m-3-9v3l2 1"/>',
  plug: '<path d="M8 3v5m8-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v2a2 2 0 0 0 2 2h3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8 12 3 3 5-5"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  box: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm9 5-9 5-9-5m9 5v10"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 5a3 3 0 0 1 0 6m3 3a4 4 0 0 1 3 4v3"/>',
  chart: '<path d="M3 3v18h18M8 16v-4m5 4V8m5 8V5"/>',
  settings: '<path d="M3 6h18M3 12h18M3 18h18"/><path d="M8 4v4m8 2v4m-6 2v4"/>',
  external: '<path d="M13 4h7v7m0-7-9 9m8 0v7H4V5h7"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 5-2 7-3 8h18c-1-1-3-3-3-8m-8 11a2 2 0 0 0 4 0"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 10h18"/>',
  money: '<circle cx="12" cy="12" r="9"/><path d="M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9m3-10v12"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>'
};

function showIcons(root = document) {
  for (const icon of root.querySelectorAll("i[data-icon]:empty")) {
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + iconPaths[icon.dataset.icon] + '</svg>';
  }
}

function drawChart(canvas, report) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (width <= 0 || height <= 0) return;

  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const fontSize = Math.max(10, rootSize * .67);
  ctx.font = fontSize + 'px "Segoe UI", Arial, sans-serif';

  const left = rootSize * 3.8;
  const right = width - rootSize * (width < 380 ? 1.9 : 6.4);
  const top = rootSize * .9;
  const bottom = height - rootSize * 2.7;
  const step = Math.max(1, Math.ceil(Math.max(...report.sales) / 3));
  const midY = value => bottom - (bottom - top) * value / (step * 3);
  const points = report.sales.map((value, index) => ({
    x: left + (right - left) * index / (report.sales.length - 1),
    y: midY(value)
  }));

  ctx.strokeStyle = "#eeebf3";
  ctx.fillStyle = "#666272";
  ctx.textBaseline = "middle";
  for (const value of [0, step, step * 2, step * 3]) {
    const y = midY(value);
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
    ctx.textAlign = "right";
    ctx.fillText(value.toLocaleString("vi-VN"), left - rootSize * 1.9, y);
  }

  ctx.textAlign = "center";
  points.forEach((point, index) => ctx.fillText(report.labels[index], point.x, bottom + rootSize * 1.25));

  const gradient = ctx.createLinearGradient(0, top, 0, bottom);
  gradient.addColorStop(0, "#6c42d444");
  gradient.addColorStop(1, "#6c42d406");
  ctx.beginPath();
  points.forEach(point => ctx.lineTo(point.x, point.y));
  ctx.lineTo(right, bottom);
  ctx.lineTo(left, bottom);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.beginPath();
  points.forEach(point => ctx.lineTo(point.x, point.y));
  ctx.strokeStyle = "#6337ce";
  ctx.lineWidth = 2;
  ctx.stroke();
  for (const point of points) {
    ctx.beginPath();
    ctx.arc(point.x, point.y, rootSize * .23, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.stroke();
  }

  canvas.setAttribute("aria-label", "Doanh thu " + report.labels.map((label, index) =>
    label + " là " + report.sales[index].toLocaleString("vi-VN") + " triệu đồng").join(", "));
}

const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const formatMoney = value => money.format(value);
const dateFormat = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh", dateStyle: "short", timeStyle: "short"
});
const showDate = value => dateFormat.format(new Date(value.replace(" ", "T") + "+07:00"));
const normalize = value => value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/đ/g, "d").trim();
const escapeText = value => String(value ?? "").replace(/[&<>"']/g, letter => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[letter]);
const orderCode = id => "NVT-" + String(id).padStart(4, "0");
const byId = id => document.getElementById(id);

const states = {
  pending: ["Chờ xác nhận", "amber", ["confirmed", "cancelled"]],
  confirmed: ["Đã xác nhận", "purple", ["shipping", "cancelled"]],
  shipping: ["Đang giao", "purple", ["completed", "cancelled"]],
  completed: ["Hoàn tất", "green", []],
  cancelled: ["Đã hủy", "amber", []]
};
const categories = ["Điện thoại", "Laptop", "Âm thanh", "Đồng hồ", "Phụ kiện"];
let csrf = "";
let user = null;

function syncAdminHeader() {
  const isAdmin = user?.role === "admin";
  for (const el of document.querySelectorAll(".cart-button")) {
    el.hidden = isAdmin;
  }
}

async function api(action, body) {
  const response = await fetch("api.php?action=" + action, body === undefined ? {} : {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => {
    throw new Error("Không đọc được phản hồi máy chủ. Hãy mở trang qua Apache và kiểm tra PHP.");
  });
  if (!response.ok) throw new Error(data.error || "Không thực hiện được yêu cầu.");
  if ("csrf" in data) {
    csrf = data.csrf;
    user = data.user;
    syncAdminHeader();
  }
  return data;
}

function connectForm(form, send, success, confirmText) {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(form));
    if (confirmText) {
      const promptMsg = typeof confirmText === "function" ? confirmText(fields) : confirmText;
      if (promptMsg && !confirm(promptMsg)) return;
    }
    const button = form.querySelector('[type="submit"]');
    const message = form.querySelector(".form-message");
    message.textContent = "";
    button.disabled = true;
    try {
      await send(fields);
      await success();
    } catch (error) {
      message.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
}

function authForm(register = false) {
  return `<form class="shop-form">
    ${register ? '<label>Họ tên<input name="name" autocomplete="name" required maxlength="100"></label>' : ""}
    <label>Email<input name="email" type="email" autocomplete="email" required maxlength="190"></label>
    <label>Mật khẩu<input name="password" type="password" autocomplete="${register ? 'new-password' : 'current-password'}" minlength="8" maxlength="72" required></label>
    <p class="form-message" role="alert"></p>
    <button class="button button-purple" type="submit">${register ? 'Đăng ký' : 'Đăng nhập'}</button>
  </form>`;
}

function orderTable(rows) {
  if (!rows.length) return '<p class="empty">Chưa có đơn hàng phù hợp.</p>';
  return `<table aria-label="Danh sách đơn hàng">
    <thead><tr><th scope="col">Mã đơn</th><th scope="col">Người nhận</th><th scope="col">Số điện thoại</th><th scope="col">Ngày đặt</th><th scope="col">Tổng tiền</th><th scope="col">Trạng thái</th></tr></thead>
    <tbody>${rows.map(order => {
      const [label, color] = states[order.status];
      return `<tr><td><button type="button" class="order-link" data-order="${Number(order.id)}">#${orderCode(order.id)}</button></td><td>${escapeText(order.recipient)}</td><td>${escapeText(order.phone || "—")}</td><td>${showDate(order.created_at)}</td><td><strong>${formatMoney(order.total)}</strong></td><td><span class="pill ${color}">${label}</span></td></tr>`;
    }).join("")}</tbody>
  </table>`;
}

function orderDetails(order) {
  const [label, color] = states[order.status];
  return `<div class="account-info">
    <p><strong>Người nhận</strong> ${escapeText(order.recipient)} · ${escapeText(order.phone)}</p>
    <p><strong>Địa chỉ</strong> ${escapeText(order.address)}</p>
    <p><strong>Trạng thái</strong> <span class="pill ${color}">${label}</span></p>
    <ul class="cart-list">${order.items.map(item => `
      <li><span>${escapeText(item.product_name)} × ${Number(item.quantity)}</span><strong>${formatMoney(item.unit_price * item.quantity)}</strong></li>`).join("")}</ul>
    <p><strong>Phí giao hàng</strong> ${formatMoney(order.shipping)}</p>
    <div class="cart-total"><strong>Tổng thanh toán khi nhận hàng</strong><strong class="price">${formatMoney(order.total)}</strong></div>
  </div>`;
}

function openDialog(dialog, title, content) {
  dialog.querySelector("h2").textContent = title;
  const body = dialog.querySelector(".dialog-heading + div");
  body.innerHTML = content;
  showIcons(body);
  if (!dialog.open) dialog.showModal();
  return body;
}

const cartStorageKey = "nova-xampp-cart";
const lastAddedKey = "nova-xampp-last-added";
const freeShippingAt = 1000000;
const standardShipping = 30000;

function readCart() {
  const cart = new Map();
  try {
    const saved = JSON.parse(localStorage.getItem(cartStorageKey) || "{}");
    for (const [id, amount] of Object.entries(saved || {})) {
      if (/^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id)) &&
          Number.isInteger(amount) && amount > 0 && amount <= 999) cart.set(Number(id), amount);
    }
  } catch {
    // A malformed or inaccessible saved cart starts empty.
  }
  return cart;
}

function updateCartBadge(cart) {
  const total = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  const badge = byId("cart-count");
  if (badge) {
    badge.hidden = total === 0;
    badge.textContent = total;
  }
  return total;
}

async function setupAuthPage() {
  const form = byId("auth-form");
  const dialog = byId("store-dialog");
  const register = document.body.dataset.page === "register";
  const returnToCart = new URLSearchParams(location.search).get("tiep-tuc") === "gio-hang";
  const returnToSupport = new URLSearchParams(location.search).get("tiep-tuc") === "ho-tro";
  const destination = returnToCart ? "gio-hang.html?thanh-toan=1" : returnToSupport ? "ho-tro.html" : "index.html";
  updateCartBadge(readCart());
  if (returnToCart || returnToSupport) byId("auth-switch").href += "?tiep-tuc=" + (returnToCart ? "gio-hang" : "ho-tro");

  form.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.password) {
      const input = byId(button.dataset.password);
      const shown = input.type === "password";
      input.type = shown ? "text" : "password";
      button.setAttribute("aria-pressed", String(shown));
      const label = input.name === "password_confirm" ? "mật khẩu xác nhận" : "mật khẩu";
      button.setAttribute("aria-label", (shown ? "Ẩn " : "Hiện ") + label);
      button.innerHTML = '<i data-icon="' + (shown ? "eyeOff" : "eye") + '"></i>';
      showIcons(button);
    }
    if (button.dataset.info === "forgot") {
      openDialog(dialog, "Quên mật khẩu?", '<p class="dialog-copy">Bản chạy trên XAMPP chưa gửi email đặt lại mật khẩu. Liên hệ người quản trị cửa hàng để được hỗ trợ.</p>');
    }
    if (button.dataset.info === "terms") {
      openDialog(dialog, "Điều khoản sử dụng", '<p class="dialog-copy">Thông tin tài khoản và địa chỉ giao hàng được dùng để xử lý đơn. Hãy cung cấp thông tin chính xác và giữ bí mật mật khẩu. Code lỏ tranh tày nhận thanh toán khi giao hàng.</p>');
    }
  });

  try {
    await api("session");
    if (user) {
      location.replace(destination);
      return;
    }
    connectForm(form, fields => {
      if (register && fields.password !== fields.password_confirm) throw new Error("Mật khẩu xác nhận không khớp.");
      return api(register ? "register" : "login", fields);
    }, () => location.assign(destination));
    form.querySelector('[type="submit"]').disabled = false;
  } catch (error) {
    byId("auth-message").textContent = error.message;
  }
}

async function setupStore() {
  const list = byId("products");
  const search = byId("search");
  const priceRange = byId("price-range");
  const priceSort = byId("price-sort");
  const status = byId("store-status");
  const dialog = byId("store-dialog");
  const categoryButtons = [...document.querySelectorAll("[data-category]")];
  const cart = readCart();
  const selectedIds = new Set(cart.keys());
  const cartPage = document.body.dataset.page === "cart";
  const productPage = document.body.dataset.page === "product";
  const params = new URLSearchParams(location.search);
  const accountLink = byId("account-link");
  let productsLoaded = false;
  let checkoutKey = "";
  let submittingOrder = false;
  let products = [];
  let category = "";
  let onlyOffers = params.get("khuyen-mai") === "1";
  if (!cartPage && !productPage) search.value = params.get("q") || "";

  updateCartBadge(cart);

  function updateCart() {
    updateCartBadge(cart);
    for (const id of [...selectedIds]) {
      if (!cart.has(id)) selectedIds.delete(id);
    }
    try {
      localStorage.setItem(cartStorageKey, JSON.stringify(Object.fromEntries(cart)));
    } catch {
      // The current cart still works when browser storage is disabled.
    }
  }

  async function loadProducts() {
    if (productPage) {
      const id = new URLSearchParams(location.search).get("id") || "";
      if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > 2147483647) throw new Error("Không tìm thấy sản phẩm.");
      products = [(await api("product&id=" + id)).product];
      return;
    }
    products = (await api("products")).products;
    productsLoaded = true;
    if (cartPage) renderCart();
    else render();
  }

  async function renderDetail() {
    const { renderProduct } = await import("./assets/js/product-page.js");
    renderProduct(products[0], user?.role === "admin", id => changeCart(id, 1), { escapeText, formatMoney, showIcons });
  }

  function render() {
    const isAdmin = user?.role === "admin";
    const query = normalize(search.value);
    const range = priceRange ? priceRange.value : "";
    let minPrice = 0;
    let maxPrice = Infinity;
    if (range) {
      const [min, max] = range.split("-").map(Number);
      minPrice = min;
      maxPrice = max;
    }
    let visible = products.filter(product => {
      const price = Number(product.price);
      return (!category || product.category === category) &&
        (!onlyOffers || Number(product.old_price) > price) &&
        price >= minPrice && price <= maxPrice &&
        normalize(product.name + " " + product.brand + " " + product.category).includes(query);
    });
    const sortMode = priceSort ? priceSort.value : "default";
    if (sortMode === "asc") visible = [...visible].sort((a, b) => Number(a.price) - Number(b.price));
    else if (sortMode === "desc") visible = [...visible].sort((a, b) => Number(b.price) - Number(a.price));

    byId("products-title").textContent = category || (onlyOffers ? "Sản phẩm khuyến mãi" : query ? "Kết quả tìm kiếm" : "Sản phẩm nổi bật");
    for (const button of categoryButtons) button.setAttribute("aria-pressed", String(category === button.dataset.category));
    list.innerHTML = visible.map(product => `
      <article class="product">
        <a class="product-view" href="san-pham.html?id=${Number(product.id)}" aria-label="Xem ${escapeText(product.name)}">
          ${product.image ? `<img class="product-image" src="${escapeText(product.image)}" alt="" width="188" height="110">` : '<span class="product-image product-placeholder"><i data-icon="box"></i></span>'}
        ${product.badge ? `<span class="product-badge ${["Mới", "Bán chạy"].includes(product.badge) ? "green" : ""}">${escapeText(product.badge)}</span>` : ""}
        <div class="product-description">
          <p class="product-category">${escapeText(product.category)}${Number(product.stock) ? "" : " · Hết hàng"}</p>
          <h3>${escapeText(product.name)}</h3><strong class="price">${formatMoney(product.price)}</strong>
          ${Number(product.old_price) > Number(product.price) ? `<del class="old-price">${formatMoney(product.old_price)}</del>` : ""}
        </div>
        </a>
        ${isAdmin ? "" : `<button class="add-product" type="button" data-add="${Number(product.id)}" ${Number(product.stock) ? "" : "disabled"} aria-label="Thêm ${escapeText(product.name)} vào giỏ"><i data-icon="plus"></i></button>`}
      </article>`).join("");
    byId("empty-products").hidden = visible.length > 0;
    showIcons(list);
  }

  function changeCart(id, delta) {
    if (user?.role === "admin") return false;
    const amount = (cart.get(id) ?? 0) + delta;
    const product = products.find(item => Number(item.id) === id);
    if (delta > 0 && (!product || amount > Math.min(999, Number(product.stock)))) {
      status.textContent = "Số lượng yêu cầu vượt số lượng còn trong kho.";
      return false;
    }
    if (amount > 0) {
      cart.set(id, amount);
      selectedIds.add(id);
    } else {
      cart.delete(id);
      selectedIds.delete(id);
    }
    checkoutKey = "";
    updateCart();
    if (!cartPage && delta > 0) {
      try {
        sessionStorage.setItem(lastAddedKey, String(id));
      } catch {
        // The notice is optional when browser storage is unavailable.
      }
    }
    status.textContent = !cartPage && delta > 0 ? product.name + " đã được thêm vào giỏ hàng." : "Đã cập nhật giỏ hàng.";
    return true;
  }

  function showAccount() {
    if (!user) {
      location.assign("dang-nhap.html");
      return;
    }
    const isAdmin = user.role === "admin";
    openDialog(dialog, "Tài khoản", `<div class="account-info"><p><strong>${escapeText(user.name)}</strong></p><p>${escapeText(user.email)}</p></div>
      <div class="dialog-actions">
        ${isAdmin
          ? '<a class="button button-purple" href="quan-ly.html">Trang quản lý</a>'
          : '<button class="button button-purple" type="button" data-action="orders">Đơn hàng của tôi</button><a class="button" href="ho-tro.html">Hỗ trợ</a>'}
        <button class="button" type="button" data-action="logout">Đăng xuất</button>
      </div><p class="form-message" role="alert"></p>`);
  }

  function selectedEntries() {
    return [...cart].filter(([id]) => selectedIds.has(id));
  }

  function renderCart() {
    const isAdmin = user?.role === "admin";
    const adminNotice = byId("cart-admin-notice");
    const cartContent = byId("cart-page-content");
    if (adminNotice) adminNotice.hidden = !isAdmin;
    if (cartContent) cartContent.hidden = isAdmin;
    if (isAdmin) {
      byId("cart-notice").hidden = true;
      byId("cart-shipping-banner").hidden = true;
      return;
    }

    const listEl = byId("cart-lines");
    let subtotal = 0;
    let selectedQty = 0;
    let selectedUnavailable = false;
    let lastAdded = 0;
    try {
      lastAdded = Number(sessionStorage.getItem(lastAddedKey));
    } catch {
      // The cart can be displayed without a notification.
    }
    const entries = [...cart].reverse();
    listEl.innerHTML = entries.map(([id, quantity]) => {
      const product = products.find(item => Number(item.id) === id);
      const canBuy = product && quantity <= Number(product.stock);
      const name = escapeText(product?.name || "Sản phẩm đã ngừng bán");
      const checked = selectedIds.has(id);
      if (checked) {
        if (product) subtotal += Number(product.price) * quantity;
        selectedQty += quantity;
        selectedUnavailable ||= !canBuy;
      }

      return `<li class="cart-line">
        <label class="cart-check-wrap" aria-label="Chọn ${name}">
          <input type="checkbox" class="cart-check" data-select="${id}" ${checked ? "checked" : ""}>
        </label>
        <div class="cart-product">
          ${product?.image ? `<img src="${escapeText(product.image)}" alt="" width="188" height="110">` : '<span class="cart-image-placeholder"><i data-icon="box"></i></span>'}
          <div><h3>${name}</h3><p>${canBuy ? escapeText(product.category + " · " + product.brand) : "Đã ngừng bán hoặc không đủ hàng."}</p></div>
        </div>
        <div class="quantity"><button type="button" data-quantity="${id}" data-delta="-1" aria-label="Giảm số lượng ${name}">−</button>
          <span>${quantity}</span><button type="button" data-quantity="${id}" data-delta="1" ${product && quantity < Math.min(999, Number(product.stock)) ? "" : "disabled"} aria-label="Tăng số lượng ${name}">+</button></div>
        <strong class="price">${product ? formatMoney(Number(product.price) * quantity) : "—"}</strong>
        <button type="button" class="icon-button cart-remove" data-remove="${id}" aria-label="Xóa ${name}"><i data-icon="trash"></i></button>
      </li>`;
    }).join("");
    showIcons(listEl);

    const count = updateCartBadge(cart);
    const shipping = subtotal >= freeShippingAt || !selectedQty ? 0 : standardShipping;
    byId("cart-items-count").textContent = count + " sản phẩm";
    const selectAllWrap = byId("cart-select-all-wrap");
    const selectAllBox = byId("cart-select-all");
    if (selectAllWrap && selectAllBox) {
      selectAllWrap.hidden = count === 0;
      selectAllBox.checked = cart.size > 0 && selectedIds.size === cart.size;
      selectAllBox.indeterminate = selectedIds.size > 0 && selectedIds.size < cart.size;
    }
    byId("cart-empty").hidden = count > 0;
    const selCountEl = byId("cart-selected-count");
    if (selCountEl) selCountEl.textContent = selectedQty + " sản phẩm";
    byId("cart-subtotal").textContent = formatMoney(subtotal);
    byId("cart-total").textContent = formatMoney(subtotal + shipping);
    byId("cart-shipping").textContent = selectedQty && !shipping ? "Miễn phí" : formatMoney(shipping);
    byId("cart-shipping").classList.toggle("free-shipping", Boolean(selectedQty && !shipping));
    byId("cart-shipping-banner").hidden = selectedUnavailable || !selectedQty;
    byId("cart-shipping-text").textContent = shipping
      ? "Mua thêm " + formatMoney(freeShippingAt - subtotal) + " để được miễn phí giao hàng."
      : "Đơn hàng đã chọn đủ điều kiện miễn phí giao hàng.";
    document.querySelector(".cart-checkout").disabled = !selectedQty || selectedUnavailable;
    const added = products.find(item => Number(item.id) === lastAdded);
    byId("cart-notice").hidden = !added || !cart.has(lastAdded);
    if (added) byId("cart-notice-text").textContent = added.name + " đã được thêm vào giỏ hàng của bạn.";
  }

  function showCheckout() {
    const chosen = selectedEntries();
    if (!productsLoaded || !chosen.length || submittingOrder || document.querySelector(".cart-checkout").disabled) return;
    if (!user) {
      location.assign("dang-nhap.html?tiep-tuc=gio-hang");
      return;
    }
    if (user.role === "admin") {
      openDialog(dialog, "Không khả dụng", '<p class="form-message" role="alert">Tài khoản quản trị không thể đặt mua sản phẩm.</p>');
      return;
    }
    const subtotal = chosen.reduce((sum, [id, quantity]) =>
      sum + Number(products.find(item => Number(item.id) === id)?.price || 0) * quantity, 0);
    const shipping = subtotal >= freeShippingAt ? 0 : standardShipping;
    const body = openDialog(dialog, "Đặt hàng (" + chosen.length + " sản phẩm)", `<form class="shop-form">
      <label>Người nhận<input name="recipient" value="${escapeText(user.name)}" autocomplete="name" maxlength="100" required></label>
      <label>Số điện thoại<input name="phone" type="tel" autocomplete="tel" maxlength="24" required></label>
      <label>Địa chỉ giao hàng<textarea name="address" autocomplete="street-address" maxlength="255" required></textarea></label>
      <p>Phí giao hàng <strong>${formatMoney(shipping)}</strong></p>
      <p>Thanh toán khi nhận hàng <strong>${formatMoney(subtotal + shipping)}</strong></p>
      <p class="form-message" role="alert"></p>
      <button class="button button-purple" type="submit">Xác nhận đặt hàng</button>
      <button class="text-button" type="button" data-action="cart">Về giỏ hàng</button>
    </form>`);
    const form = body.querySelector("form");
    api("delivery").then(({ delivery }) => {
      if (!delivery || !form.isConnected || !dialog.open) return;
      if (!form.elements.phone.value) form.elements.phone.value = delivery.phone;
      if (!form.elements.address.value) form.elements.address.value = delivery.address;
    }).catch(() => {});
    let placed;
    connectForm(form, async fields => {
      if (submittingOrder) throw new Error("Đơn hàng đang được gửi.");
      submittingOrder = true;
      checkoutKey ||= crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, "0")).join("").replace(/^(........)(....)(....)(....)(............)$/, "$1-$2-$3-$4-$5");
      try {
        placed = (await api("checkout", {
          ...fields, request_key: checkoutKey, items: chosen.map(([id, quantity]) => ({ id, quantity }))
        })).order;
      } finally {
        submittingOrder = false;
      }
    }, () => {
      for (const [id] of chosen) {
        cart.delete(id);
        selectedIds.delete(id);
      }
      checkoutKey = "";
      updateCart();
      renderCart();
      openDialog(dialog, "Đặt hàng thành công", `<p>Đơn <strong>#${orderCode(placed.id)}</strong> · ${formatMoney(placed.total)}</p><div class="dialog-actions"><button class="button button-purple" type="button" data-action="orders">Xem đơn hàng</button></div>`);
      loadProducts().catch(error => { status.textContent = error.message; });
    });
  }

  async function showOrders() {
    const data = await api("my-orders");
    openDialog(dialog, "Đơn hàng của tôi", `<div class="table-wrap">${orderTable(data.orders)}</div>`);
  }

  async function openCustomerOrder(id) {
    const { order } = await api("order&id=" + id);
    const canModify = order.status === "pending";
    const controls = canModify
      ? `<p class="order-condition-note">Đơn đang ở trạng thái <strong>Chờ xác nhận</strong>: bạn có thể đổi địa chỉ giao hàng hoặc hủy đơn.</p>
         <div class="dialog-actions">
           <button class="button button-purple" type="button" data-edit-address="${Number(order.id)}">Đổi địa chỉ nhận hàng</button>
           <button class="button button-danger" type="button" data-cancel-order="${Number(order.id)}">Hủy đơn hàng</button>
         </div>`
      : `<p class="order-condition-note">Đơn đang ở trạng thái <strong>${states[order.status][0]}</strong> nên không thể tự đổi địa chỉ hoặc hủy đơn.</p>`;
    openDialog(dialog, "#" + orderCode(order.id), orderDetails(order) + controls +
      '<div class="dialog-actions"><button class="text-button" type="button" data-action="orders">Về danh sách đơn</button></div>');
  }

  async function openEditAddress(id) {
    const { order } = await api("order&id=" + id);
    if (order.status !== "pending") {
      await openCustomerOrder(id);
      return;
    }
    const body = openDialog(dialog, "Đổi địa chỉ đơn #" + orderCode(order.id), `
      <p class="order-condition-note">Điều kiện: Chỉ áp dụng khi đơn đang ở trạng thái <strong>Chờ xác nhận</strong> (chưa bàn giao vận chuyển).</p>
      <form class="shop-form">
        <label>Người nhận<input name="recipient" value="${escapeText(order.recipient)}" maxlength="100" required></label>
        <label>Số điện thoại<input name="phone" type="tel" value="${escapeText(order.phone)}" maxlength="24" required></label>
        <label>Địa chỉ giao hàng mới<textarea name="address" maxlength="255" required>${escapeText(order.address)}</textarea></label>
        <p class="form-message" role="alert"></p>
        <div class="dialog-actions">
          <button class="button button-purple" type="submit">Lưu địa chỉ mới</button>
          <button class="text-button" type="button" data-order="${Number(order.id)}">Quay lại đơn hàng</button>
        </div>
      </form>`);
    connectForm(
      body.querySelector("form"),
      fields => api("update-order-address", { id, ...fields }),
      () => openCustomerOrder(id),
      "Bạn có chắc muốn thay đổi địa chỉ nhận hàng cho đơn #" + orderCode(order.id) + "?"
    );
  }

  for (const button of categoryButtons) button.onclick = () => {
    category = category === button.dataset.category ? "" : button.dataset.category;
    onlyOffers = false;
    search.value = "";
    render();
    byId("san-pham").scrollIntoView({ block: "nearest" });
  };
  function resetFilter(offers = false) {
    category = "";
    search.value = "";
    onlyOffers = offers;
    if (priceRange) priceRange.value = "";
    if (priceSort) priceSort.value = "default";
    render();
  }
  if (!cartPage && !productPage) {
    byId("all-products").onclick = () => resetFilter();
    byId("show-all").onclick = () => resetFilter();
    byId("offers").onclick = () => resetFilter(true);
    search.oninput = render;
    if (priceRange) priceRange.onchange = render;
    if (priceSort) priceSort.onchange = render;
    byId("search-form").onsubmit = event => {
      event.preventDefault();
      byId("san-pham").scrollIntoView();
    };
    list.onclick = event => {
      const add = event.target.closest("[data-add]");
      if (add) changeCart(Number(add.dataset.add), 1);
    };
  } else if (cartPage) {
    document.querySelector(".cart-checkout").onclick = showCheckout;
    const selectAllBox = byId("cart-select-all");
    if (selectAllBox) {
      selectAllBox.onchange = () => {
        selectedIds.clear();
        if (selectAllBox.checked) {
          for (const id of cart.keys()) selectedIds.add(id);
        }
        checkoutKey = "";
        renderCart();
      };
    }
    byId("cart-lines").onchange = event => {
      const box = event.target.closest("[data-select]");
      if (!box) return;
      const id = Number(box.dataset.select);
      if (box.checked) selectedIds.add(id);
      else selectedIds.delete(id);
      checkoutKey = "";
      renderCart();
    };
    byId("cart-lines").onclick = event => {
      const button = event.target.closest("button");
      if (!button || submittingOrder) return;
      const id = Number(button.dataset.quantity || button.dataset.remove);
      const product = products.find(item => Number(item.id) === id);
      const name = product?.name || "sản phẩm này";
      const delta = button.dataset.remove ? -cart.get(id) : Number(button.dataset.delta);
      const willRemove = Boolean(button.dataset.remove) || ((cart.get(id) ?? 0) + delta <= 0);
      if (willRemove && !confirm('Bạn có chắc muốn xóa "' + name + '" khỏi giỏ hàng?')) return;
      changeCart(id, delta);
      renderCart();
      const next = byId("cart-lines").querySelector(`[data-quantity="${id}"][data-delta="${button.dataset.delta}"]:not(:disabled)`) ||
        byId("cart-lines").querySelector("button:not(:disabled)") || document.querySelector(".cart-continue");
      if (next) next.focus();
    };
  }

  accountLink.onclick = event => {
    if (!user) return;
    event.preventDefault();
    showAccount();
  };
  dialog.addEventListener("cancel", event => { if (submittingOrder) event.preventDefault(); });
  dialog.onclick = async event => {
    const button = event.target.closest("button");
    if (!button || submittingOrder) return;
    try {
      if (button.dataset.action === "cart") dialog.close();
      if (button.dataset.action === "orders") await showOrders();
      if (button.dataset.action === "logout") {
        if (!confirm("Bạn có chắc muốn đăng xuất khỏi tài khoản này?")) return;
        await api("logout", {});
        dialog.close();
        status.textContent = "Đã đăng xuất.";
        if (cartPage) renderCart();
        else if (productPage) await renderDetail();
        else render();
      }
      if (button.dataset.order) {
        await openCustomerOrder(Number(button.dataset.order));
      }
      if (button.dataset.editAddress) {
        await openEditAddress(Number(button.dataset.editAddress));
      }
      if (button.dataset.cancelOrder) {
        const id = Number(button.dataset.cancelOrder);
        if (!confirm("Bạn có chắc muốn hủy đơn hàng #" + orderCode(id) + "? Số lượng sản phẩm sẽ được hoàn lại kho.")) return;
        await api("cancel-order", { id });
        await openCustomerOrder(id);
        loadProducts().then(() => productPage && renderDetail()).catch(() => {});
      }
    } catch (error) {
      openDialog(dialog, "Không thực hiện được", `<p class="form-message" role="alert">${escapeText(error.message)}</p>`);
    }
  };
  const session = api("session").catch(error => {
    status.classList.remove("visually-hidden");
    status.classList.add("form-message");
    status.textContent = error.message;
  });
  try {
    await Promise.all([session, loadProducts()]);
    if (cartPage) renderCart();
    else if (productPage) await renderDetail();
    else render();
    if (cartPage && params.get("thanh-toan") === "1" && user && user.role !== "admin") {
      history.replaceState(null, "", "gio-hang.html");
      showCheckout();
    }
  } catch (error) {
    if (cartPage) byId("cart-error").textContent = error.message;
    else if (productPage) byId("product-state").textContent = error.message;
    else list.innerHTML = `<p class="empty" role="alert">${escapeText(error.message)}</p>`;
  }
}

async function setupAdmin() {
  const gate = byId("admin-gate");
  const layout = document.querySelector(".admin-layout");
  const overview = byId("overview");
  const detail = byId("admin-detail");
  const dateRange = byId("date-range");
  const dialog = byId("admin-dialog");
  const sidebar = byId("sidebar");
  const menu = byId("menu-toggle");
  const links = [...document.querySelectorAll("[data-view]")];
  const definitions = {
    "tong-quan": ["Tổng quan kinh doanh", "Theo dõi doanh thu, đơn hàng và tồn kho của cửa hàng."],
    "don-hang": ["Đơn hàng", "Tra cứu, lọc, phân trang và cập nhật trạng thái giao hàng."],
    "san-pham": ["Sản phẩm", "Quản lý danh mục, giá bán và tồn kho."],
    "khach-hang": ["Khách hàng", "Xem danh sách tài khoản khách hàng."],
    "ho-tro": ["Hỗ trợ khách hàng", "Đọc và phản hồi các yêu cầu hỗ trợ của cửa hàng."],
    "bao-cao": ["Báo cáo", "Doanh thu tính theo ngày hoàn tất đơn."],
    "cai-dat": ["Tài khoản", "Thông tin tài khoản quản trị đang đăng nhập."]
  };
  let data;
  let reportRequest = 0;
  let ordersRequest = 0;
  let searchTimer = null;
  const orderQuery = { page: 1, limit: 10, status: "", q: "", from: "", to: "", sort: "newest" };

  function showGate() {
    layout.hidden = true;
    gate.hidden = false;
    gate.innerHTML = '<h1>Quản trị Code lỏ tranh tày</h1>' + (user
      ? '<p>Tài khoản này chưa có quyền quản trị.</p><div class="dialog-actions"><button class="button button-purple" id="gate-logout">Đăng xuất</button><a class="button" href="index.html">Về cửa hàng</a></div><p class="form-message" role="alert"></p>'
      : authForm() + '<a class="text-button" href="index.html">Về cửa hàng</a>');
    if (user) {
      byId("gate-logout").onclick = async () => {
        if (!confirm("Bạn có chắc muốn đăng xuất?")) return;
        try { await api("logout", {}); showGate(); }
        catch (error) { gate.querySelector(".form-message").textContent = error.message; }
      };
    } else {
      connectForm(gate.querySelector("form"), fields => api("login", fields), start);
    }
  }

  async function start() {
    if (user?.role !== "admin") {
      showGate();
      return;
    }
    layout.hidden = false;
    gate.hidden = true;
    byId("admin-name").textContent = user.name;
    try {
      await refresh();
    } catch (error) {
      openDialog(dialog, "Không tải được dữ liệu", `<p role="alert">${escapeText(error.message)}</p>`);
    }
  }

  async function refresh() {
    const request = ++reportRequest;
    const next = await api("admin&period=" + encodeURIComponent(dateRange.value));
    if (request !== reportRequest) return;
    data = next;
    render();
  }

  function lowStock() {
    return data.products.filter(item => Number(item.active) && Number(item.stock) < 5)
      .sort((a, b) => a.stock - b.stock);
  }

  function paintChart() {
    if (!data) return;
    const canvas = overview.hidden ? byId("report-chart") : byId("sales-chart");
    if (canvas) {
      drawChart(canvas, { labels: data.report.labels, sales: data.report.sales.map(value => value / 1000000) });
    }
  }

  function renderOverview() {
    const report = data.report;
    const inventory = lowStock();
    const revenue = report.sales.reduce((a, b) => a + Number(b), 0);
    byId("stats").innerHTML = [
      ["money", "Doanh thu", formatMoney(revenue), "Đơn hoàn tất"],
      ["bag", "Đơn hàng", report.orders, "Đơn đặt trong kỳ"],
      ["users", "Khách hàng mới", report.customers, "Đăng ký trong kỳ"],
      ["box", "Sản phẩm sắp hết", inventory.length, "Tồn kho dưới 5"]
    ].map(([icon, label, value, note]) => `
      <article class="stat"><div class="stat-label"><span class="soft-icon"><i data-icon="${icon}"></i></span>${label}</div>
      <strong class="stat-value">${value}</strong><p class="stat-note">${note}</p></article>`).join("");
    byId("inventory-count").textContent = inventory.length + " SKU";
    byId("inventory-list").innerHTML = inventory.slice(0, 5).map(item => `
      <li><span><strong>${escapeText(item.name)}</strong><small>${escapeText(item.sku)}</small></span>
      <span class="pill amber">${Number(item.stock)} còn lại</span></li>`).join("") || '<li>Chưa có sản phẩm cần bổ sung.</li>';
    byId("recent-orders").innerHTML = orderTable(data.orders.slice(0, 5));
    showIcons(overview);
  }

  function buildPageNumbers(current, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = [1];
    if (current > 3) pages.push("...");
    for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) pages.push(p);
    if (current < total - 2) pages.push("...");
    pages.push(total);
    return pages;
  }

  async function loadAdminOrders() {
    const rowsEl = byId("order-rows");
    const pagEl = byId("order-pagination");
    if (!rowsEl || !pagEl) return;
    const req = ++ordersRequest;
    const qs = new URLSearchParams({
      page: String(orderQuery.page),
      limit: String(orderQuery.limit),
      status: orderQuery.status,
      q: orderQuery.q,
      from: orderQuery.from,
      to: orderQuery.to,
      sort: orderQuery.sort
    });
    rowsEl.innerHTML = '<p class="empty">Đang tải danh sách đơn hàng…</p>';
    try {
      const res = await api("admin-orders&" + qs.toString());
      if (req !== ordersRequest) return;
      orderQuery.page = res.page;

      const tabsEl = byId("order-status-tabs");
      if (tabsEl && res.counts) {
        const tabDefs = [
          ["", "Tất cả", res.counts.all],
          ["pending", "Chờ xác nhận", res.counts.pending],
          ["confirmed", "Đã xác nhận", res.counts.confirmed],
          ["shipping", "Đang giao", res.counts.shipping],
          ["completed", "Hoàn tất", res.counts.completed],
          ["cancelled", "Đã hủy", res.counts.cancelled]
        ];
        tabsEl.innerHTML = tabDefs.map(([key, label, count]) => `
          <button type="button" class="order-tab" data-order-status="${key}" aria-pressed="${String(orderQuery.status === key)}">
            ${label} <span class="tab-count">${Number(count || 0)}</span>
          </button>`).join("");
      }

      rowsEl.innerHTML = orderTable(res.orders);

      const pageItems = buildPageNumbers(res.page, res.pages);
      pagEl.innerHTML = `
        <span class="pagination-info">Trang <strong>${res.page}</strong> / ${res.pages} · Tổng <strong>${res.total}</strong> đơn phù hợp</span>
        <div class="pagination-controls">
          <button type="button" class="page-btn" data-page="${res.page - 1}" ${res.page <= 1 ? "disabled" : ""}>← Trước</button>
          ${pageItems.map(item => item === "..."
            ? '<span class="page-ellipsis">…</span>'
            : `<button type="button" class="page-btn" data-page="${item}" ${item === res.page ? 'aria-current="page"' : ""}>${item}</button>`).join("")}
          <button type="button" class="page-btn" data-page="${res.page + 1}" ${res.page >= res.pages ? "disabled" : ""}>Sau →</button>
        </div>`;
    } catch (error) {
      if (req === ordersRequest) {
        rowsEl.innerHTML = `<p class="empty form-message" role="alert">${escapeText(error.message)}</p>`;
        pagEl.innerHTML = "";
      }
    }
  }

  function renderAdminOrdersView() {
    detail.innerHTML = `
      <div class="panel-heading">
        <div>
          <h2>Danh sách đơn hàng</h2>
          <p>Hỗ trợ phân trang, lọc trạng thái, tìm theo mã đơn / tên / SĐT và lọc khoảng ngày</p>
        </div>
      </div>
      <div class="order-tabs" id="order-status-tabs" role="group" aria-label="Lọc theo trạng thái đơn hàng"></div>
      <div class="order-toolbar">
        <input type="search" id="filter-orders" aria-label="Tìm đơn hàng" placeholder="Mã đơn, tên người nhận hoặc SĐT…" value="${escapeText(orderQuery.q)}">
        <label>Từ ngày<input type="date" id="order-from" value="${escapeText(orderQuery.from)}"></label>
        <label>Đến ngày<input type="date" id="order-to" value="${escapeText(orderQuery.to)}"></label>
        <label>Sắp xếp
          <select id="order-sort">
            <option value="newest" ${orderQuery.sort === "newest" ? "selected" : ""}>Mới nhất trước</option>
            <option value="oldest" ${orderQuery.sort === "oldest" ? "selected" : ""}>Cũ nhất trước</option>
            <option value="total_desc" ${orderQuery.sort === "total_desc" ? "selected" : ""}>Giá trị cao → thấp</option>
            <option value="total_asc" ${orderQuery.sort === "total_asc" ? "selected" : ""}>Giá trị thấp → cao</option>
          </select>
        </label>
        <label>Hiển thị
          <select id="order-limit">
            <option value="10" ${orderQuery.limit === 10 ? "selected" : ""}>10 đơn / trang</option>
            <option value="20" ${orderQuery.limit === 20 ? "selected" : ""}>20 đơn / trang</option>
            <option value="50" ${orderQuery.limit === 50 ? "selected" : ""}>50 đơn / trang</option>
          </select>
        </label>
        <button type="button" class="text-button" id="order-reset-filter">Đặt lại</button>
      </div>
      <div class="table-wrap" id="order-rows"></div>
      <div class="pagination" id="order-pagination"></div>`;

    byId("filter-orders").oninput = event => {
      orderQuery.q = event.target.value.trim();
      orderQuery.page = 1;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(loadAdminOrders, 250);
    };
    byId("order-from").onchange = event => {
      orderQuery.from = event.target.value;
      orderQuery.page = 1;
      loadAdminOrders();
    };
    byId("order-to").onchange = event => {
      orderQuery.to = event.target.value;
      orderQuery.page = 1;
      loadAdminOrders();
    };
    byId("order-sort").onchange = event => {
      orderQuery.sort = event.target.value;
      orderQuery.page = 1;
      loadAdminOrders();
    };
    byId("order-limit").onchange = event => {
      orderQuery.limit = Number(event.target.value);
      orderQuery.page = 1;
      loadAdminOrders();
    };
    byId("order-reset-filter").onclick = () => {
      orderQuery.page = 1;
      orderQuery.limit = 10;
      orderQuery.status = "";
      orderQuery.q = "";
      orderQuery.from = "";
      orderQuery.to = "";
      orderQuery.sort = "newest";
      renderAdminOrdersView();
    };
    byId("order-status-tabs").onclick = event => {
      const btn = event.target.closest("[data-order-status]");
      if (!btn) return;
      orderQuery.status = btn.dataset.orderStatus;
      orderQuery.page = 1;
      loadAdminOrders();
    };
    byId("order-pagination").onclick = event => {
      const btn = event.target.closest("[data-page]");
      if (!btn || btn.disabled) return;
      orderQuery.page = Number(btn.dataset.page);
      loadAdminOrders();
    };

    loadAdminOrders();
  }

  function render() {
    if (!data) return;
    const key = location.hash.slice(1);
    const view = Object.hasOwn(definitions, key) ? key : "tong-quan";
    const isOverview = view === "tong-quan";
    const [title, description] = definitions[view];
    byId("admin-title").textContent = title;
    byId("admin-description").textContent = description;
    byId("breadcrumb").textContent = isOverview ? "Tổng quan" : title;
    byId("admin-eyebrow").hidden = !isOverview;
    byId("date-control").hidden = !isOverview && view !== "bao-cao";
    overview.hidden = !isOverview;
    detail.hidden = isOverview;
    for (const link of links) {
      if (link.dataset.view === view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    sidebar.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    document.querySelector(".profile").open = false;

    if (isOverview) {
      renderOverview();
      paintChart();
      return;
    }
    if (view === "don-hang") {
      renderAdminOrdersView();
    } else if (view === "san-pham") {
      detail.innerHTML = `<div class="panel-heading"><h2>Danh sách sản phẩm</h2><a class="button button-purple" href="quan-ly-san-pham.html">Thêm sản phẩm</a></div>
        <div class="table-wrap"><table aria-label="Danh sách sản phẩm"><thead><tr><th scope="col">SKU</th><th scope="col">Tên</th><th scope="col">Giá</th><th scope="col">Tồn</th><th scope="col">Trạng thái</th><th scope="col">Thao tác</th></tr></thead>
        <tbody>${data.products.map(item => `<tr><td>${escapeText(item.sku)}</td><td><a class="order-link" href="quan-ly-san-pham.html?id=${Number(item.id)}">${escapeText(item.name)}</a></td><td>${formatMoney(item.price)}</td>
        <td>${Number(item.stock)}</td><td>${Number(item.active) ? "Đang bán" : "Đã ẩn"}</td><td class="table-actions"><a class="text-button" href="quan-ly-san-pham.html?id=${Number(item.id)}">Sửa thông tin</a>
        ${Number(item.active) ? `<button class="text-button" type="button" data-archive="${Number(item.id)}">Ẩn</button>` : ""}
        <button class="text-button danger" type="button" data-delete="${Number(item.id)}">Xóa</button></td></tr>`).join("")}</tbody></table></div>`;
    } else if (view === "khach-hang") {
      detail.innerHTML = `<div class="panel-heading"><h2>Danh sách khách hàng</h2></div>
        ${data.customers.length ? `<div class="table-wrap"><table aria-label="Danh sách khách hàng"><thead><tr><th scope="col">Họ tên</th><th scope="col">Email</th><th scope="col">Ngày đăng ký</th></tr></thead>
        <tbody>${data.customers.map(item => `<tr><td>${escapeText(item.name)}</td><td>${escapeText(item.email)}</td><td>${showDate(item.created_at)}</td></tr>`).join("")}</tbody></table></div>` : '<p class="empty">Chưa có khách hàng đăng ký.</p>'}`;
    } else if (view === "ho-tro") {
      renderAdminSupport(detail, dialog);
    } else if (view === "bao-cao") {
      detail.innerHTML = '<div class="panel-heading"><div><h2>Doanh thu theo ngày</h2><p>Đơn vị triệu đồng</p></div></div><canvas id="report-chart" role="img" aria-label="Biểu đồ doanh thu theo ngày"></canvas>';
      paintChart();
    } else {
      detail.innerHTML = `<div class="panel-heading"><h2>Thông tin quản trị viên</h2></div>
        <div class="account-info"><p><strong>Họ tên</strong> ${escapeText(user.name)}</p><p><strong>Email</strong> ${escapeText(user.email)}</p></div>`;
    }
  }

  async function openOrder(id) {
    const { order } = await api("order&id=" + id);
    const next = states[order.status][2];
    const form = next.length ? `<form class="shop-form">
      <label>Trạng thái tiếp theo<select name="status">${next.map(status => `<option value="${status}">${states[status][0]}</option>`).join("")}</select></label>
      <p class="form-message" role="alert"></p><button class="button button-purple" type="submit">Cập nhật đơn</button>
    </form>` : "";
    const body = openDialog(dialog, "#" + orderCode(order.id), orderDetails(order) + form);
    if (next.length) {
      connectForm(
        body.querySelector("form"),
        fields => api("order-status", { id, ...fields }),
        async () => {
          await refresh();
          await openOrder(id);
        },
        fields => 'Bạn có chắc muốn chuyển đơn #' + orderCode(id) + ' sang trạng thái "' + states[fields.status][0] + '"?'
      );
    }
  }

  byId("dashboard").onclick = async event => {
    const button = event.target.closest("button");
    if (!button || !data) return;
    try {
      if (button.dataset.order) await openOrder(Number(button.dataset.order));
      if (button.dataset.archive) {
        const item = data.products.find(product => Number(product.id) === Number(button.dataset.archive));
        const body = openDialog(dialog, "Ẩn sản phẩm", `<p>${escapeText(item.name)} sẽ được ẩn khỏi cửa hàng. Bạn có thể mở bán lại khi sửa sản phẩm.</p>
          <form class="shop-form"><p class="form-message" role="alert"></p><button type="submit" class="button button-purple">Xác nhận ẩn sản phẩm</button></form>`);
        connectForm(
          body.querySelector("form"),
          () => api("archive-product", { id: Number(item.id) }),
          async () => { await refresh(); dialog.close(); },
          'Bạn có chắc muốn ẩn sản phẩm "' + item.name + '" khỏi cửa hàng?'
        );
      }
      if (button.dataset.delete) {
        const item = data.products.find(product => Number(product.id) === Number(button.dataset.delete));
        const body = openDialog(dialog, "Xóa sản phẩm", `<p>Xóa vĩnh viễn <strong>${escapeText(item.name)}</strong> khỏi hệ thống. Lưu ý: sản phẩm đã từng phát sinh đơn hàng sẽ không thể xóa cứng mà chỉ có thể Ẩn.</p>
          <form class="shop-form"><p class="form-message" role="alert"></p><button type="submit" class="button button-danger">Xác nhận xóa vĩnh viễn</button></form>`);
        connectForm(
          body.querySelector("form"),
          () => api("delete-product", { id: Number(item.id) }),
          async () => { await refresh(); dialog.close(); },
          'Bạn có chắc chắn muốn xóa vĩnh viễn sản phẩm "' + item.name + '"? Thao tác này không thể hoàn tác.'
        );
      }
    } catch (error) {
      openDialog(dialog, "Không thực hiện được", `<p class="form-message" role="alert">${escapeText(error.message)}</p>`);
    }
  };
  byId("admin-logout").onclick = async () => {
    if (!confirm("Bạn có chắc muốn đăng xuất khỏi trang quản trị?")) return;
    try {
      await api("logout", {});
      data = null;
      showGate();
    } catch (error) {
      openDialog(dialog, "Chưa đăng xuất được", `<p role="alert">${escapeText(error.message)}</p>`);
    }
  };
  byId("notifications").onclick = () => {
    if (data) openDialog(dialog, "Tồn kho cần chú ý", `<p>Có ${lowStock().length} mã sản phẩm còn dưới 5 chiếc.</p><div class="dialog-actions"><a class="button button-purple" href="#san-pham" id="show-stock">Xem sản phẩm</a></div>`)
      .querySelector("#show-stock").onclick = () => dialog.close();
  };
  menu.onclick = () => menu.setAttribute("aria-expanded", String(sidebar.classList.toggle("open")));
  dateRange.onchange = () => refresh().catch(error => openDialog(dialog, "Không tải được báo cáo", `<p role="alert">${escapeText(error.message)}</p>`));
  window.addEventListener("hashchange", render);
  window.addEventListener("resize", paintChart);
  try {
    await api("session");
    await start();
  } catch (error) {
    gate.hidden = false;
    gate.innerHTML = `<h1>Quản trị Code lỏ tranh tày</h1><p class="form-message" role="alert">${escapeText(error.message)}</p><a class="text-button" href="index.html">Về cửa hàng</a>`;
  }
}

showIcons();
for (const button of document.querySelectorAll("[data-close]")) {
  button.onclick = () => {
    const dialog = button.closest("dialog");
    if (!dialog.querySelector('form button[type="submit"]:disabled')) dialog.close();
  };
}
if (["store", "cart", "product"].includes(document.body.dataset.page)) setupStore();
if (["login", "register"].includes(document.body.dataset.page)) setupAuthPage();
if (document.body.dataset.page === "support") setupSupport();
if (document.body.dataset.page === "admin") setupAdmin();
if (document.body.dataset.page === "admin-product") {
  import("./assets/js/admin-product-page.js")
    .then(({ setupProductEditor }) => setupProductEditor({ api, byId, connectForm, escapeText, categories }))
    .catch(error => { byId("editor-state").textContent = error.message; });
}
