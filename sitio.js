(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var require_sitio = __commonJS({
    "sitio.js"() {
      const WHATSAPP = "";
      const $ = (s) => document.querySelector(s);
      const $$ = (s) => [...document.querySelectorAll(s)];
      const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
      const ss = (a, b, x) => {
        x = cl((x - a) / (b - a));
        return x * x * (3 - 2 * x);
      };
      document.documentElement.classList.add("js");
      const wa = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
      $$("[data-wa]").forEach((a) => {
        a.href = wa(a.dataset.wa);
        a.target = "_blank";
        a.rel = "noopener";
      });
      const quieto = matchMedia("(prefers-reduced-motion: reduce)");
      const TIPOS = {
        "Veterinaria": { a: "vet", yo: "veterinaria", q: ["veterinaria abierta cerca", "cuánto vale vacunar un perro"], h: "Su mascota, en buenas manos", c: "Consulta, vacunas y peluquería, con cita.", b: "Pedir cita", s: [["Consulta", "con cita"], ["Vacunas", "todos los días"], ["Baño y peluquería", "con cita"], ["Urgencias", "por WhatsApp"]] },
        "Taller": { a: "tal", yo: "taller", q: ["taller de carros en el sur", "cambio de aceite hoy"], h: "Su carro listo, sin sorpresas", c: "Primero la cotización, después el arreglo.", b: "Cotizar arreglo", s: [["Diagnóstico", "el mismo día"], ["Frenos", "con cita"], ["Cambio de aceite", "sin cita"], ["Suspensión", "según revisión"]] },
        "Salud": { a: "sal", yo: "consultorio", q: ["fisioterapia cerca de mí", "cita para dolor de espalda"], h: "Vuelva a moverse sin dolor", c: "Atención uno a uno, a la hora acordada.", b: "Agendar valoración", s: [["Valoración", "con cita"], ["Terapia", "por sesiones"], ["A domicilio", "según sector"], ["Controles", "cada semana"]] },
        "Barbería": { a: "bar", yo: "barbería", q: ["barbería abierta el domingo", "corte y barba precio"], h: "Buen corte, sin hacer fila", c: "Escoja el barbero, aparte la hora y llegue.", b: "Apartar turno", s: [["Corte", "con turno"], ["Barba", "con turno"], ["Corte y barba", "con turno"], ["Cejas", "sin cita"]] },
        "Uñas": { a: "una", yo: "salón de uñas", q: ["uñas semipermanentes cali", "manicure cerca de mí"], h: "Sus uñas, a la hora que pueda", c: "Vea los diseños y reserve sin llamar.", b: "Reservar", s: [["Semipermanente", "con reserva"], ["Acrílicas", "con reserva"], ["Pedicure", "con reserva"], ["Diseños", "ver fotos"]] },
        "Comida": { a: "com", yo: "panadería", q: ["panadería cerca abierta", "domicilio de almuerzo"], h: "Recién hecho, todos los días", c: "Mire la carta y pida para recoger o a domicilio.", b: "Hacer un pedido", s: [["Pan del día", "desde temprano"], ["Tortas", "por encargo"], ["Desayunos", "todos los días"], ["Domicilios", "según sector"]] },
        "Tienda": { a: "tie", yo: "tienda", q: ["dónde comprar regalos en cali", "tienda abierta ahora"], h: "Todo lo que vende, a la mano", c: "Productos, horario y dirección en un solo lugar.", b: "Preguntar por un producto", s: [["Productos", "ver todos"], ["Domicilios", "según sector"], ["Horario", "hoy abierto"], ["Cómo llegar", "ver mapa"]] }
      };
      const fto = (t, k) => `assets/f/${TIPOS[t].a}-${k}.webp`;
      const COL = [["Verde", { f: "#f1f6f1", t: "#0c3b2e", a: "#f2603a", b: "#1d0d06", s: "#d3e8d9" }], ["Negro", { f: "#17191b", t: "#f6f2e8", a: "#ffc531", b: "#17191b", s: "#272b2f" }], ["Azul", { f: "#f0f7fb", t: "#12324a", a: "#1d6f97", b: "#ffffff", s: "#cfe4ef" }], ["Vino", { f: "#fdf3f1", t: "#4a1832", a: "#b93a5e", b: "#ffffff", s: "#f3d6d7" }], ["Rojo", { f: "#c93a20", t: "#fff6e4", a: "#ffcf5c", b: "#3d1208", s: "#a52c15" }]];
      let esc = null;
      let tn;
      let nombre = "";
      let tipo = "Veterinaria";
      let color = 0;
      let manual = false;
      const PISTAS = [["Veterinaria", /veterin|mascota|pet|animal/i], ["Taller", /taller|llanta|moto|auto|mec[aá]nic|carro|car wash/i], ["Salud", /fisio|dent|odont|consult|salud|dr\.|dra\.|cl[ií]nica/i], ["Barbería", /barber|peluq/i], ["Uñas", /u[nñ]as|nail|spa|belleza|est[eé]tica|sal[oó]n/i], ["Comida", /panader|restaur|pizz|caf[eé]|comida|asad|postre|torta|broaster|pollo/i], ["Tienda", /tienda|almac[eé]n|boutique|flor|ferreter|papeler|variedad/i]];
      const pant = $("#pant");
      let av;
      function vista() {
        const T = TIPOS[tipo], c = COL[color][1];
        for (const [k, v] of Object.entries({ pf: c.f, pt: c.t, pa: c.a, pb: c.b, ps: c.s })) pant.style.setProperty("--" + k, v);
        pant.innerHTML = `<div class="pv"><div class="cab"><img src="${fto(tipo, "m")}" alt=""><header><b></b><span>Abierto</span></header></div><div class="cu"><h3>${T.h}</h3><p class="c">${T.c}</p><button type="button">${T.b}</button></div><ul>${T.s.map((x) => `<li>${x[0]}<span>${x[1]}</span></li>`).join("")}</ul><img class="f2f" src="${fto(tipo, "g")}" alt=""><p class="do"><b>Dónde estamos</b>Aquí van su dirección, su horario y el mapa.</p></div><div class="avi" role="status"></div>`;
        pant.querySelector("b").textContent = nombre || "Su negocio";
        pant.scrollTop = 0;
        pant.querySelector("button").onclick = () => {
          const d = pant.querySelector(".avi");
          d.textContent = `A su WhatsApp le llega: "Hola, vi la página de ${nombre || "su negocio"}. Quiero ${T.b.toLowerCase()}."`;
          d.classList.add("on");
          clearTimeout(av);
          av = setTimeout(() => d.classList.remove("on"), 5e3);
        };
        $("#pedir").href = wa(`Hola, quiero una página como la que armé en Clic Cali. Negocio: ${nombre || "(sin nombre)"}. Tipo: ${tipo}. Color: ${COL[color][0].toLowerCase()}.`);
        contagiar();
      }
      let puesto = "";
      let bi = 0;
      let bc = 0;
      let bt = 0;
      function contagiar() {
        const T = TIPOS[tipo], n = nombre.trim();
        $$("[data-no]").forEach((e) => e.textContent = n || "Su negocio");
        $("#ult").href = wa(n ? `Hola, quiero una página web para ${n}.` : "Hola, quiero una página web para mi negocio.");
        if (puesto === tipo) return;
        const antes = puesto;
        puesto = tipo;
        $$("[data-of]").forEach((e) => e.textContent = T[e.dataset.of]);
        $$("[data-fo]").forEach((e) => e.src = fto(tipo, e.dataset.fo));
        bi = bc = 0;
        $("#bus").textContent = quieto.matches ? T.q[0] : "";
        const f = $("#fot"), im2 = f.firstChild, src = fto(tipo, "g"), nv = new Image();
        nv.src = src;
        const listo = nv.decode().catch(() => {
        });
        if (!antes || quieto.matches) im2.src = src;
        else {
          f.classList.add("cae");
          Promise.all([listo, new Promise((k) => setTimeout(k, 380))]).then(() => {
            if (TIPOS[puesto].a === T.a) {
              im2.src = src;
              requestAnimationFrame(() => requestAnimationFrame(() => f.classList.remove("cae")));
            }
          });
        }
        listo.then(() => {
          if (puesto === tipo && nv.naturalWidth) {
            fotoCalle = nv;
            if (esc) {
              esc.foto(nv);
              pedirCuadro();
            }
            finFoto = "x";
          }
        });
      }
      function teclear() {
        clearTimeout(bt);
        if (quieto.matches || !busVe) return;
        const q2 = TIPOS[tipo].q[bi % 2];
        bc++;
        const n = q2.length, k = bc <= n ? bc : bc < n + 26 ? n : Math.max(0, n - (bc - n - 26) * 2);
        $("#bus").textContent = q2.slice(0, k);
        if (bc > n + 26 && k === 0) {
          bi++;
          bc = 0;
        }
        bt = setTimeout(teclear, bc <= n ? 62 + Math.random() * 50 : 60);
      }
      let busVe = false;
      let fotoCalle = null;
      let finFoto = "x";
      $("#pedir").target = "_blank";
      $("#pedir").rel = "noopener";
      const marcar = (c, i) => [...c.children].forEach((b, j) => b.setAttribute("aria-pressed", i === j));
      Object.keys(TIPOS).forEach((k, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = k;
        b.onclick = () => {
          if (tipo === k) return;
          manual = true;
          tipo = k;
          marcar($("#tipos"), i);
          vista();
        };
        $("#tipos").append(b);
      });
      marcar($("#tipos"), 0);
      COL.forEach(([n, c], i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.ariaLabel = n;
        b.title = n;
        b.style.background = n === "Verde" ? "#0c3b2e" : n === "Negro" ? "#17191b" : n === "Vino" ? c.t : n === "Rojo" ? c.f : c.a;
        b.onclick = () => {
          color = i;
          marcar($("#colores"), i);
          vista();
        };
        $("#colores").append(b);
      });
      marcar($("#colores"), 0);
      function poner(v, de) {
        nombre = v.replace(/\s+/g, " ").trimStart().slice(0, 26);
        ["#nom", "#nom2"].forEach((s) => {
          if ($(s) !== de) $(s).value = nombre;
        });
        const b = pant.querySelector("b");
        if (b) b.textContent = nombre.trim() || "Su negocio";
        clearTimeout(tn);
        tn = setTimeout(() => {
          if (!manual) {
            const h = PISTAS.find((x) => x[1].test(nombre));
            if (h && h[0] !== tipo) {
              tipo = h[0];
              marcar($("#tipos"), Object.keys(TIPOS).indexOf(tipo));
            }
          }
          if (esc) {
            esc.nombre(nombre.trim());
            finFoto = "x";
          }
          pedirCuadro();
          const y = pant.scrollTop;
          vista();
          pant.scrollTop = y;
        }, 90);
      }
      ["#nom", "#nom2"].forEach((s) => $(s).addEventListener("input", (e) => poner(e.target.value, e.target)));
      vista();
      const q = new URLSearchParams(location.search).get("n");
      if (q) poner(q);
      const calle = $("#calle");
      const lienzo = $("#lienzo");
      const f1 = $("#f1");
      const f2 = $("#f2");
      const ent = $("#ent");
      const reloj = $("#reloj");
      const barra = $("#barra");
      const chats = [...$("#chats").children];
      let p = 0;
      let meta = 0;
      let vis = true;
      let raf = 0;
      let mx = 0;
      let my = 0;
      let tx = 0;
      let ty = 0;
      let ant = 0;
      let len = [];
      let dpr = 1;
      const prog = () => cl(scrollY / Math.max(1, calle.offsetHeight - innerHeight));
      const poner2 = (e, k, v) => {
        if (e["_" + k] !== v) {
          e["_" + k] = v;
          e.style[k] = v;
        }
      };
      const T0 = performance.now();
      let entra = 1;
      function textos() {
        const e0 = cl((performance.now() - T0) / 1100);
        entra = p > 0.02 ? 1 : 1 - Math.pow(1 - e0, 4);
        const ab = 62 + ((innerWidth <= 900 ? 100 : 118) - 62) * entra, a = 1 - ss(0.2, 0.29, p), q2 = ss(0.02, 0.27, p), b = ss(0.55, 0.61, p) * (1 - ss(0.74, 0.8, p));
        poner2(f1, "opacity", a.toFixed(3));
        poner2(f1, "fontStretch", (ab - (ab - 62) * q2).toFixed(1) + "%");
        poner2(ent, "opacity", (1 - ss(0.1, 0.17, p)).toFixed(3));
        poner2(f2, "opacity", b.toFixed(3));
        poner2(f2, "fontStretch", (62 + (ab - 62) * ss(0.55, 0.66, p)).toFixed(1) + "%");
        chats.forEach((c, i) => {
          const s = 0.7 + i * 0.04, k = ss(s, s + 0.03, p) * (1 - ss(0.855, 0.885, p));
          poner2(c, "opacity", k.toFixed(3));
          poner2(c, "transform", `translateY(${((1 - ss(s, s + 0.03, p)) * 34).toFixed(1)}px)`);
        });
        const m = Math.round(365 + (708 - 365) * cl(p / 0.86)), h = Math.floor(m / 60), t = `${h}:${String(m % 60).padStart(2, "0")} p. m.`;
        if (reloj.textContent !== t) reloj.textContent = t;
        const pie = reloj.parentElement, al = innerWidth / innerHeight < 0.85;
        poner2(pie, "transform", `translateY(${al ? 0 : (ss(0.86, 0.93, p) * 101).toFixed(1)}%)`);
        poner2(pie, "visibility", p > 0.93 && !al ? "hidden" : "visible");
      }
      const secs = $$("main>section");
      const hora = $("#hora");
      const reloj12 = (m) => {
        m = (Math.round(m) % 1440 + 1440) % 1440;
        const h = Math.floor(m / 60);
        return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "a" : "p"}. m.`;
      };
      let ys = [];
      const medir = () => {
        ys = secs.map((x) => x.offsetTop);
      };
      function estado() {
        const y = scrollY, k = Math.max(0, ys.findLastIndex((t) => t <= y + 38)), S = secs[k], en = k === 0;
        barra.classList.toggle("nc", en ? p > 0.4 && (p < 0.965 || innerWidth / innerHeight < 0.85) : "nc" in S.dataset);
        barra.classList.toggle("sol", !en);
        barra.style.setProperty("--bf", S.dataset.bf);
        if (!en) {
          const a = +S.dataset.h, z = secs[k + 1] ? +secs[k + 1].dataset.h : a + 30, t = (secs[k + 1] ? ys[k + 1] : document.documentElement.scrollHeight) - ys[k], v = reloj12(a + (z - a) * cl((y + 38 - ys[k]) / t));
          if (hora.textContent !== v) hora.textContent = v;
        }
      }
      function cuadro(t) {
        raf = 0;
        if (quieto.matches) return;
        const dt = Math.min(60, t - ant || 16);
        ant = t;
        p += (meta - p) * (1 - Math.exp(-dt / 110));
        if (Math.abs(meta - p) < 2e-4) p = meta;
        mx += (tx - mx) * 0.05;
        my += (ty - my) * 0.05;
        textos();
        estado();
        if (esc && vis) {
          esc.pintar(p, t, mx, my);
          len.push(dt);
          if (len.length === 50) {
            len.sort((a, b) => a - b);
            if (len[25] > 27 && dpr > 0.8) {
              dpr = Math.max(0.8, dpr * 0.78);
              esc.tam(innerWidth, lienzo.clientHeight, dpr);
            }
            len = [];
          }
        }
        if (vis && esc && !document.hidden || p !== meta || entra < 1 && p <= 0.02) pedirCuadro();
      }
      function pedirCuadro() {
        if (!raf && !quieto.matches) raf = requestAnimationFrame(cuadro);
      }
      addEventListener("scroll", () => {
        meta = prog();
        estado();
        pedirCuadro();
      }, { passive: true });
      if (matchMedia("(hover:hover)").matches) addEventListener("pointermove", (e) => {
        tx = e.clientX / innerWidth - 0.5;
        ty = 0.5 - e.clientY / innerHeight;
      }, { passive: true });
      document.addEventListener("visibilitychange", () => {
        ant = 0;
        pedirCuadro();
      });
      new IntersectionObserver((e) => {
        vis = e[0].isIntersecting;
        ant = 0;
        pedirCuadro();
      }).observe(calle);
      new ResizeObserver(() => {
        medir();
        estado();
      }).observe(document.body);
      let aw = 0;
      addEventListener("resize", () => {
        medir();
        finFoto = "x";
        meta = prog();
        if (esc && (innerWidth !== aw || matchMedia("(hover:hover)").matches)) {
          aw = innerWidth;
          esc.tam(innerWidth, lienzo.clientHeight, dpr);
        }
        pedirCuadro();
      });
      async function encender() {
        if (esc || quieto.matches) return;
        try {
          await document.fonts.load("800 40px Archivo");
          await new Promise((si, no) => {
            const s = document.createElement("script");
            s.src = "escena.js";
            s.onload = si;
            s.onerror = no;
            document.head.append(s);
          });
          const { crearEscena } = ClicEscena;
          const mov = innerWidth < 900;
          dpr = Math.min(devicePixelRatio || 1, mov ? 1.6 : 1.75);
          aw = innerWidth;
          const e = crearEscena(lienzo, { movil: mov });
          e.tam(innerWidth, lienzo.clientHeight, dpr);
          if (fotoCalle) e.foto(fotoCalle);
          e.nombre(nombre.trim());
          p = meta = prog();
          e.pintar(p, 0);
          esc = e;
          lienzo.classList.add("ya");
          pedirCuadro();
        } catch (e) {
          console.info("Sin 3D: queda la imagen fija.");
        }
      }
      function modo() {
        if (quieto.matches) {
          [f1, f2, ent, ...chats, reloj.parentElement].forEach((e) => {
            ["opacity", "transform", "fontStretch", "visibility"].forEach((k) => {
              e.style[k] = "";
              delete e["_" + k];
            });
          });
        } else {
          encender();
          textos();
          pedirCuadro();
        }
        estado();
      }
      quieto.addEventListener("change", modo);
      medir();
      meta = p = prog();
      textos();
      estado();
      if (document.readyState === "complete") modo();
      else addEventListener("load", modo);
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("ab");
          io.unobserve(e.target);
        }
      }), { threshold: 0.35 });
      $$(".lo").forEach((l) => io.observe(l));
      const im = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          e.target.classList.add("ve");
          im.unobserve(e.target);
        }
      }), { rootMargin: "0px 0px -14% 0px" });
      $$(".g").forEach((g) => im.observe(g));
      const iv = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: d }) => {
        if (quieto.matches) return;
        if (d) {
          if (!v.src) v.src = v.dataset.src;
          v.play().catch(() => {
          });
        } else v.pause();
      }), { threshold: 0.25 });
      $$("video").forEach((v) => iv.observe(v));
      new IntersectionObserver((e) => {
        busVe = e[0].isIntersecting;
        teclear();
      }).observe($(".bus"));
      new IntersectionObserver((e) => {
        if (!e[0].isIntersecting || !esc || vis || finFoto === nombre + tipo + innerWidth) return;
        finFoto = nombre + tipo + innerWidth;
        esc.pintar(0.655, 0);
        const u = lienzo.toDataURL("image/jpeg", 0.88);
        $(".fin source").srcset = u;
        $(".fin img").src = u;
      }, { rootMargin: "90% 0px" }).observe($(".fin"));
    }
  });
  require_sitio();
})();
