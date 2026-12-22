/* Страница ЖК «Королёв»: квиз, кнопки, контакты.
   Вставлять целиком в «Код в BODY» вместо старого скрипта квиза.
   В коде нельзя использовать знак «меньше»: Flexbe его ломает. */
(function () {
  if (window.__kvQuizV2) return;
  window.__kvQuizV2 = true;
  window.__kvQuizReady = true;   /* не даёт запуститься старой копии скрипта */

  /* ===== Настройки: для другого ЖК менять только их ===== */
  var SOURCE = "Квиз ЖК «Королёв»";
  var INTAKE = "/nedvizhimost-klyuch/page_85555/";              /* служебная страница с формой заявки */
  var COMMENT = "fields[447235][value]";    /* поле «Комментарий» в этой форме */
  var PHONE = "+7 951 727-52-84";
  var EMAIL = "KLUCH53@yandex.ru";
  var VK = "https://vk.ru/cluch_an";
  var MAX = "https://max.ru/u/f9LHodD0cOKZlOoYkYgHsEUpFyKKWDgL01hs6YromC-7lXNsp-XwQSzW_FM";
  var MAP = "https://yandex.ru/maps/?text=" + encodeURIComponent("Великий Новгород Каберова-Власьевская 80");
  var BUTTONS = {
    "Выбрать квартиру": "quiz",
    "Подобрать квартиру": "quiz",
    "Предварительный расчет": "quiz",
    "Планировки и цены": "block:915617053",
    "Локация": "block:504004874",
    "Контакты": "/nedvizhimost-klyuch/kontakty/",
    "Другие новостройки": "/nedvizhimost-klyuch/novostroyki/",
    "О Компании": "/nedvizhimost-klyuch/o-kompanii/",
    "Ипотека": "/nedvizhimost-klyuch/ipoteka/",
    "Email": "mailto:" + EMAIL,
    "ул. Каберова-Власьевская, 80": MAP
  };
  var CSS = ".kv{--kv-ink:#1a1a1a;--kv-muted:#8d8d8d;--kv-line:#e3e3e3;--kv-gold:#b7863c;z-index:9999;color:var(--kv-ink);opacity:0;visibility:hidden;justify-content:center;align-items:center;padding:20px;font-family:inherit;transition:opacity .2s,visibility .2s;display:flex;position:fixed;inset:0}.kv *,.kv :before,.kv :after{box-sizing:border-box}.kv [hidden]{display:none!important}.kv.is-open{opacity:1;visibility:visible}.kv__backdrop{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#0c12108c;position:absolute;inset:0}.kv__dialog{z-index:1;background:#fff;border-radius:10px;outline:none;width:min(620px,100%);max-height:calc(100vh - 40px);padding:34px 44px 40px;transition:transform .25s;position:relative;overflow:auto;transform:translateY(14px)scale(.99);box-shadow:0 40px 100px -40px #0000008c}.kv.is-open .kv__dialog{transform:none}.kv__close{color:#9a9a9a;cursor:pointer;background:0 0;border:0;border-radius:50%;width:38px;height:38px;font-size:26px;line-height:1;position:absolute;top:10px;right:12px}.kv__close:hover{color:#1a1a1a;background:#f2f2f0}.kv__progress{background:#ededed;height:2px;overflow:hidden}.kv__progress i{background:var(--kv-gold);width:25%;height:100%;transition:width .3s;display:block}.kv__meta{color:var(--kv-muted);justify-content:space-between;align-items:center;margin-top:12px;font-size:12.5px;display:flex}.kv__stepno{color:var(--kv-muted);font-size:12.5px}.kv__back{font:inherit;color:var(--kv-muted);cursor:pointer;background:0 0;border:0;padding:0;font-size:12.5px}.kv__back:hover{color:var(--kv-ink)}.kv__step{padding-top:24px;display:none}.kv__step.is-active{animation:.25s kvFade;display:block}@keyframes kvFade{0%{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}.kv__title{letter-spacing:-.02em;margin:0 0 12px;font-size:clamp(24px,3.4vw,32px);font-weight:600;line-height:1.12}.kv__sub{color:var(--kv-muted);max-width:52ch;margin:0 0 26px;font-size:14.5px;line-height:1.5}.kv__q{margin:0 0 12px;font-size:15px;font-weight:500}.kv__opts{grid-template-columns:1fr 1fr;gap:10px;display:grid}.kv__opt{text-align:left;border:1px solid var(--kv-line);font:inherit;color:var(--kv-ink);cursor:pointer;background:#fff;border-radius:6px;padding:16px 18px;font-size:15px;transition:border-color .15s,background .15s}.kv__opt:hover{border-color:var(--kv-gold)}.kv__opt.is-active{border-color:var(--kv-gold);background:#b7863c12}.kv__fields{gap:14px;display:grid}.kv__field span{color:#6d6d6d;margin-bottom:7px;font-size:13px;display:block}.kv__field input{width:100%;height:52px;font:inherit;color:var(--kv-ink);background:#fff;border:1px solid #d8d8d8;border-radius:4px;padding:0 16px;font-size:16px}.kv__field input::placeholder{color:#b5b5b5}.kv__field input:focus{border-color:var(--kv-gold);outline:none}.kv__field input.is-error{border-color:#c0392b}.kv__consent{color:var(--kv-muted);cursor:pointer;align-items:flex-start;gap:10px;margin:16px 0 20px;font-size:12.5px;line-height:1.45;display:flex}.kv__consent input{width:18px;height:18px;accent-color:var(--kv-gold);flex:0 0 18px;margin:1px 0 0}.kv__submit{color:#fff;width:100%;height:54px;font:inherit;cursor:pointer;background:#111715;border:0;border-radius:4px;font-size:15px;font-weight:600;transition:background .15s}.kv__submit:hover{background:#26312c}.kv__err{color:#c0392b;margin:12px 0 0;font-size:12.5px}.kv__step--done{text-align:center;padding:30px 0 6px}.kv__check{width:56px;height:56px;color:var(--kv-gold);background:#b7863c1f;border-radius:50%;place-items:center;margin:0 auto 20px;font-size:26px;display:grid}.kv__step--done .kv__sub{margin-left:auto;margin-right:auto}@media(max-width:560px){.kv{align-items:flex-end;padding:0}.kv__dialog{border-radius:14px 14px 0 0;width:100%;max-height:92vh;padding:26px 20px}.kv__opts{grid-template-columns:1fr}.kv__close{top:6px;right:8px}}\n.kv__submit[disabled]{opacity:.6;cursor:default}.kv__err a{color:inherit;text-decoration:underline}";

  /* ===== Квиз ===== */
  var LAST = 4, step = 1, busy = false, ready = false;
  var answers = { rooms: "", budget: "", mortgage: "" };
  var root, dialog, form, bar, stepNo, back, err, phone, submit, frame, errText;

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  function show(n) {
    step = n;
    each(root.querySelectorAll(".kv__step"), function (el) {
      el.classList.toggle("is-active", Number(el.getAttribute("data-step")) === n);
    });
    var done = n > LAST;
    bar.style.width = done ? "100%" : (n / LAST * 100) + "%";
    stepNo.textContent = done ? "Готово" : "Шаг " + n + " из " + LAST;
    back.hidden = done || n === 1;
    err.hidden = true;
    dialog.scrollTop = 0;
    if (n === LAST) loadFrame();
  }

  function open() {
    if (!mount()) return;
    if (step > LAST) show(1);
    root.classList.add("is-open");
    root.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    dialog.focus();
  }

  function close() {
    if (!ready) return;
    root.classList.remove("is-open");
    root.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }

  /* Невидимая рамка с формой Flexbe: через неё заявка попадает в кабинет */
  function loadFrame() {
    if (frame) return;
    frame = document.createElement("iframe");
    frame.title = "Отправка заявки";
    frame.tabIndex = -1;
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;left:0;top:0;width:360px;height:700px;border:0;opacity:0;pointer-events:none;z-index:-1";
    frame.src = INTAKE + location.search;   /* метки рекламы сохраняются */
    document.body.appendChild(frame);
  }

  function dropFrame() {
    if (frame) frame.remove();
    frame = null;
  }

  function intakeForm() {
    var doc = frame && frame.contentDocument;
    var el = doc && doc.querySelector("main form");
    /* адрес появляется, когда Flexbe подготовил форму к отправке */
    return el && (el.getAttribute("action") || "").indexOf("/lead/send") > -1 ? el : null;
  }

  function put(input, value) {
    var E = frame.contentWindow.Event;
    input.value = value;
    input.dispatchEvent(new E("input", { bubbles: true }));
    input.dispatchEvent(new E("change", { bubbles: true }));
  }

  function send(data, ok, fail) {
    var ticks = 0, sent = false, wasBusy = false, box, observer, timer;
    loadFrame();

    function finish(fn) {
      clearInterval(timer);
      if (observer) observer.disconnect();
      fn();
    }
    function look() {
      if (box.classList.contains("success")) { finish(ok); return; }
      if (box.classList.contains("submitting")) { wasBusy = true; return; }
      if (wasBusy) finish(fail);
    }

    timer = setInterval(function () {
      ticks++;
      if (ticks > 150) { finish(fail); return; }   /* 30 секунд */
      if (sent) return;
      var f = intakeForm();
      if (!f) return;
      var name = f.querySelector('[data-check="name"]');
      var tel = f.querySelector('[data-check="phone"]');
      var note = f.elements.namedItem(COMMENT);
      var agree = f.querySelector(".policy-data-warning__input");
      if (!name || !tel || !note) { finish(fail); return; }
      sent = true;
      frame.contentWindow.alert = function () {};
      put(name, data.name);
      put(tel, data.phone);
      put(note, data.comment);
      if (agree && !agree.checked) agree.click();
      box = f.closest("[data-component=form]") || f;
      observer = new MutationObserver(look);
      observer.observe(box, { attributes: true, attributeFilter: ["class"] });
      f.querySelector("button[type=submit]").click();
    }, 200);
  }

  function setBusy(on) {
    busy = on;
    submit.disabled = on;
    submit.textContent = on ? "Отправляем…" : "Получить подборку";
  }

  function onSubmit(e) {
    e.preventDefault();
    if (step !== LAST || busy) return;
    var name = form.querySelector('[name="name"]');
    var consent = form.querySelector('[name="consent"]');
    var clean = name.value.replace(/\s+/g, " ").trim();
    var phoneOk = phone.value.replace(/\D/g, "").length === 11;
    name.classList.toggle("is-error", !clean);
    phone.classList.toggle("is-error", !phoneOk);
    err.textContent = errText;
    err.hidden = !!(clean && phoneOk && consent.checked);
    if (!err.hidden) return;

    setBusy(true);
    send({
      name: clean,
      phone: phone.value,
      comment: [
        SOURCE,
        "Комнаты: " + (answers.rooms || "не выбрано"),
        "Бюджет: " + (answers.budget || "не выбрано"),
        "Ипотека: " + (answers.mortgage || "не выбрано")
      ].join(" · ")
    }, function () {
      setBusy(false);
      dropFrame();
      show(LAST + 1);
    }, function () {
      setBusy(false);
      dropFrame();
      var a = document.createElement("a");
      a.href = "tel:" + PHONE.replace(/[^+\d]/g, "");
      a.textContent = PHONE;
      err.textContent = "Не удалось отправить заявку. Попробуйте ещё раз или позвоните: ";
      err.appendChild(a);
      err.hidden = false;
    });
  }

  function maskPhone() {
    var d = this.value.replace(/\D/g, "");
    if (d.charAt(0) === "8") d = "7" + d.slice(1);
    if (d && d.charAt(0) !== "7") d = "7" + d;
    d = d.slice(0, 11);
    var t = "+7";
    if (d.length > 1) t += " (" + d.slice(1, 4);
    if (d.length > 4) t += ") " + d.slice(4, 7);
    if (d.length > 7) t += "-" + d.slice(7, 9);
    if (d.length > 9) t += "-" + d.slice(9, 11);
    this.value = d.length > 1 ? t : "";
  }

  function mount() {
    if (ready) return true;
    root = document.getElementById("kvQuiz");
    if (!root) return false;
    /* чистая копия: снимает обработчики старого скрипта, если он успел первым */
    var fresh = root.cloneNode(true);
    root.replaceWith(fresh);
    root = fresh;
    dialog = root.querySelector(".kv__dialog");
    form = root.querySelector(".kv__form");
    bar = root.querySelector(".kv__progress i");
    stepNo = root.querySelector(".kv__stepno");
    back = root.querySelector(".kv__back");
    err = root.querySelector(".kv__err");
    phone = root.querySelector('[name="phone"]');
    submit = form.querySelector("button[type=submit]");
    errText = err.textContent;

    /* стили едут вместе с квизом, иначе после переноса он остаётся голым */
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
    document.body.appendChild(root);

    each(root.querySelectorAll(".kv__opt"), function (opt) {
      opt.addEventListener("click", function () {
        answers[opt.getAttribute("data-key")] = opt.getAttribute("data-val");
        each(opt.parentNode.querySelectorAll(".kv__opt"), function (o) { o.classList.remove("is-active"); });
        opt.classList.add("is-active");
        var next = Number(opt.closest(".kv__step").getAttribute("data-step")) + 1;
        setTimeout(function () { show(next); }, 160);
      });
    });
    back.addEventListener("click", function () { if (!busy) show(step - 1); });
    phone.addEventListener("input", maskPhone);
    form.addEventListener("submit", onSubmit);
    ready = true;
    show(1);
    return true;
  }

  /* ===== Кнопки и контакты ===== */
  function go(target) {
    if (target === "quiz") { open(); return; }
    if (target.indexOf("block:") === 0) {
      var block = document.querySelector('section[data-id="' + target.slice(6) + '"], [data-id="' + target.slice(6) + '"]');
      if (block) block.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (target.indexOf("https:") === 0) { window.open(target, "_blank", "noopener"); return; }
    location.href = target;
  }

  document.addEventListener("click", function (e) {
    var el = e.target;
    if (!el.closest) return;
    if (el.closest("[data-kv-close]")) { close(); return; }
    var target = el.closest("[data-kv-open]") ? "quiz" : "";
    var btn = el.closest(".component-button");
    if (!target && btn && !btn.closest("form")) {
      target = BUTTONS[btn.textContent.replace(/\s+/g, " ").trim()] || "";
    }
    if (!target) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    go(target);
  }, true);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });

  function link(a, href) {
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
  }

  function fixContacts() {
    each(document.querySelectorAll(".element-text"), function (box) {
      var text = box.textContent.replace(/\s+/g, " ").trim();
      if (text === "email@mail.ru") {
        var mail = document.createElement("a");
        mail.href = "mailto:" + EMAIL;
        mail.textContent = EMAIL;
        mail.style.color = "inherit";
        box.textContent = "";
        box.appendChild(mail);
      }
      if (text.indexOf("ВКонтакте") === 0 && text.indexOf("Max") > 0) {
        each(box.querySelectorAll("a"), function (a) {
          var t = a.textContent.trim();
          if (t === "ВКонтакте") link(a, VK);
          if (t === "·") a.removeAttribute("href");
        });
        var walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), node, last;
        while ((node = walker.nextNode())) if (node.nodeValue.indexOf("Max") > -1) last = node;
        if (last && !last.parentNode.closest("a")) {
          var max = document.createElement("a");
          link(max, MAX);
          max.textContent = "Max";
          max.style.color = "inherit";
          last.nodeValue = last.nodeValue.replace("Max", "");
          last.parentNode.insertBefore(max, last.nextSibling);
        }
      }
    });
  }

  function start() {
    fixContacts();
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      if (mount() || tries > 40) clearInterval(t);
    }, 150);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  window.KvQuiz = { open: open, close: close };
})();
