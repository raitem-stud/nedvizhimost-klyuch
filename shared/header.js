/* Общая шапка для всех страниц. Меню правится только здесь. */
(function () {
  var zhk = function (name, base) {
    return [[name, base], ["Квартиры в продаже", base + "kvartiry/"], ["Планировки и цены", base + "planirovki/"],
      ["Ход строительства", base + "hod-stroitelstva/"], ["Отзывы", base + "otzyvy/"]];
  };
  var MENU = [
    ["Новостройки", [[["Все новостройки", "/nedvizhimost-klyuch/novostroyki/"]],
      zhk("ЖК «Королёв»", "/nedvizhimost-klyuch/zhk_korolev/"), zhk("ЖК «Юннатов»", "/nedvizhimost-klyuch/zhk_yunnatov/"), zhk("ЖК «Медь»", "/nedvizhimost-klyuch/zhk_med/")]],
    ["Продать", "/nedvizhimost-klyuch/#sell"],
    ["Купить", "/nedvizhimost-klyuch/#buy"],
    ["Срочный выкуп", "/nedvizhimost-klyuch/?service=buyout"],
    ["Ипотека", "/nedvizhimost-klyuch/ipoteka/"],
    ["Акции", "/nedvizhimost-klyuch/akcii/"],
    ["О компании", "/nedvizhimost-klyuch/o-kompanii/"],
    ["Контакты", "/nedvizhimost-klyuch/kontakty/"]
  ];
  var here = top.location.pathname + (top.location.search.indexOf("service=buyout") > -1 ? "?service=buyout" : "");

  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function link(text, href, cls) {
    var a = make("a", cls, text);
    a.href = href;
    a.target = "_top";
    if (href === here && href !== "/nedvizhimost-klyuch/") a.setAttribute("aria-current", "page");
    return a;
  }

  var head = make("header", "kh");
  if (document.currentScript.hasAttribute("data-shade")) head.classList.add("kh--shade");
  var logo = link("", "/nedvizhimost-klyuch/", "kh-logo");
  logo.setAttribute("aria-label", "Ключ, главная");
  var img = make("img");
  img.src = "/nedvizhimost-klyuch/img/54977939.png";
  img.alt = "КЛЮЧ — агентство недвижимости";
  logo.appendChild(img);

  var nav = make("nav", "kh-nav");
  nav.id = "kh-nav";
  nav.setAttribute("aria-label", "Разделы сайта");
  var drop;
  MENU.forEach(function (item) {
    if (typeof item[1] === "string") { nav.appendChild(link(item[0], item[1])); return; }
    var box = make("div", "kh-item");
    drop = make("button", "kh-drop", item[0]);
    drop.type = "button";
    drop.setAttribute("aria-expanded", "false");
    var panel = make("div", "kh-panel");
    item[1].forEach(function (col) {
      var c = make("div", "kh-col");
      col.forEach(function (l) { c.appendChild(link(l[0], l[1])); });
      panel.appendChild(c);
    });
    box.append(drop, panel);
    nav.appendChild(box);
  });

  var burger = make("button", "kh-burger", "Меню");
  burger.type = "button";
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-controls", "kh-nav");
  head.append(logo, nav, link("+7 951 727-52-84", "tel:+79517275284", "kh-phone"), burger);
  document.body.prepend(head);

  function setDrop(on) { drop.setAttribute("aria-expanded", String(on)); }
  function setMenu(on) {
    head.classList.toggle("is-open", on);
    burger.setAttribute("aria-expanded", String(on));
    burger.textContent = on ? "Закрыть" : "Меню";
  }
  function closeAll() { setDrop(false); setMenu(false); }
  drop.addEventListener("click", function () { setDrop(drop.getAttribute("aria-expanded") !== "true"); });
  burger.addEventListener("click", function () { setMenu(!head.classList.contains("is-open")); });
  document.addEventListener("click", function (e) { if (!head.contains(e.target) || e.target.closest("a")) closeAll(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });

  /* Главная лежит в рамке: якорь из адреса (/#sell) передаём внутрь */
  if (window !== top) {
    var jump = function (tries) {
      var id = top.location.hash.slice(1);
      var el = /^[\w-]+$/.test(id) && document.getElementById(id);
      if (el) el.scrollIntoView();
      else if (id && tries) setTimeout(jump, 200, tries - 1);
    };
    top.addEventListener("hashchange", function () { jump(3); });
    head.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (a && a.hash && a.hash === top.location.hash && a.pathname === top.location.pathname) jump(3);
    });
    setTimeout(jump, 400, 15);
  }
})();
