import { formatSpecifications, parseSpecifications } from "./product-specs.js";

const suggestions = {
  "Điện thoại": ["Dòng máy", "Chip xử lý", "RAM", "Bộ nhớ", "Màn hình", "Camera", "Pin", "Hệ điều hành"],
  "Laptop": ["Model", "CPU", "RAM", "Ổ cứng", "GPU", "Màn hình", "Pin", "Hệ điều hành"],
  "Âm thanh": ["Kết nối", "Công suất", "Thời lượng pin", "Chống ồn"],
  "Đồng hồ": ["Kích thước", "Màn hình", "Thời lượng pin", "Chống nước"],
  "Phụ kiện": ["Công suất", "Cổng kết nối", "Thiết bị tương thích"]
};

export async function setupProductEditor({ api, byId, connectForm, escapeText, categories }) {
  const params = new URLSearchParams(location.search);
  const rawId = params.get("id");
  const id = Number(rawId);
  const state = byId("editor-state");
  const { user } = await api("session");
  if (user?.role !== "admin") {
    state.replaceChildren("Cần tài khoản quản trị. ");
    const link = document.createElement("a");
    link.className = "text-button";
    link.href = "quan-ly.html#san-pham";
    link.textContent = "Vào trang quản lý";
    state.append(link);
    return;
  }
  if (rawId !== null && (!/^[1-9]\d{0,9}$/.test(rawId) || id > 2147483647)) {
    throw new Error("Mã sản phẩm không hợp lệ.");
  }

  const item = id ? (await api("admin-product&id=" + id)).product : { stock: 0, active: 1, category: categories[0] };
  const form = byId("product-form");
  form.elements.category.replaceChildren(...categories.map(category => new Option(category, category)));
  for (const field of ["sku", "name", "brand", "category", "price", "old_price", "stock", "badge", "image", "description"]) {
    form.elements.namedItem(field).value = item[field] ?? "";
  }
  form.elements.active.checked = Boolean(Number(item.active));
  byId("editor-title").textContent = id ? "Sửa sản phẩm" : "Thêm sản phẩm";
  byId("editor-saved").hidden = !(id && params.get("saved") === "1");
  const preview = byId("preview-product");
  if (id && Number(item.active)) {
    preview.href = "san-pham.html?id=" + id;
    preview.hidden = false;
  }

  const specRows = byId("specification-rows");
  function addRow({ label = "", value = "" } = {}) {
    const row = document.createElement("div");
    row.className = "specification-row";
    row.innerHTML = `
      <label>Tên thông số<input data-spec-label list="spec-labels" placeholder="Ví dụ RAM" value="${escapeText(label)}"></label>
      <label>Giá trị<input data-spec-value placeholder="Ví dụ 16 GB" value="${escapeText(value)}"></label>
      <button type="button" class="text-button" data-remove-specification>Xóa dòng</button>`;
    specRows.append(row);
    return row.querySelector("[data-spec-label]");
  }
  for (const spec of parseSpecifications(item.specifications)) addRow(spec);
  if (!specRows.children.length) addRow();
  byId("add-specification").onclick = () => addRow().focus();
  specRows.addEventListener("click", event => {
    const button = event.target.closest("[data-remove-specification]");
    if (!button) return;
    button.closest(".specification-row").remove();
    byId("add-specification").focus();
  });
  function showSuggestions() {
    const names = suggestions[form.elements.category.value] || [];
    byId("spec-labels").replaceChildren(...names.map(name => new Option(name, name)));
  }
  form.elements.category.addEventListener("change", showSuggestions);
  showSuggestions();

  const image = byId("editor-image");
  const updateImage = () => {
    const path = form.elements.namedItem("image").value.trim();
    if (/^assets\/[a-zA-Z0-9 _-]+\.(webp|png|jpe?g|jfif)$/i.test(path)) image.src = path;
    else {
      image.hidden = true;
      image.removeAttribute("src");
    }
  };
  image.onload = () => { image.hidden = false; };
  image.onerror = () => { image.hidden = true; };
  form.elements.namedItem("image").addEventListener("change", updateImage);
  updateImage();

  let savedId;
  connectForm(form, async fields => {
    const specifications = formatSpecifications([...specRows.children].map(row => ({
      label: row.querySelector("[data-spec-label]").value,
      value: row.querySelector("[data-spec-value]").value
    })));
    if (Array.from(specifications).length > 2000) throw new Error("Thông số kỹ thuật tối đa 2.000 ký tự.");
    const saved = await api("save-product", { ...fields, id, specifications, original_stock: Number(item.stock) });
    savedId = saved.id;
  }, () => location.replace("quan-ly-san-pham.html?id=" + savedId + "&saved=1"));
  state.hidden = true;
  form.hidden = false;
}
