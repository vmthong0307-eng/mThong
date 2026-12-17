"use strict";

const supportCategories = {
  order: "Đơn hàng",
  product: "Sản phẩm",
  account: "Tài khoản",
  other: "Khác"
};

const supportStatuses = {
  open: ["Chờ phản hồi", "amber"],
  answered: ["Đã phản hồi", "green"],
  closed: ["Đã đóng", "purple"]
};

function supportCode(id) {
  return "HT-" + String(id).padStart(4, "0");
}

function supportBadge(status) {
  const [label, color] = supportStatuses[status];
  return `<span class="pill ${color}">${label}</span>`;
}

function supportTable(tickets, admin) {
  if (!tickets.length) return '<p class="empty">Chưa có yêu cầu hỗ trợ phù hợp.</p>';
  return `<div class="table-wrap"><table class="support-table" aria-label="Yêu cầu hỗ trợ">
    <thead><tr><th scope="col">Mã yêu cầu</th><th scope="col">Tiêu đề</th>${admin ? '<th scope="col">Khách hàng</th>' : ""}
      <th scope="col">Trạng thái</th><th scope="col">Cập nhật</th></tr></thead>
    <tbody>${tickets.map(ticket => `<tr>
      <td><button type="button" class="order-link" data-ticket="${Number(ticket.id)}">#${supportCode(ticket.id)}</button></td>
      <td class="support-subject"><strong>${escapeText(ticket.subject)}</strong><small>${supportCategories[ticket.category]}</small></td>
      ${admin ? `<td>${escapeText(ticket.customer)}</td>` : ""}
      <td>${supportBadge(ticket.status)}</td><td>${showDate(ticket.updated_at)}</td>
    </tr>`).join("")}</tbody>
  </table></div>`;
}

function supportError(target, error) {
  target.innerHTML = `<p class="form-message" role="alert">${escapeText(error.message)}</p>`;
}

let supportThreadRequest = 0;

async function openSupportThread(dialog, id, admin, refreshList) {
  const request = ++supportThreadRequest;
  const body = openDialog(dialog, "#" + supportCode(id), '<p class="support-copy">Đang tải trao đổi…</p>');
  try {
    const { ticket } = await api("support-detail&id=" + id);
    if (!dialog.open || request !== supportThreadRequest) return;
    const closed = ticket.status === "closed";
    const order = ticket.order_id ? " · #" + orderCode(ticket.order_id) : "";
    const intro = `<p class="support-thread-subject">${escapeText(ticket.subject)}</p>
      <p class="support-thread-meta">${supportCategories[ticket.category]}${order} ${supportBadge(ticket.status)}</p>`;
    const messages = `<ol class="support-messages">${ticket.messages.map(message => `
      <li class="support-message ${message.author_type === "admin" ? "staff-message" : ""}">
        <div><strong>${message.author_type === "admin" ? "Code lỏ tranh tày" : escapeText(message.author)}</strong>
          <small>${showDate(message.created_at)}</small></div>
        <p>${escapeText(message.message)}</p>
      </li>`).join("")}</ol>`;
    const reply = closed ? '<p class="support-copy">Yêu cầu này đã đóng.</p>' : `<form class="shop-form support-reply">
      <label>${admin ? "Phản hồi khách hàng" : "Gửi thêm thông tin"}<textarea name="message" maxlength="2500" required></textarea></label>
      <p class="form-message" role="alert"></p>
      <button type="submit" class="button button-purple">${admin ? "Gửi phản hồi" : "Gửi nội dung"}</button>
    </form>`;
    const action = admin ? `<div class="support-status-controls"><button type="button" class="text-button" data-support-status="${closed ? "open" : "closed"}">${closed ? "Mở lại yêu cầu" : "Đóng yêu cầu"}</button>
      <p class="form-message" role="alert"></p></div>` : "";
    body.innerHTML = intro + messages + reply + action;

    function onUpdated() {
      refreshList();
      return openSupportThread(dialog, id, admin, refreshList);
    }

    const form = body.querySelector(".support-reply");
    if (form) {
      connectForm(form, fields => api("support-reply", { id, ...fields }), onUpdated);
    }
    const button = body.querySelector("[data-support-status]");
    if (button) button.onclick = async () => {
      const nextStatus = button.dataset.supportStatus;
      const actionLabel = nextStatus === "closed" ? "đóng" : "mở lại";
      if (!confirm("Bạn có chắc muốn " + actionLabel + " yêu cầu #" + supportCode(id) + "?")) return;
      const message = body.querySelector(".support-status-controls .form-message");
      message.textContent = "";
      button.disabled = true;
      try {
        await api("support-status", { id, status: nextStatus });
        await onUpdated();
      } catch (error) {
        message.textContent = error.message;
      } finally {
        button.disabled = false;
      }
    };
  } catch (error) {
    if (dialog.open && request === supportThreadRequest) supportError(body, error);
  }
}

async function setupSupport() {
  const accountState = byId("support-auth-state");
  const form = byId("support-form");
  const history = byId("support-history");
  const items = byId("support-items");
  const dialog = byId("store-dialog");
  const accountLink = byId("account-link");
  accountLink.href = "dang-nhap.html?tiep-tuc=ho-tro";
  updateCartBadge(readCart());

  async function refreshList() {
    try {
      const { tickets } = await api("support-list&mine=1");
      items.innerHTML = supportTable(tickets, false);
    } catch (error) {
      supportError(items, error);
    }
  }

  try {
    await api("session");
  } catch (error) {
    supportError(accountState, error);
    return;
  }
  if (!user) {
    accountState.innerHTML = '<p class="support-copy">Đăng nhập để gửi yêu cầu và xem phản hồi.</p><a class="button button-purple" href="dang-nhap.html?tiep-tuc=ho-tro">Đăng nhập</a>';
    return;
  }
  if (user.role === "admin") {
    accountLink.href = "quan-ly.html";
    accountLink.setAttribute("aria-label", "Trang quản lý");
    accountState.innerHTML = '<p class="support-copy">Tài khoản quản trị không sử dụng biểu mẫu gửi yêu cầu của khách hàng. Hãy vào trang quản lý để xem và phản hồi yêu cầu.</p><a class="button button-purple" href="quan-ly.html#ho-tro">Mở mục Hỗ trợ quản trị</a>';
    form.hidden = true;
    history.hidden = true;
    return;
  }
  accountLink.href = "#support-history";
  accountLink.setAttribute("aria-label", "Yêu cầu hỗ trợ của tôi");
  accountState.textContent = "Gửi từ tài khoản " + user.name + ".";
  accountState.classList.add("support-copy");
  form.hidden = false;
  history.hidden = false;

  items.onclick = event => {
    const button = event.target.closest("[data-ticket]");
    if (button) openSupportThread(dialog, Number(button.dataset.ticket), false, refreshList);
  };
  let createdId;
  connectForm(form, async fields => {
    createdId = (await api("support-create", fields)).id;
  }, () => {
    form.reset();
    byId("support-notice").textContent = "Đã gửi yêu cầu #" + supportCode(createdId) + ".";
    refreshList();
    return openSupportThread(dialog, Number(createdId), false, refreshList);
  });

  await Promise.all([
    refreshList(),
    api("my-orders").then(({ orders }) => {
      for (const order of orders) {
        byId("support-order").add(new Option("#" + orderCode(order.id), String(order.id)));
      }
    }).catch(error => {
      const note = document.createElement("p");
      note.className = "support-copy";
      note.textContent = "Chưa tải được đơn hàng. " + error.message;
      byId("support-order").after(note);
    })
  ]);
}

function renderAdminSupport(detail, dialog) {
  detail.innerHTML = `<div class="panel-heading support-admin-heading">
      <h2>Yêu cầu hỗ trợ</h2>
      <label>Trạng thái
        <select id="support-filter">
          <option value="">Tất cả</option><option value="open">Chờ phản hồi</option>
          <option value="answered">Đã phản hồi</option><option value="closed">Đã đóng</option>
        </select>
      </label>
    </div><div class="support-admin-items"><p class="support-copy">Đang tải yêu cầu…</p></div>`;
  const items = detail.querySelector(".support-admin-items");
  const filter = detail.querySelector("#support-filter");
  let tickets = [];
  function render() {
    items.innerHTML = supportTable(tickets.filter(ticket => !filter.value || ticket.status === filter.value), true);
  }
  async function refreshList() {
    try {
      ({ tickets } = await api("support-list"));
      render();
    } catch (error) {
      supportError(items, error);
    }
  }
  filter.onchange = render;
  items.onclick = event => {
    const button = event.target.closest("[data-ticket]");
    if (button) openSupportThread(dialog, Number(button.dataset.ticket), true, refreshList);
  };
  refreshList();
}