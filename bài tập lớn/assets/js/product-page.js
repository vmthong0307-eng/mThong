import { parseSpecifications } from "./product-specs.js";

export function renderProduct(product, isAdmin, addToCart, { escapeText, formatMoney, showIcons }) {
  const detail = document.getElementById("product-detail");
  const feedback = document.getElementById("store-status");
  const name = escapeText(product.name);
  const id = Number(product.id);
  const stock = Number(product.stock);
  const rows = parseSpecifications(product.specifications);
  detail.innerHTML = `
    <div class="product-detail-grid">
      <div class="panel product-media">
        ${product.image ? `<img src="${escapeText(product.image)}" alt="${name}">` : ""}
        <p class="product-photo-empty" ${product.image ? "hidden" : ""}>Chưa có ảnh sản phẩm</p>
      </div>
      <div class="panel product-summary">
        <p class="eyebrow">${escapeText(product.category)}</p>
        <h1>${name}</h1>
        <p class="product-meta">${escapeText(product.brand)} · SKU ${escapeText(product.sku)}</p>
        <div class="product-prices">
          <strong class="price">${formatMoney(product.price)}</strong>
          ${Number(product.old_price) > Number(product.price) ? `<del class="old-price">${formatMoney(product.old_price)}</del>` : ""}
        </div>
        <p>${stock > 0 ? `Còn ${stock} sản phẩm` : "Hết hàng"}</p>
        <div class="dialog-actions">
          ${isAdmin ? `<a class="button button-purple" href="quan-ly-san-pham.html?id=${id}">Sửa thông tin máy</a>` :
            `<button id="add-detail-product" class="button button-purple" type="button" ${stock > 0 ? "" : "disabled"}><i data-icon="bag"></i> Thêm vào giỏ</button>
            <a class="button product-outline" href="gio-hang.html">Xem giỏ hàng</a>`}
        </div>
      </div>
    </div>
    <section class="panel product-info">
      <h2>Thông tin máy</h2>
      <p class="product-description-text">${escapeText(product.description || "Thông tin đang được cập nhật.")}</p>
    </section>
    <section class="panel product-info">
      <h2>Cấu hình và thông số kỹ thuật</h2>
      ${rows.length ? `<dl class="product-specifications">${rows.map(({ label, value }) =>
        `<div><dt>${escapeText(label || "Thông số")}</dt><dd>${escapeText(value)}</dd></div>`).join("")}</dl>` :
        '<p>Thông số đang được cập nhật.</p>'}
    </section>`;
  const image = detail.querySelector("img");
  if (image) {
    const fallback = () => {
      image.hidden = true;
      detail.querySelector(".product-photo-empty").hidden = false;
    };
    image.addEventListener("error", fallback, { once: true });
    if (image.complete && !image.naturalWidth) fallback();
  }
  detail.querySelector(".product-summary").append(feedback);
  detail.querySelector("#add-detail-product")?.addEventListener("click", () => addToCart(id));
  showIcons(detail);
  document.title = product.name + " · Code lỏ tranh tày";
  document.getElementById("product-state").hidden = true;
  detail.hidden = false;
}
