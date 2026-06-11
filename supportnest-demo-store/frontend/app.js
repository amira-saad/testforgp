async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`);
  }
  return response.json();
}

function productCard(product) {
  return `
    <article class="card">
      <span class="badge">${product.badge}</span>
      <h3>${product.name}</h3>
      <p>${product.summary}</p>
      <p><strong>SKU:</strong> ${product.sku}</p>
      <p><strong>Colors:</strong> ${product.colors.join(", ")}</p>
      <p><strong>Warranty:</strong> ${product.warranty}</p>
      <div class="price">$${product.price.toFixed(2)}</div>
    </article>
  `;
}

function policyCard(title, items) {
  return `
    <article class="policy">
      <h3>${title}</h3>
      <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </article>
  `;
}

function faqItem(faq) {
  return `
    <article class="faq">
      <h3>${faq.question}</h3>
      <p>${faq.answer}</p>
    </article>
  `;
}

async function loadStore() {
  const [{ products }, { policies }, { faqs }] = await Promise.all([
    getJson("/api/products"),
    getJson("/api/policies"),
    getJson("/api/faqs"),
  ]);

  document.querySelector("#productGrid").innerHTML = products.map(productCard).join("");
  document.querySelector("#policyGrid").innerHTML = Object.entries(policies)
    .map(([title, items]) => policyCard(title[0].toUpperCase() + title.slice(1), items))
    .join("");
  document.querySelector("#faqList").innerHTML = faqs.map(faqItem).join("");
}

async function lookupOrder() {
  const input = document.querySelector("#orderId");
  const result = document.querySelector("#orderResult");
  const orderId = input.value.trim();

  if (!orderId) {
    result.textContent = "Enter an order ID.";
    return;
  }

  result.textContent = "Loading...";

  try {
    const order = await getJson(`/api/orders/${encodeURIComponent(orderId)}`);
    result.textContent = JSON.stringify(order, null, 2);
  } catch (error) {
    result.textContent = "Order not found. Try SN-10482.";
  }
}

document.querySelector("#lookupButton").addEventListener("click", lookupOrder);
document.querySelector("#orderId").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    lookupOrder();
  }
});

loadStore().then(lookupOrder).catch((error) => {
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<p class="load-error">Could not load demo API: ${error.message}</p>`,
  );
});
