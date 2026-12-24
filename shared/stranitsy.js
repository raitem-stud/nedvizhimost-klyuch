/* Калькулятор на «Ипотеке» и фильтр квартир «Юннатов». Знак «меньше» не использовать: Flexbe его ломает. */
(function () {
  function all(q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); }
  function money(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "\u00a0"); }
  function num(i) { return +i.value.replace(/\D/g, "") || 0; }

  var calc = document.getElementById("calc");
  if (calc) {
    var f = calc.elements, big = calc.querySelector("strong"), sub = big.nextElementSibling, note = calc.querySelector(".calc__n");
    var draw = function () {
      var price = num(f.price), loan = price - num(f.down), y = +f.years.value, opt = f.rate.selectedOptions[0];
      var m = f.rate.value / 1200, k = y * 12, top = +opt.dataset.max || 0, d = y % 10;
      f.yo.textContent = y + "\u00a0" + (y > 10 && 21 > y ? "лет" : d === 1 ? "год" : d > 1 && 5 > d ? "года" : "лет");
      if (0 >= loan) { big.textContent = "Кредит не нужен"; sub.textContent = "Взнос покрывает цену"; note.textContent = "Уменьшите взнос, если хотите часть денег оставить"; return; }
      big.textContent = money(loan * m / (1 - Math.pow(1 + m, -k))) + "\u00a0₽";
      sub.textContent = "в месяц, кредит " + money(loan) + "\u00a0₽";
      note.textContent = num(f.down) * 5 >= price ? (top && loan > top ? "Льготный кредит ограничен " + top / 1e6 + "\u00a0млн\u00a0₽. Увеличьте взнос" : top ? "Льготная ставка действует до 15\u00a0лет, затем её меняют на рыночную" : "Ставка из предложения застройщика, взнос от\u00a020,1%")
        : "Нужен взнос от\u00a020%: это " + money(price * .2) + "\u00a0₽";
    };
    [f.price, f.down].forEach(function (i) {
      i.addEventListener("blur", function () { i.value = money(num(i)); });
      i.addEventListener("focus", function () { i.select(); });
    });
    calc.addEventListener("input", draw);
    calc.addEventListener("submit", function (e) { e.preventDefault(); });
    draw();
  }

  var bar = document.querySelector(".flt");
  if (bar) {
    var rows = all(".flats li"), pick = { r: "", p: "" }, open = false, FIRST = 8;
    var info = bar.querySelector("[role=status]"), none = document.querySelector(".flt__no"), more = document.querySelector(".flt__more");
    var show = function () {
      var fit = rows.filter(function (x) { return (!pick.r || x.dataset.rooms === pick.r) && (!pick.p || x.dataset.pos === pick.p); });
      var n = fit.length, d = n % 10, teen = n > 10 && 15 > n;
      rows.forEach(function (x) { var i = fit.indexOf(x); x.hidden = i === -1 || (!open && i >= FIRST); });
      info.textContent = n + "\u00a0" + (d === 1 && !teen ? "квартира" : d > 1 && 5 > d && !teen ? "квартиры" : "квартир");
      none.hidden = n > 0; more.hidden = open || FIRST >= n; more.textContent = "Показать ещё " + (n - FIRST);
    };
    bar.addEventListener("click", function (e) {
      var b = e.target.closest(".u-chip"); if (!b) return;
      var key = b.hasAttribute("data-r") ? "r" : "p"; pick[key] = b.getAttribute("data-" + key);
      all(".u-chip", b.parentNode).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      open = false; show();
    });
    bar.addEventListener("submit", function (e) { e.preventDefault(); });
    more.addEventListener("click", function () { open = true; show(); });
    show();
  }
})();
