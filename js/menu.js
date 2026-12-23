const API_KEY = "19a865c3-c27a-4034-8fac-210bd0505476";

async function loadProducts() {
  const container = document.querySelector("#products");
  if (!container) {
    return;
  }

  try {
    const res = await fetch(
      "https://restaurantapi.stepacademy.ge/api/products",
      {
        method: "GET",
        headers: {
          accept: "text/plain",
          "X-STEP-KEY": API_KEY,
        },
      },
    );
    const data = await res.json();
    const products = data.data.products;

    container.replaceChildren();

    products.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card";

      const imgWrap = document.createElement("div");
      imgWrap.className = "card-img";

      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;
        imgWrap.appendChild(img);
      }

      const body = document.createElement("div");
      body.className = "card-body";

      const title = document.createElement("h3");
      title.className = "card-title";
      title.textContent = item.name;

      const price = document.createElement("p");
      price.className = "card-price";
      price.textContent = `${item.price} ₾`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn card-btn";
      btn.textContent = "Add to cart";

      body.append(title, price, btn);
      card.append(imgWrap, body);
      container.appendChild(card);
    });

    if (window.AOS) {
      AOS.refresh();
    }
  } catch (err) {
    console.error("Failed to load products:", err);
  }
}

loadProducts();
