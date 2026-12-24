/* Where the pages find their data. */
window.LEV_DATA = {
  brand: { name: "Dirty Money", city: "", phone: "", tel: "", whatsapp: "", email: "hello@yourdomain.com",
    website: "", websiteUrl: "", whatsappShown: "", qr: "", social: [] },
  index: "../catalog/index.json", pricing: "../config/pricing.json", clipart: "../theme/assets/lev-clipart.json", fire: "",
  product: function (sku) { return "../catalog/" + sku + "/product.json"; },
  url: {
    home: "index.html",
    catalog: function () { return "custom.html"; },
    product: function () { return "custom.html"; },
    studio: function (sku, colour) { return "studio.html?sku=" + encodeURIComponent(sku) + (colour ? "&color=" + encodeURIComponent(colour) : ""); },
    cart: "cart.html", checkout: "checkout.html", orders: "orders.html",
    order: function (id) { return "order.html?id=" + encodeURIComponent(id); }
  }
};
