/* Блок «Новостройки» на главной. Главная собрана готовой программой, поэтому блок вставляется в неё после строки с четырьмя обещаниями.
   Добавить ЖК: строка в списке ZHK. Те же цены стоят в /novostroyki/ и на странице ЖК. */
(function () {
  var ZHK = [
    ["Королёв", "/nedvizhimost-klyuch/zhk_korolev/", "/nedvizhimost-klyuch/img/new/Королёв-дом-и-небо.jpg", "42% 60%", "от 3 457 000 ₽", "Державинский район", "Сдача в IV кв. 2026"],
    ["Медь", "/nedvizhimost-klyuch/zhk_med/", "/nedvizhimost-klyuch/img/new/Медь-дома-днём.jpg", "60% 50%", "от 3 967 600 ₽", "У Деревяницкого парка", "Сдача в I кв. 2028"],
    ["Юннатов", "/nedvizhimost-klyuch/zhk_yunnatov/", "/nedvizhimost-klyuch/img/new/Юннатов-фасад-днём.jpg", "90% 50%", "от 7 000 000 ₽", "Улица Псковская, центр", "Сдача во II кв. 2027"]
  ];
  function nb(s) { return s.replace(/(^|\s)(от|в|во|у|I|II|IV|кв\.|\d+) /gi, "$1$2\u00a0").replace(/(\d) /g, "$1\u00a0"); }
  function build() {
    var s = document.createElement("section");
    s.className = "nz section wrap"; s.id = "novostroyki";
    s.innerHTML = '<div class="nz__top"><h2>Новостройки от\u00a03,46\u00a0млн\u00a0₽</h2><a class="nz__all" target="_top" href="/nedvizhimost-klyuch/novostroyki/">Сравнить цены и\u00a0сроки</a></div><ul class="nz__row">' +
      ZHK.map(function (z, i) {
        return '<li' + (i ? '' : ' class="is-on"') + '><a target="_top" href="' + z[1] + '"><img src="' + z[2] + '" alt="" loading="lazy" style="object-position:' + z[3] + '"><b>ЖК «' + z[0] + '»</b><strong>' + nb(z[4]) + '</strong><span>' + nb(z[5]) + '</span><span>' + nb(z[6]) + '</span></a></li>';
      }).join("") + '</ul>';
    var items = Array.prototype.slice.call(s.querySelectorAll("li"));
    items.forEach(function (li) {
      function on() { items.forEach(function (x) { x.classList.toggle("is-on", x === li); }); }
      li.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") on(); });
      li.addEventListener("focusin", on);
    });
    return s;
  }
  function put() {
    var after = document.querySelector("#main .proof");
    if (after && !document.querySelector(".nz")) after.insertAdjacentElement("afterend", build());
  }
  new MutationObserver(put).observe(document.getElementById("site"), { childList: true, subtree: true });
  put();
})();
