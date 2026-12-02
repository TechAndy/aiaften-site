(function () {
  var poll = window.AiaftenPoll;
  var heading = document.getElementById("heading");
  var lead = document.getElementById("lead");
  var options = document.getElementById("options");
  var shown = "";
  var sending = false;

  function labelFor(q, id) {
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].id === id) return q.options[i].label;
    }
    return id;
  }

  function draw(state) {
    var fromQr = poll.urlQuestion && poll.question(poll.urlQuestion) ? poll.urlQuestion : "";
    var id = fromQr || (poll.demo ? (state.active || "") : "");
    var q = id ? poll.question(id) : null;
    if (!q) {
      shown = "";
      heading.textContent = "Skann QR-koden på skjermen";
      lead.textContent = "Da åpnes spørsmålet som vises nå. Ett trykk, én stemme.";
      options.innerHTML = "";
      return;
    }
    var saved = poll.savedChoice(id);
    if (saved) {
      shown = id + ":done:" + state.resetAt;
      heading.textContent = "Takk";
      lead.textContent = "Stemmen er registrert. Du kan legge bort telefonen.";
      options.innerHTML = "";
      var box = document.createElement("div");
      box.className = "thanks";
      var strong = document.createElement("strong");
      strong.textContent = labelFor(q, saved);
      var p = document.createElement("p");
      p.className = "lead";
      p.textContent = "Du svarte:";
      box.appendChild(p);
      box.appendChild(strong);
      options.appendChild(box);
      return;
    }
    var token = id + ":" + state.resetAt;
    if (shown === token) return;
    shown = token;
    heading.textContent = q.q;
    lead.textContent = "Ett trykk. Én stemme per telefon.";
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
          shown = "";
          draw(poll.getState());
        }).catch(function () {
          sending = false;
          shown = "";
          lead.textContent = "Fikk ikke sendt stemmen. Prøv igjen.";
          options.querySelectorAll("button").forEach(function (b) { b.disabled = false; b.classList.remove("is-on"); });
        });
      });
      options.appendChild(btn);
    });
  }

  poll.subscribe(draw);
})();
