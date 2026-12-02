(function () {
  var poll = window.AiaftenPoll;
  var heading = document.getElementById("heading");
  var lead = document.getElementById("lead");
  var options = document.getElementById("options");
  var params = new URLSearchParams(location.search);
  var single = params.get("q") || "";
  var survey = window.AIAFTEN_SURVEY || ["b1", "rolle", "kveld"];
  var queue = single && poll.question(single) ? [single] : survey.slice();
  var step = 0;
  var sending = false;

  function epostUrl() {
    var cfg = window.AIAFTEN_POLL || {};
    return String(cfg.epostUrl || "").trim();
  }

  function labelFor(q, id) {
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].id === id) return q.options[i].label;
    }
    return id;
  }

  function showThanks(q, choice) {
    heading.textContent = "Takk";
    lead.textContent = "Stemmen er registrert. Du kan legge bort telefonen.";
    options.innerHTML = "";
    var box = document.createElement("div");
    box.className = "thanks";
    var p = document.createElement("p");
    p.className = "lead";
    p.textContent = "Du svarte:";
    var strong = document.createElement("strong");
    strong.textContent = q ? labelFor(q, choice) : choice;
    box.appendChild(p);
    box.appendChild(strong);
    options.appendChild(box);
  }

  function showEmail() {
    heading.textContent = "Vil du motta presentasjonene i etterkant?";
    lead.textContent = "Valgfritt. Hopp over hvis du ikke vil.";
    options.innerHTML = "";
    var form = document.createElement("form");
    form.className = "epost";
    form.noValidate = true;
    var field = document.createElement("label");
    field.className = "field";
    field.textContent = "E-post";
    var input = document.createElement("input");
    input.type = "email";
    input.name = "epost";
    input.autocomplete = "email";
    input.inputMode = "email";
    input.required = true;
    input.placeholder = "navn@bedrift.no";
    field.appendChild(input);
    var consent = document.createElement("label");
    consent.className = "consent";
    var box = document.createElement("input");
    box.type = "checkbox";
    box.name = "samtykke";
    var text = document.createElement("span");
    text.innerHTML = "Jeg samtykker til at Fjellhøy AS lagrer e-postadressen min for å sende presentasjonene og informasjon om neste AI:Aften. Du kan når som helst be om å bli slettet: andreas@fjellhoy.com. <a href=\"../personvern/\">Personvern</a>.";
    consent.appendChild(box);
    consent.appendChild(text);
    var row = document.createElement("div");
    row.className = "epost-actions";
    var send = document.createElement("button");
    send.type = "submit";
    send.textContent = "Send";
    var skip = document.createElement("button");
    skip.type = "button";
    skip.className = "ghost";
    skip.textContent = "Hopp over";
    skip.addEventListener("click", function () {
      heading.textContent = "Takk";
      lead.textContent = "Takk for at du svarte.";
      options.innerHTML = "";
    });
    row.appendChild(send);
    row.appendChild(skip);
    var err = document.createElement("p");
    err.className = "form-error";
    err.hidden = true;
    form.appendChild(field);
    form.appendChild(consent);
    form.appendChild(err);
    form.appendChild(row);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = input.value.trim();
      err.hidden = true;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err.hidden = false;
        err.textContent = "Skriv en gyldig e-postadresse, eller hopp over.";
        return;
      }
      if (!box.checked) {
        err.hidden = false;
        err.textContent = "Kryss av for samtykke hvis du vil at vi skal lagre adressen.";
        return;
      }
      send.disabled = true;
      sendEmail(email).then(function () {
        heading.textContent = "Takk";
        lead.textContent = "Vi sender presentasjonene til " + email + ".";
        options.innerHTML = "";
      }).catch(function () {
        send.disabled = false;
        err.hidden = false;
        err.textContent = "Fikk ikke sendt adressen. Prøv igjen, eller hopp over.";
      });
    });
    options.appendChild(form);
  }

  function sendEmail(email) {
    var url = epostUrl();
    var body = JSON.stringify({
      epost: email,
      samtykke: true,
      kilde: "aiaften-2026-12-03"
    });
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: body
    }).then(function (res) {
      if (!res.ok) throw new Error("epost");
      return res.json().catch(function () { return { ok: true }; });
    }).catch(function () {
      return jsonp(url, { epost: email, samtykke: "true", kilde: "aiaften-2026-12-03" });
    });
  }

  function jsonp(url, query) {
    return new Promise(function (resolve, reject) {
      var cb = "aiaften_cb_" + Math.random().toString(36).slice(2);
      var script = document.createElement("script");
      var params = new URLSearchParams(query);
      params.set("callback", cb);
      var timer = setTimeout(function () { cleanup(); reject(new Error("tid")); }, 8000);
      window[cb] = function (data) {
        cleanup();
        if (data && data.ok) resolve(data);
        else reject(new Error("svar"));
      };
      script.onerror = function () { cleanup(); reject(new Error("nett")); };
      script.src = url + (url.indexOf("?") >= 0 ? "&" : "?") + params.toString();
      document.body.appendChild(script);
      function cleanup() {
        clearTimeout(timer);
        delete window[cb];
        if (script.parentNode) script.parentNode.removeChild(script);
      }
    });
  }

  function afterVote(q, choice) {
    step += 1;
    if (step < queue.length) {
      showQuestion();
      return;
    }
    if (!single && epostUrl()) showEmail();
    else if (queue.length > 1) {
      heading.textContent = "Takk";
      lead.textContent = "Svarene er registrert. Du kan legge bort telefonen.";
      options.innerHTML = "";
    } else showThanks(q, choice);
  }

  function showQuestion() {
    var id = queue[step];
    var q = poll.question(id);
    if (!q) {
      heading.textContent = "Skann QR-koden på skjermen";
      lead.textContent = "Da åpnes spørsmålet som vises nå.";
      options.innerHTML = "";
      return;
    }
    var saved = poll.savedChoice(id);
    if (saved) {
      afterVote(q, saved);
      return;
    }
    heading.textContent = q.q;
    lead.textContent = "Ett trykk. Én stemme per telefon." + (queue.length > 1 ? " Spørsmål " + (step + 1) + " av " + queue.length + "." : "");
    options.innerHTML = "";
    q.options.forEach(function (op) {
      var btn = document.createElement("button");
      btn.type = "button";
      var letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = op.id;
      btn.appendChild(letter);
      btn.appendChild(document.createTextNode(op.label));
      btn.addEventListener("click", function () {
        if (sending) return;
        sending = true;
        options.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
        btn.classList.add("is-on");
        poll.vote(id, op.id).then(function () {
          poll.saveChoice(id, op.id);
          sending = false;
          afterVote(q, op.id);
        }).catch(function () {
          sending = false;
          lead.textContent = "Fikk ikke sendt stemmen. Prøv igjen.";
          options.querySelectorAll("button").forEach(function (b) { b.disabled = false; b.classList.remove("is-on"); });
        });
      });
      options.appendChild(btn);
    });
  }

  showQuestion();
})();