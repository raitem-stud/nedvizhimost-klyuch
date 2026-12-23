/* Каталог новостроек: комнаты, бюджет, порядок. Цены и сроки лежат в разметке карточек (data-price, data-date).
   Можно открыть уже с выбором: /novostroyki/?rooms=2&max=7000000. Знак «меньше» не использовать: Flexbe его ломает. */
(function () {
  function all(q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); }
  var form = document.querySelector(".kt__bar"), list = document.querySelector(".kcs");
  var cards = all(".kc", list), chips = all(".u-chip", form), max = form.elements.max, sort = form.elements.sort;
  var note = document.querySelector(".kt__n"), none = document.querySelector(".kt__no"), room = "";
  var names = ["за студию", "за однокомнатную", "за двухкомнатную", "за трёхкомнатную"];
  function money(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0₽"; }
  function draw() {
    var top = +max.value || Infinity, left = [];
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.v === room)); });
    cards.forEach(function (card) {
      var fit = [];
      all("[data-price]", card).forEach(function (row) {
        var ok = (room === "" || row.dataset.room === room) && top >= +row.dataset.price;
        row.classList.toggle("is-off", !ok);
        row.classList.toggle("is-on", ok && room !== "");
        if (ok) fit.push(+row.dataset.price);
      });
      card.hidden = !fit.length;
      if (!fit.length) return;
      card.cost = Math.min.apply(null, fit); left.push(card);
      card.querySelector(".kc__price strong").textContent = "от\u00a0" + money(card.cost);
      card.querySelector(".kc__price span").textContent = room === "" ? "за квартиру" : names[room];
    });
    left.sort(function (a, b) {
      return sort.value === "date" ? a.dataset.date - b.dataset.date : sort.value === "price" ? a.cost - b.cost : b.cost - a.cost;
    }).forEach(function (c) { list.appendChild(c); });
    var n = left.length, d = n % 10, teen = n % 100 > 10 && 15 > n % 100;
    note.textContent = n + " " + (d === 1 && !teen ? "жилой комплекс" : d > 1 && 5 > d && !teen ? "жилых комплекса" : "жилых комплексов");
    note.hidden = !n; none.hidden = n > 0;
  }
  chips.forEach(function (c) { c.addEventListener("click", function () { room = c.dataset.v; draw(); }); });
  max.addEventListener("change", draw); sort.addEventListener("change", draw);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  none.querySelector("button").addEventListener("click", function () { room = ""; max.value = ""; draw(); });
  var ask = new URLSearchParams(location.search);
  if (/^[0-3]$/.test(ask.get("rooms") || "")) room = ask.get("rooms");
  if (ask.get("max")) { max.value = ask.get("max"); if (!max.value) max.value = ""; }
  draw();
})();
