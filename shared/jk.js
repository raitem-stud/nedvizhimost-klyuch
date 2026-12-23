/* Страницы ЖК «Юннатов» и «Медь»: опрос, формы, карусели, появление блоков.
   Название ЖК для заявки: data-source у тега body. Знак «меньше» не использовать: Flexbe его ломает. */
(function () {
  var INTAKE = "/nedvizhimost-klyuch/page_85555/";            /* служебная страница с формой Flexbe */
  var COMMENT = "fields[447235][value]";  /* поле «Комментарий» в ней */
  var PHONE = "+7 951 727-52-84";
  var body = document.body;
  var SOURCE = body.getAttribute("data-source") || "Страница ЖК";
  function all(q, root) { return Array.prototype.slice.call((root || document).querySelectorAll(q)); }
  function one(q, root) { return (root || document).querySelector(q); }

  /* ---- отправка через невидимую рамку с формой Flexbe ---- */
  var frame = null;
  function loadFrame() {
    if (frame) return;
    frame = document.createElement("iframe");
    frame.title = "Отправка заявки"; frame.tabIndex = -1;
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;left:0;top:0;width:360px;height:700px;border:0;opacity:0;pointer-events:none;z-index:-1";
    frame.src = INTAKE + location.search;
    body.appendChild(frame);
  }
  function put(input, value) {
    var E = frame.contentWindow.Event;
    input.value = value;
    input.dispatchEvent(new E("input", { bubbles: true }));
    input.dispatchEvent(new E("change", { bubbles: true }));
  }
  function send(data, ok, fail) {
    var ticks = 0, sent = false, was = false, box, watch, timer;
    loadFrame();
    function finish(fn) {
      clearInterval(timer);
      if (watch) watch.disconnect();
      if (frame) frame.remove();
      frame = null; fn();
    }
    function look() {
      if (box.classList.contains("success")) { finish(ok); return; }
      if (box.classList.contains("submitting")) { was = true; return; }
      if (was) finish(fail);
    }
    timer = setInterval(function () {
      ticks++;
      if (ticks > 150) { finish(fail); return; }
      if (sent) return;
      var doc = frame.contentDocument, f = doc && doc.querySelector("main form");
      if (!f || (f.getAttribute("action") || "").indexOf("/lead/send") === -1) return;
      var name = f.querySelector('[data-check="name"]'), tel = f.querySelector('[data-check="phone"]');
      var note = f.elements.namedItem(COMMENT), agree = f.querySelector(".policy-data-warning__input");
      if (!name || !tel || !note) { finish(fail); return; }
      sent = true;
      frame.contentWindow.alert = function () {};
      put(name, data.name); put(tel, data.phone); put(note, data.comment);
      if (agree && !agree.checked) agree.click();
      box = f.closest("[data-component=form]") || f;
      watch = new MutationObserver(look);
      watch.observe(box, { attributes: true, attributeFilter: ["class"] });
      f.querySelector("button[type=submit]").click();
    }, 200);
  }

  /* ---- поле телефона ---- */
  function mask(input) {
    input.addEventListener("input", function () {
      var d = input.value.replace(/\D/g, "");
      if (!d) { input.value = ""; return; }
      if (d.charAt(0) === "8") d = "7" + d.slice(1);
      if (d.charAt(0) !== "7") d = "7" + d;
      d = d.slice(0, 11);
      var s = "+7";
      if (d.length > 1) s += " (" + d.slice(1, 4);
      if (d.length > 4) s += ") " + d.slice(4, 7);
      if (d.length > 7) s += "-" + d.slice(7, 9);
      if (d.length > 9) s += "-" + d.slice(9);
      input.value = s;
    });
  }

  /* ---- любая форма заявки ---- */
  function wire(form, note) {
    var name = form.elements.name, phone = form.elements.phone, agree = form.elements.agree;
    var msg = one(".msg", form), btn = one("[type=submit]", form), label = btn.innerHTML, busy = false;
    mask(phone);
    form.addEventListener("focusin", function (e) { if (e.target.name) loadFrame(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return;
      var n = name.value.trim(), okPhone = phone.value.replace(/\D/g, "").length === 11;
      name.setAttribute("aria-invalid", String(!n));
      phone.setAttribute("aria-invalid", String(!okPhone));
      msg.hidden = false;
      if (!n) { msg.textContent = "Напишите имя"; name.focus(); return; }
      if (!okPhone) { msg.textContent = "Проверьте номер: в нём должно быть 11 цифр"; phone.focus(); return; }
      if (!agree.checked) { msg.textContent = "Отметьте согласие на обработку данных"; agree.focus(); return; }
      msg.hidden = true; busy = true; btn.disabled = true; btn.textContent = "Отправляем…";
      send({ name: n, phone: phone.value, comment: SOURCE + " · " + note() }, function () {
        var done = one(".done", form.parentNode);
        form.hidden = true; done.hidden = false; done.focus();
      }, function () {
        busy = false; btn.disabled = false; btn.innerHTML = label;
        msg.hidden = false; msg.textContent = "Заявка не ушла. Позвоните нам: " + PHONE;
      });
    });
  }

  /* ---- опрос: 2 вопроса и контакт ---- */
  var quiz = one(".quiz"), setRoom = function () {};
  if (quiz) {
    var steps = all("fieldset", quiz), at = 0, ans = {};
    var bar = one(".quiz__bar b", quiz), num = one(".quiz__top span", quiz), back = one(".quiz__top button", quiz);
    var show = function (n, focus) {
      at = n;
      steps.forEach(function (s, i) { s.hidden = i !== n; });
      bar.style.transform = "scaleX(" + (n + 1) / steps.length + ")";
      num.textContent = "Шаг " + (n + 1) + " из " + steps.length;
      back.hidden = n === 0;
      if (n === steps.length - 1) loadFrame();
      if (focus) { var f = one("button,input", steps[n]); if (f) f.focus({ preventScroll: true }); }
    };
    var pick = function (b) {
      all("button", b.parentNode).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      ans[b.parentNode.getAttribute("data-key")] = b.textContent.trim();
    };
    quiz.addEventListener("click", function (e) {
      var b = e.target.closest(".opts button");
      if (!b) return;
      pick(b);
      setTimeout(function () { show(at + 1, true); }, 220);
    });
    back.addEventListener("click", function () { show(at - 1, true); });
    setRoom = function (v) {
      var b = all("button", steps[0]).filter(function (x) { return x.textContent.trim() === v; })[0];
      if (b) { pick(b); show(1); }
    };
    wire(quiz, function () { return "Опрос · Комнаты: " + (ans.rooms || "не выбрано") + " · Бюджет: " + (ans.budget || "не выбрано"); });
    show(0);
  }

  /* ---- форма внизу, тема берётся у нажатой кнопки ---- */
  var last = one("#final form"), topic = "Подбор квартиры";
  if (last) wire(last, function () { return "Форма внизу · " + topic; });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-room],[data-topic]");
    if (!a) return;
    if (a.hasAttribute("data-room")) setRoom(a.getAttribute("data-room"));
    if (a.hasAttribute("data-topic")) {
      topic = a.getAttribute("data-topic");
      var t = one("#final [data-topic-out]");
      if (t) { t.hidden = false; t.textContent = "Вопрос: " + topic.toLowerCase(); }
    }
  });

  /* ---- карусели со стрелками ---- */
  all("[data-rail]").forEach(function (sec) {
    var rail = one(".rail", sec), items = Array.prototype.slice.call(rail.children), out = one("output", sec), btns = all(".arrows button", sec);
    function now() {
      if (rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4) return items.length - 1;
      var best = 0, min = 1e9, pad = items[0].offsetLeft;
      items.forEach(function (it, i) { var d = Math.abs(it.offsetLeft - pad - rail.scrollLeft); if (min > d) { min = d; best = i; } });
      return best;
    }
    function go(step) {
      var end = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4, i = now() + step;
      if (step > 0 && end) i = 0;
      if (0 > i) i = items.length - 1;
      rail.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior: "smooth" });
    }
    btns[0].addEventListener("click", function () { go(-1); });
    btns[1].addEventListener("click", function () { go(1); });
    rail.addEventListener("scroll", function () { out.textContent = (now() + 1) + " / " + items.length; }, { passive: true });
  });

  /* ---- галерея «Меди»: подпись переключает кадр ---- */
  all(".mg").forEach(function (g) {
    var pics = all(".zf", g), btns = all("li button", g);
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () {
        btns.forEach(function (x, k) { x.setAttribute("aria-pressed", String(k === i)); pics[k].classList.toggle("is-on", k === i); });
      });
    });
  });

  /* ---- вкладки расположения ---- */
  all("[role=tablist]").forEach(function (list) {
    var tabs = all("[role=tab]", list);
    function set(t) {
      tabs.forEach(function (x) {
        x.setAttribute("aria-selected", String(x === t)); x.tabIndex = x === t ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = x !== t;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { set(t); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        var n = tabs[(i + d + tabs.length) % tabs.length]; set(n); n.focus();
      });
    });
  });

  /* ---- карта с выбором мест ---- */
  all(".imap").forEach(function (map) {
    var W = 1919, H = 1079, view = one(".imap__view", map), img = one(".imap__img", map), card = one(".imap__card", map);
    var cats = all(".imap__cats button", map), title = one("h3", card), home = { x: +map.dataset.x, y: +map.dataset.y };
    var k = 1, x = 0, y = 0, pins = [], chosen = null;
    function free() {                       /* часть карты, не закрытая списком */
      var over = getComputedStyle(card).position === "absolute" ? card.offsetLeft + card.offsetWidth : 0;
      return { l: over, w: view.clientWidth - over, h: view.clientHeight };
    }
    function draw() {
      var vw = view.clientWidth, vh = view.clientHeight;
      k = Math.min(2, Math.max(vw / W, vh / H, k));
      x = Math.min(0, Math.max(vw - W * k, x)); y = Math.min(0, Math.max(vh - H * k, y));
      img.style.transform = "translate(" + x + "px," + y + "px) scale(" + k + ")";
      all("[data-x]", view).forEach(function (p) {
        p.style.transform = "translate(" + (p.dataset.x * k + x) + "px," + (p.dataset.y * k + y) + "px)";
      });
    }
    function center(px, py) { var f = free(); x = f.l + f.w / 2 - px * k; y = f.h / 2 - py * k; draw(); }
    function fit() {
      var f = free(), xs = [home.x], ys = [home.y];
      pins.forEach(function (p) { xs.push(+p.dataset.x); ys.push(+p.dataset.y); });
      var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
      k = Math.min(1.35, (f.w - 110) / (x1 - x0 + 1), (f.h - 130) / (y1 - y0 + 1));
      k = Math.max(k, view.clientWidth / W, view.clientHeight / H);
      center((x0 + x1) / 2, (y0 + y1) / 2);
    }
    function choose(row, move) {
      chosen = chosen === row ? null : row;
      pins.forEach(function (p) { p.classList.toggle("is-on", p.row === chosen); });
      all("li button", card).forEach(function (b) { b.setAttribute("aria-pressed", String(b === chosen)); });
      if (!move) return;
      if (chosen) { k = Math.max(k, 1); center(+row.dataset.x, +row.dataset.y); } else fit();
    }
    function show(cat) {
      cats.forEach(function (c) {
        c.setAttribute("aria-pressed", String(c === cat));
        document.getElementById(c.getAttribute("aria-controls")).hidden = c !== cat;
      });
      title.textContent = cat.textContent; card.scrollTop = 0;
      pins.forEach(function (p) { p.remove(); });
      pins = all("li button", document.getElementById(cat.getAttribute("aria-controls"))).map(function (row) {
        var p = document.createElement("button"), i = document.createElement("i"), s = document.createElement("span");
        p.type = "button"; p.className = "imap__pin"; p.tabIndex = -1; p.setAttribute("aria-hidden", "true");
        p.dataset.x = row.dataset.x; p.dataset.y = row.dataset.y; p.row = row;
        i.appendChild(one("svg", cat).cloneNode(true)); s.textContent = one("span", row).textContent;
        p.appendChild(i); p.appendChild(s); view.appendChild(p);
        p.addEventListener("click", function () { choose(row, false); });
        return p;
      });
      chosen = null; choose(null, false); fit();
    }
    cats.forEach(function (c) { c.addEventListener("click", function () { show(c); }); });
    all("li button", card).forEach(function (row) { row.addEventListener("click", function () {
      choose(row, true);
      if (chosen && 0 > view.getBoundingClientRect().top) view.scrollIntoView({ block: "start" });   /* на телефоне список ниже карты */
    }); });
    all(".imap__zoom button", map).forEach(function (b, i) {
      b.addEventListener("click", function () {
        var f = free(), px = (f.l + f.w / 2 - x) / k, py = (f.h / 2 - y) / k;
        k = Math.min(2, k * (i ? 1 / 1.35 : 1.35), 2); center(px, py);
      });
    });
    var from = null, moved = false;
    view.addEventListener("pointerdown", function (e) { from = { px: e.clientX, py: e.clientY, x: x, y: y }; moved = false; });
    view.addEventListener("pointermove", function (e) {
      if (!from) return;
      var dx = e.clientX - from.px, dy = e.clientY - from.py;
      if (!moved && 5 > Math.abs(dx) + Math.abs(dy)) return;
      if (!moved) { moved = true; view.classList.add("is-drag"); view.setPointerCapture(e.pointerId); }
      x = from.x + dx; y = from.y + dy; draw();
    });
    ["pointerup", "pointercancel"].forEach(function (n) {
      view.addEventListener(n, function () { from = null; view.classList.remove("is-drag"); });
    });
    view.addEventListener("click", function (e) { if (moved) { e.stopPropagation(); moved = false; } }, true);
    var wide = 0;
    new ResizeObserver(function () { if (view.clientWidth !== wide) { wide = view.clientWidth; fit(); } }).observe(view);
    show(cats[0]);
  });

  /* ---- быстрая связь ---- */
  var fab = one(".fab");
  if (fab) {
    var fb = one("button", fab), openFab = function (on) { fab.classList.toggle("is-open", on); fb.setAttribute("aria-expanded", String(on)); };
    fb.addEventListener("click", function (e) { e.stopPropagation(); openFab(!fab.classList.contains("is-open")); });
    document.addEventListener("click", function () { openFab(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") openFab(false); });
  }

  if (fab) {
    var far = function () { fab.classList.toggle("is-off", 500 > window.scrollY); };
    window.addEventListener("scroll", far, { passive: true }); far();
  }

  /* ---- появление блоков ---- */
  var wait = all(".rv,.cur,.ruler,.yd");
  function check() {
    var h = window.innerHeight * .9;
    wait = wait.filter(function (el) {
      if (el.getBoundingClientRect().top > h) return true;
      el.classList.add("in"); return false;
    });
    if (!wait.length) { window.removeEventListener("scroll", check); window.removeEventListener("resize", check); }
  }
  document.documentElement.classList.add("anim");
  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("resize", check);
  setTimeout(check, 60);

  /* ---- объём при прокрутке («Королёв»): слово едет быстрее дома, небо медленнее ---- */
  var hero = one(".kh1");
  if (hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var word = one("h1", hero), sky = one(".kh1__sky", hero), dom = one(".kh1__dom", hero);
    var pars = all(".par"), heads = all(".head h2,.kf h2,.kb h2"), now = window.scrollY, busy = false, last = 0;
    var move = function (el, y) { el.style.translate = "0 " + y.toFixed(1) + "px"; };
    var draw = function (t) {
      var H = window.innerHeight, goal = window.scrollY, lag;
      now += (goal - now) * (1 - Math.exp(-Math.min(200, t - last) / 110)); last = t;
      if (.4 > Math.abs(goal - now)) now = goal;
      lag = goal - now;
      if (hero.offsetHeight > now) { move(word, now * -.16); move(dom, now * .1); move(sky, now * .28); }
      pars.forEach(function (el) {
        var b = el.parentNode.getBoundingClientRect();
        if (b.top > H * 1.3 || -H * .3 > b.bottom) return;
        var p = (b.top + lag + b.height / 2 - H / 2) / (H / 2 + b.height / 2);
        move(el, Math.max(-1, Math.min(1, p)) * b.height * -.075);
      });
      heads.forEach(function (el) {
        var b = el.parentNode.getBoundingClientRect();
        if (b.top > H * 1.3 || -H * .3 > b.bottom) return;
        move(el, window.innerWidth > 1000 ? Math.max(-22, Math.min(22, (b.top + lag - H / 2) * .05)) : 0);
      });
      if (now === goal) { busy = false; return; }
      requestAnimationFrame(draw);
    };
    var wake = function () { if (!busy) { busy = true; last = performance.now() - 16; requestAnimationFrame(draw); } };
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake); wake();
  }
})();
