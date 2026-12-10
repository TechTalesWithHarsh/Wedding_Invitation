(function () {
  function _0x19cd8e(_0xbe4dfa) {
    return document.querySelector(_0xbe4dfa);
  }
  function _0x519082(_0x2af955, _0x35732d, _0x2005e8) {
    var _0x52a9c6 = document.createElement(_0x2af955);
    if (_0x35732d) {
      _0x52a9c6.className = _0x35732d;
    }
    if (_0x2005e8 != null) {
      _0x52a9c6.innerHTML = _0x2005e8;
    }
    return _0x52a9c6;
  }
  function _0x47c608() {
    var _0x5686fa = "<svg viewBox=\"-100 -100 200 200\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#f6d98a\" stroke-width=\".7\">";
    for (var _0x348f35 = 0; _0x348f35 < 3; _0x348f35++) {
      var _0x55407f = 12 + _0x348f35 * 6;
      var _0x46544e = 95 - _0x348f35 * 26;
      for (var _0x5d415f = 0; _0x5d415f < _0x55407f; _0x5d415f++) {
        _0x5686fa += "<ellipse cx=\"0\" cy=\"-" + _0x46544e * 0.72 + "\" rx=\"" + _0x46544e * 0.13 + "\" ry=\"" + _0x46544e * 0.28 + "\" transform=\"rotate(" + _0x5d415f * 360 / _0x55407f + ")\"/>";
      }
    }
    _0x5686fa += "<circle r=\"96\"/><circle r=\"70\"/><circle r=\"40\"/><circle r=\"12\"/></svg>";
    return _0x5686fa;
  }
  function _0x37a23c() {
    return "<img class=\"av\" src=\"couple.png\" alt=\"Bride and Groom\">";
  }
  var _0x47c344 = {
    bride: {
      h: "Bride’s Family",
      n: "Ayushmati ATIPRIYA",
      l: [["Granddaughter of", "Late Smt. Bhula Devi<br>&amp; Late Shri Mohan Prasad Singh"], ["Daughter of", "Smt. Renu Devi<br>&amp; Subedar Majar Hajari Prasad Singh (Retd.)<br>Corps of Signals (Army)"]],
      a: "Renu Niwas<br>Village - Khijri (Sirkhatoli)<br>P.O. &amp; P.S. Namkum<br>District Ranchi (Jharkhand)"
    },
    groom: {
      h: "Groom’s Family",
      n: "Chiranjeevi Ved Prakash",
      l: [["Grandson of", "Late Smt. Shuvkiya Devi<br>&amp; Late Shri Chetan Mahto"], ["Son of", "Smt. Baijanti Devi<br>&amp; Shri Dhureshwar Ram Dangi"]],
      a: "Village, P.O. &amp; P.S. Ramgarh<br>District Ramgarh (Jharkhand)<br>Gola Road, Ramgarh Cantt, Bangali Tola<br>Near Manjhli Kali Mandir"
    }
  };
  function _0x4b239e(_0x461c08) {
    var _0x118e0d = "<div class=\"wrap rv\"><h2 class=\"ttl\">" + _0x461c08.h + "</h2><div class=\"line\"></div><div class=\"card\"><div class=\"nm\">" + _0x461c08.n + "</div>";
    _0x461c08.l.forEach(function (_0x190125) {
      _0x118e0d += "<div class=\"lb\">" + _0x190125[0] + "</div><p>" + _0x190125[1] + "</p>";
    });
    return _0x118e0d + "<div class=\"lb\">Residence</div><p class=\"small\">" + _0x461c08.a + "</p></div></div>";
  }
  function _0x4a6bfd(_0x37dcbf, _0x12defd, _0x82236a, _0x3887a6, _0x2e8e8e) {
    return "<div class=\"ev" + (_0x3887a6 ? " big" : "") + "\"><div class=\"d\">" + _0x37dcbf + "</div><div class=\"n\">" + _0x12defd + "</div><div class=\"v\">" + _0x82236a + "</div>" + (_0x2e8e8e ? "<a class=\"btn\" target=\"_blank\" rel=\"noopener\" href=\"" + _0x2e8e8e + "\">Direction</a>" : "") + "</div>";
  }
  var _0x232133 = _0x19cd8e("#r");
  _0x232133.innerHTML = "<div class=\"door dl\"></div><div class=\"door dr\"></div><div class=\"gate\"><div class=\"om\">ॐ</div><h2 class=\"hd\">Shree Ganeshaya Namah</h2><div class=\"line gl2\"></div><p class=\"small inv\">You are warmly invited</p><button class=\"btn\" id=\"go\">ॐ Open Invitation</button></div><div id=\"pg\" class=\"gone\"><section class=\"sec s0\"><div class=\"mand\">" + _0x47c608() + "</div><span class=\"dy\" style=\"left:8%;top:12%\">🪔</span><span class=\"dy\" style=\"right:8%;top:12%;animation-delay:.8s\">🪔</span><div class=\"wrap\"><div class=\"om2\">ॐ</div><div class=\"gn hd\">SHREE GANESHAYA NAMAH</div><p class=\"sub\">Together with their families, invite you to the wedding of</p><h1 class=\"names\" style=\"margin-top:14px\">ATIPRIYA</h1><div class=\"weds hd\">WEDS</div><h1 class=\"names\">VED PRAKASH</h1>" + _0x37a23c("waist") + "<p class=\"sub gold\">Monday, 18 January 2027</p></div></section><section class=\"sec s1\">" + _0x4b239e(_0x47c344.bride) + "</section><section class=\"sec s2\">" + _0x4b239e(_0x47c344.groom) + "</section><section class=\"sec s3\"><div class=\"wrap rv\"><h2 class=\"ttl\">Vaivahik Karyakram</h2><div class=\"line\"></div>" + _0x4a6bfd("Saturday, 16 January 2027", "Haldi &amp; Mehndi Rasm", "At Home") + _0x4a6bfd("Sunday, 17 January 2027", "Lava Bhujai &amp; Matkor", "At Home") + _0x4a6bfd("Monday, 18 January 2027", "Shubh Vivah", "with Shubh Aagman<br>at Adan Vatika Banquet Hall", 1, "https://maps.app.goo.gl/TLu34f14ovCYu5Zd6") + "</div></section><section class=\"sec s4\"><span class=\"dy\" style=\"left:10%;bottom:16%\">🪔</span><span class=\"dy\" style=\"right:10%;bottom:16%;animation-delay:1s\">🪔</span><div class=\"wrap rv\"><h2 class=\"ttl\">Your presence is our blessing</h2><div class=\"line\"></div>" + _0x37a23c("shoulder") + "<div class=\"card\" style=\"margin-top:14px\"><div class=\"nm\">Adan Vatika Banquet Hall</div><p class=\"small\">Monday, 18 January 2027</p><a class=\"btn\" target=\"_blank\" rel=\"noopener\" href=\"https://maps.app.goo.gl/TLu34f14ovCYu5Zd6\">Direction</a></div></div></section><div class=\"foot hd\">ATIPRIYA &amp; VED PRAKASH<br><span style=\"font-family:Lora,serif;letter-spacing:0;font-size:14px;opacity:.8\">With best compliments of both families</span></div></div><div class=\"ctl gone\" id=\"ct\"><button id=\"au\" title=\"Auto scroll\">⏸</button><button id=\"mu\" title=\"Music\">♫</button></div>";
  function _0x2a892c() {
    var _0x1d34a7 = "<svg viewBox=\"-14 -14 28 28\">";
    var _0x26ffdd;
    for (_0x26ffdd = 0; _0x26ffdd < 14; _0x26ffdd++) {
      _0x1d34a7 += "<ellipse cx=\"0\" cy=\"-9\" rx=\"3.4\" ry=\"5\" fill=\"#f28a1d\" stroke=\"#c96a00\" stroke-width=\".5\" transform=\"rotate(" + _0x26ffdd * 360 / 14 + ")\"/>";
    }
    for (_0x26ffdd = 0; _0x26ffdd < 10; _0x26ffdd++) {
      _0x1d34a7 += "<ellipse cx=\"0\" cy=\"-5.8\" rx=\"3\" ry=\"4.2\" fill=\"#ff9f1c\" stroke=\"#d97c00\" stroke-width=\".4\" transform=\"rotate(" + (_0x26ffdd * 36 + 18) + ")\"/>";
    }
    for (_0x26ffdd = 0; _0x26ffdd < 7; _0x26ffdd++) {
      _0x1d34a7 += "<ellipse cx=\"0\" cy=\"-3\" rx=\"2.2\" ry=\"3\" fill=\"#ffc233\" transform=\"rotate(" + _0x26ffdd * 360 / 7 + ")\"/>";
    }
    return _0x1d34a7 + "<circle r=\"1.8\" fill=\"#b35c00\"/></svg>";
  }
  function _0x27b01c() {
    var _0x53d59c = "<svg viewBox=\"-14 -14 28 28\"><ellipse cx=\"9\" cy=\"9\" rx=\"6\" ry=\"2.5\" fill=\"#2e7d32\" transform=\"rotate(40 9 9)\"/>";
    var _0x27b79c;
    for (_0x27b79c = 0; _0x27b79c < 6; _0x27b79c++) {
      _0x53d59c += "<circle cx=\"0\" cy=\"-7\" r=\"6\" fill=\"#c81d35\" stroke=\"#7d0e1d\" stroke-width=\".6\" transform=\"rotate(" + _0x27b79c * 60 + ")\"/>";
    }
    for (_0x27b79c = 0; _0x27b79c < 5; _0x27b79c++) {
      _0x53d59c += "<circle cx=\"0\" cy=\"-3.6\" r=\"3.8\" fill=\"#e23b50\" stroke=\"#8f1226\" stroke-width=\".5\" transform=\"rotate(" + (_0x27b79c * 72 + 20) + ")\"/>";
    }
    return _0x53d59c + "<path d=\"M-2.6 0Q-2.6 -2.8 0 -2.8Q2.8 -2.8 2.8 0Q2.8 2.8 0 2.8Q-1.6 2.8 -1.6 1\" fill=\"#a3182c\" stroke=\"#6a0a18\" stroke-width=\".6\"/></svg>";
  }
  function _0x40f9ea() {
    return "<svg viewBox=\"-8 -12 16 24\"><path d=\"M0 -11Q8 -3 5 5Q2 11 0 11Q-2 11 -5 5Q-8 -3 0 -11Z\" fill=\"" + (Math.random() > 0.5 ? "#ff9f1c" : "#d62839") + "\" stroke=\"#8a3a00\" stroke-width=\".5\"/><path d=\"M0 -8V8\" stroke=\"rgba(0,0,0,.2)\" stroke-width=\".6\"/></svg>";
  }
  var _0x39abf5 = [_0x2a892c, _0x27b01c, _0x40f9ea];
  for (var _0x5ae499 = 0; _0x5ae499 < 28; _0x5ae499++) {
    var _0x1bd0ac = _0x519082("span", "pt", _0x39abf5[_0x5ae499 % 3]());
    var _0x5a5835 = Math.random() < 0.85 ? Math.random() < 0.5 ? Math.random() * 22 : 78 + Math.random() * 22 : 25 + Math.random() * 50;
    _0x1bd0ac.style.left = _0x5a5835 + "vw";
    _0x1bd0ac.style.width = (_0x5ae499 % 3 === 2 ? 13 : 18 + Math.random() * 14) + "px";
    _0x1bd0ac.style.setProperty("--x", Math.random() * 70 - 35 + "px");
    _0x1bd0ac.style.animationDuration = 9 + Math.random() * 9 + "s";
    _0x1bd0ac.style.animationDelay = -Math.random() * 14 + "s";
    document.body.appendChild(_0x1bd0ac);
  }
  var _0x2cb4e7;
  var _0x2a892c;
  var _0x4c6187 = false;
  var _0x4bdee9;
  var _0x525cdb = {
    S: 261.63,
    R: 293.66,
    G: 329.63,
    P: 392,
    D: 440,
    H: 523.25,
    r: 587.33,
    g: 659.25,
    d: 220,
    p: 196
  };
  var _0x476a65 = [["G", 1], ["R", 0.5], ["G", 0.5], ["P", 1], ["G", 1], ["D", 1.5], ["P", 0.5], ["G", 1], ["R", 0.5], ["S", 0.5], ["R", 1], ["G", 2], ["P", 1], ["D", 1], ["H", 1.5], ["D", 0.5], ["P", 1], ["G", 1], ["R", 0.5], ["G", 0.5], ["P", 2], ["G", 1], ["R", 1], ["S", 1], ["d", 1], ["S", 2]];
  var _0x1cb6fa = 0.62;
  var _0x5570eb = 0;
  var _0x2e1650 = 0;
  var _0x368116 = 0;
  var _0x3bd8f5 = 0;
  var _0x3e28a1 = 0;
  function _0x101781(_0x24c989, _0x2e22c4, _0x52c17e, _0x4315a9, _0x313f3a) {
    _0x24c989.gain.setValueAtTime(0, _0x2e22c4);
    _0x24c989.gain.linearRampToValueAtTime(_0x313f3a, _0x2e22c4 + _0x52c17e);
    _0x24c989.gain.exponentialRampToValueAtTime(0.0008, _0x2e22c4 + _0x4315a9);
  }
  function _0x5810a8(_0x1746b9, _0x11c214) {
    var _0x13960f = _0x2cb4e7.createOscillator();
    var _0x1a3617 = _0x2cb4e7.createBiquadFilter();
    var _0x30f508 = _0x2cb4e7.createGain();
    _0x13960f.type = "sawtooth";
    _0x13960f.frequency.value = _0x1746b9;
    _0x1a3617.type = "lowpass";
    _0x1a3617.frequency.value = 900;
    _0x13960f.connect(_0x1a3617);
    _0x1a3617.connect(_0x30f508);
    _0x30f508.connect(_0x2a892c);
    _0x101781(_0x30f508, _0x11c214, 0.02, 3.2, 0.07);
    _0x13960f.start(_0x11c214);
    _0x13960f.stop(_0x11c214 + 3.3);
  }
  function _0x3d5297(_0x1dfe21, _0x983986, _0x356d82) {
    var _0x36aa37 = _0x2cb4e7.createOscillator();
    var _0x2d7e21 = _0x2cb4e7.createOscillator();
    var _0x2e775 = _0x2cb4e7.createOscillator();
    var _0x1a090b = _0x2cb4e7.createGain();
    var _0x262d4b = _0x2cb4e7.createGain();
    var _0x69ce5d = _0x2cb4e7.createGain();
    _0x36aa37.type = "sine";
    _0x2d7e21.type = "triangle";
    _0x36aa37.frequency.value = _0x1dfe21;
    _0x2d7e21.frequency.value = _0x1dfe21 * 2;
    _0x2e775.frequency.value = 5.4;
    _0x1a090b.gain.value = _0x1dfe21 * 0.012;
    _0x2e775.connect(_0x1a090b);
    _0x1a090b.connect(_0x36aa37.frequency);
    _0x69ce5d.gain.value = 0.25;
    _0x2d7e21.connect(_0x69ce5d);
    _0x36aa37.connect(_0x262d4b);
    _0x69ce5d.connect(_0x262d4b);
    _0x262d4b.connect(_0x2a892c);
    _0x262d4b.gain.setValueAtTime(0, _0x983986);
    _0x262d4b.gain.linearRampToValueAtTime(0.2, _0x983986 + 0.09);
    _0x262d4b.gain.setValueAtTime(0.2, _0x983986 + _0x356d82 * 0.75);
    _0x262d4b.gain.linearRampToValueAtTime(0, _0x983986 + _0x356d82);
    [_0x36aa37, _0x2d7e21, _0x2e775].forEach(function (_0x25f52e) {
      _0x25f52e.start(_0x983986);
      _0x25f52e.stop(_0x983986 + _0x356d82 + 0.05);
    });
  }
  function _0x4e1d72(_0x4a5129, _0x5074d4) {
    var _0x5acf6d = _0x2cb4e7.createOscillator();
    var _0x486c2d = _0x2cb4e7.createGain();
    _0x5acf6d.type = "sine";
    _0x5acf6d.frequency.setValueAtTime(_0x5074d4 ? 160 : 110, _0x4a5129);
    _0x5acf6d.frequency.exponentialRampToValueAtTime(_0x5074d4 ? 90 : 55, _0x4a5129 + 0.18);
    _0x5acf6d.connect(_0x486c2d);
    _0x486c2d.connect(_0x2a892c);
    _0x101781(_0x486c2d, _0x4a5129, 0.005, _0x5074d4 ? 0.22 : 0.35, _0x5074d4 ? 0.16 : 0.3);
    _0x5acf6d.start(_0x4a5129);
    _0x5acf6d.stop(_0x4a5129 + 0.4);
  }
  function _0x31250d() {
    var _0x553c5c = _0x2cb4e7.currentTime + 0.7;
    while (_0x3bd8f5 < _0x553c5c) {
      var _0x549ad1 = [_0x525cdb.p / 2, _0x525cdb.S / 2, _0x525cdb.S / 2, _0x525cdb.S / 2][_0x3e28a1 % 4];
      _0x5810a8(_0x549ad1 * 2, _0x3bd8f5);
      _0x3e28a1++;
      _0x3bd8f5 += 1.15;
    }
    while (_0x2e1650 < _0x553c5c) {
      var _0x3f2a59 = _0x476a65[_0x5570eb % _0x476a65.length];
      var _0x52777c = _0x3f2a59[1] * _0x1cb6fa;
      _0x3d5297(_0x525cdb[_0x3f2a59[0]], _0x2e1650, _0x52777c * 0.95);
      _0x2e1650 += _0x52777c;
      _0x5570eb++;
    }
    while (_0x368116 < _0x553c5c) {
      var _0x47703a = Math.round(_0x368116 / (_0x1cb6fa / 2)) % 8;
      if (_0x47703a === 0 || _0x47703a === 5) {
        _0x4e1d72(_0x368116, 0);
      } else if (_0x47703a === 2 || _0x47703a === 3 || _0x47703a === 6) {
        _0x4e1d72(_0x368116, 1);
      }
      _0x368116 += _0x1cb6fa / 2;
    }
  }
  function _0x559c5f() {
    if (!_0x2cb4e7) {
      var _0xbae77e = window.AudioContext || window.webkitAudioContext;
      if (!_0xbae77e) {
        return;
      }
      _0x2cb4e7 = new _0xbae77e();
      _0x2a892c = _0x2cb4e7.createGain();
      _0x2a892c.gain.value = 0.55;
      _0x2a892c.connect(_0x2cb4e7.destination);
      _0x2e1650 = _0x368116 = _0x3bd8f5 = _0x2cb4e7.currentTime + 0.2;
      _0x4bdee9 = setInterval(_0x31250d, 250);
      _0x31250d();
    }
    _0x2cb4e7.resume();
    _0x4c6187 = true;
    _0x19cd8e("#mu").style.opacity = 1;
  }
  function _0x1672c0() {
    if (_0x2cb4e7) {
      _0x2cb4e7.suspend();
    }
    _0x4c6187 = false;
    _0x19cd8e("#mu").style.opacity = 0.45;
  }
  // ===== Auto scroll: har page par 7s ruko, phir ~2s me smoothly agle page par =====
  var DWELL = 7000;
  var SCROLL_MS = 2000;
  var autoOn = false;
  var manualOff = false;
  var opened = false;
  var rafId, timerId, idleId;
  var idx = 0;
  function ease(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }
  function glide(to, ms, done) {
    if (!ms) {
      done();
      return;
    }
    var from = scrollY, d = to - from, t0 = 0;
    function step(ts) {
      if (!autoOn) {
        return;
      }
      if (!t0) {
        t0 = ts;
      }
      var p = Math.min((ts - t0) / ms, 1);
      scrollTo(0, from + d * ease(p));
      if (p < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        done();
      }
    }
    rafId = requestAnimationFrame(step);
  }
  function secTop(el) {
    return el.getBoundingClientRect().top + scrollY;
  }
  function showSection() {
    if (!autoOn) {
      return;
    }
    var list = document.querySelectorAll(".sec");
    if (idx >= list.length) {
      manualOff = true;
      setAuto(false);
      return;
    }
    var el = list[idx];
    var t = secTop(el);
    glide(t, Math.abs(t - scrollY) < 4 ? 0 : SCROLL_MS, function () {
      var extra = el.offsetHeight - innerHeight;
      if (extra > 12) {
        // chhoti screen par page lamba ho to neeche tak bhi dikhao
        timerId = setTimeout(function () {
          glide(t + extra, 1400, function () {
            timerId = setTimeout(nextSection, DWELL);
          });
        }, DWELL * 0.6);
      } else {
        timerId = setTimeout(nextSection, DWELL);
      }
    });
  }
  function nextSection() {
    if (!autoOn) {
      return;
    }
    idx++;
    showSection();
  }
  function setAuto(on, delay) {
    autoOn = on;
    _0x19cd8e("#au").textContent = on ? "⏸" : "▶";
    cancelAnimationFrame(rafId);
    clearTimeout(timerId);
    if (on) {
      var list = document.querySelectorAll(".sec");
      var probe = scrollY + innerHeight / 3;
      idx = 0;
      for (var i = 0; i < list.length; i++) {
        if (secTop(list[i]) <= probe) {
          idx = i;
        }
      }
      timerId = setTimeout(showSection, delay == null ? 600 : delay);
    }
  }
  // user khud scroll kare to rukta hai, 7s baad apne aap phir chalu
  function bump(e) {
    if (!opened || manualOff) {
      return;
    }
    if (e && e.target && e.target.closest && e.target.closest(".ctl")) {
      return;
    }
    if (autoOn) {
      setAuto(false);
    }
    clearTimeout(idleId);
    idleId = setTimeout(function () {
      if (!manualOff) {
        setAuto(true, 1500);
      }
    }, 7000);
  }
  ["wheel", "touchstart", "touchmove", "keydown"].forEach(function (ev) {
    addEventListener(ev, bump, {
      passive: true
    });
  });
  var _0x3c0929 = new IntersectionObserver(function (_0x3a9b32) {
    _0x3a9b32.forEach(function (_0x2d45ab) {
      if (_0x2d45ab.isIntersecting) {
        _0x2d45ab.target.classList.add("in");
      }
    });
  }, {
    threshold: 0.2
  });
  document.querySelectorAll(".rv").forEach(function (_0x25e2a5) {
    _0x3c0929.observe(_0x25e2a5);
  });
  _0x19cd8e("#go").onclick = function () {
    _0x232133.classList.add("open");
    _0x19cd8e("#pg").classList.remove("gone");
    _0x19cd8e("#ct").classList.remove("gone");
    _0x559c5f();
    scrollTo(0, 0);
    setTimeout(function () {
      _0x19cd8e(".gate").style.display = "none";
    }, 1200);
    opened = true;
    manualOff = false;
    setAuto(true, 2400);
  };
  _0x19cd8e("#au").onclick = function () {
    var turnOn = !autoOn;
    manualOff = !turnOn;
    clearTimeout(idleId);
    setAuto(turnOn, 300);
  };
  _0x19cd8e("#mu").onclick = function () {
    if (_0x4c6187) {
      _0x1672c0();
    } else {
      _0x559c5f();
    }
  };
  document.addEventListener("contextmenu", function (_0x5a20dd) {
    _0x5a20dd.preventDefault();
  });
  document.addEventListener("dragstart", function (_0x1be8b1) {
    _0x1be8b1.preventDefault();
  });
  document.addEventListener("keydown", function (_0x96369c) {
    var _0x27be28 = (_0x96369c.key || "").toLowerCase();
    if (_0x96369c.keyCode === 123 || _0x96369c.ctrlKey && _0x96369c.shiftKey && "ijc".indexOf(_0x27be28) > -1 || _0x96369c.ctrlKey && "usp".indexOf(_0x27be28) > -1 || _0x96369c.metaKey && _0x96369c.altKey && "iuj".indexOf(_0x27be28) > -1) {
      _0x96369c.preventDefault();
    }
  });
})();