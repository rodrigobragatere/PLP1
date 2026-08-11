(() => {
  "use strict";

  const STORAGE_KEY = "plp1-progress-v1";

  const timelineData = {
    "1936": {
      title: "1936 — Turing",
      text: "Máquina abstrata de computação. Base do pensamento sequencial e da equivalência entre máquina e linguagem formal.",
    },
    "1957": {
      title: "1957 — Fortran",
      text: "Controle algorítmico de alto nível. Consolida o paradigma imperativo para cálculo científico.",
    },
    "1960": {
      title: "1960 — LISP",
      text: "Paradigma funcional: recursão, listas e composição. McCarthy abre outro modo de pensar programas.",
    },
    "1980": {
      title: "1970–80 — Smalltalk e C++",
      text: "Formalização da Orientação a Objetos: classes, mensagens, encapsulamento e reúso.",
    },
    "1990": {
      title: "1980–90 — Prolog",
      text: "Linguagens declarativas e inferência explícita. Fatos + regras = respostas.",
    },
    "2000": {
      title: "2000+ — Python, Scala, JavaScript",
      text: "Era multiparadigma: misturamos estilos para resolver problemas reais com flexibilidade.",
    },
  };

  const styleSnippets = {
    imp: `# Imperativo
nums = [1, 2, 3, 4, 5, 6]
soma = 0
for n in nums:
    if n % 2 == 0:
        soma += n * n
print(soma)  # 56`,
    fun: `# Funcional
from functools import reduce
nums = [1, 2, 3, 4, 5, 6]
soma = reduce(
    lambda a, b: a + b,
    map(lambda n: n * n, filter(lambda n: n % 2 == 0, nums)),
    0
)
print(soma)  # 56`,
    oop: `# Orientado a Objetos
class CalculadoraPares:
    def __init__(self, nums):
        self.nums = nums
    def soma_quadrados_pares(self):
        total = 0
        for n in self.nums:
            if n % 2 == 0:
                total += n * n
        return total

print(CalculadoraPares([1,2,3,4,5,6]).soma_quadrados_pares())  # 56`,
  };

  const quiz = [
    {
      q: "No paradigma imperativo, o resultado depende principalmente de:",
      options: [
        "Apenas da tipagem estática",
        "Comando, estado e sequência",
        "Somente de herança de classes",
        "Exclusivamente de streams reativos",
      ],
      answer: 1,
      explain: "Os três pilares são comando, estado e sequência (como uma receita na arquitetura de Von Neumann).",
    },
    {
      q: "O teorema de Böhm-Jacopini afirma que qualquer algoritmo pode ser escrito com:",
      options: [
        "Somente goto e labels",
        "Sequência, seleção e repetição",
        "Apenas classes abstratas",
        "Somente fatos e regras Prolog",
      ],
      answer: 1,
      explain: "As três estruturas universais do paradigma estruturado bastam para qualquer algoritmo.",
    },
    {
      q: "Encapsulamento em OO serve principalmente para:",
      options: [
        "Acelerar o garbage collector",
        "Expor todo o estado interno",
        "Restringir acesso direto e expor interfaces",
        "Eliminar a necessidade de métodos",
      ],
      answer: 2,
      explain: "Encapsular aumenta coesão e reduz acoplamento ao controlar o acesso ao estado.",
    },
    {
      q: "Em Prolog, o programador descreve principalmente:",
      options: [
        "A ordem exata de execução passo a passo",
        "Fatos e regras; o motor infere respostas",
        "Somente loops for/while",
        "Diagramas UML obrigatórios",
      ],
      answer: 1,
      explain: "É um paradigma declarativo: expressamos o que é verdade; a inferência busca soluções.",
    },
    {
      q: "Concorrência difere de paralelismo porque:",
      options: [
        "São sempre sinônimos",
        "Concorrência intercala tarefas; paralelismo executa ao mesmo tempo",
        "Paralelismo só existe em JavaScript",
        "Concorrência não precisa de sincronização",
      ],
      answer: 1,
      explain: "Concorrência = progresso intercalado; paralelismo = execução simultânea em recursos distintos.",
    },
    {
      q: "Um paradigma é melhor entendido como:",
      options: [
        "Apenas a sintaxe de uma linguagem",
        "Um modelo mental / óculos conceituais para raciocinar",
        "Um compilador específico",
        "Um sistema operacional",
      ],
      answer: 1,
      explain: "Paradigma = modelo cognitivo; linguagem = implementação técnica desse modelo.",
    },
    {
      q: "SELECT SUM(n) FROM numeros WHERE n BETWEEN 1 AND 5 é exemplo de estilo:",
      options: [
        "Imperativo com laço explícito",
        "Declarativo (descreve o quê, não o como)",
        "Orientado a objetos puro",
        "Assembly",
      ],
      answer: 1,
      explain: "SQL declara o resultado desejado; o motor decide o plano de execução.",
    },
    {
      q: "Linguagens como Python e JavaScript são tipicamente:",
      options: [
        "Puramente lógicas",
        "Restritas a um único paradigma",
        "Multiparadigma",
        "Incompatíveis com funções",
      ],
      answer: 2,
      explain: "Elas combinam estilos (imperativo, OO, funcional, eventos) conforme o problema.",
    },
  ];

  /* ---------- Progress ---------- */
  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { sections: {}, tasks: {}, quizBest: 0 };
    } catch {
      return { sections: {}, tasks: {}, quizBest: 0 };
    }
  }

  function saveProgress(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    updateProgressUI(data);
  }

  function updateProgressUI(data) {
    const sectionIds = ["origem", "imperativo", "estruturado", "oo", "logico", "concorrencia", "hibrido", "pratica", "quiz"];
    const seen = sectionIds.filter((id) => data.sections[id]).length;
    const tasks = Object.values(data.tasks).filter(Boolean).length;
    const quizPart = Math.min(data.quizBest || 0, quiz.length);
    const total = sectionIds.length + 6 + quiz.length;
    const done = seen + tasks + quizPart;
    const pct = Math.round((done / total) * 100);
    const bar = document.getElementById("progressBar");
    const label = document.getElementById("progressLabel");
    if (bar) bar.style.width = `${pct}%`;
    if (label) label.textContent = `${pct}%`;
  }

  function markSection(id) {
    const data = loadProgress();
    if (!data.sections[id]) {
      data.sections[id] = true;
      saveProgress(data);
    }
  }

  /* ---------- Timeline ---------- */
  function initTimeline() {
    const detail = document.getElementById("timelineDetail");
    const items = document.querySelectorAll(".timeline-item");
    const show = (year) => {
      const d = timelineData[year];
      detail.innerHTML = `<strong class="text-accent">${d.title}</strong><br />${d.text}`;
    };
    show("1936");
    items.forEach((btn) => {
      btn.addEventListener("click", () => {
        items.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        show(btn.dataset.year);
        markSection("origem");
      });
    });
  }

  /* ---------- Sum demo ---------- */
  function initSumDemo() {
    document.getElementById("btnSumDemo")?.addEventListener("click", () => {
      const el = document.getElementById("sumDemoResult");
      el.classList.remove("d-none");
      el.innerHTML =
        "<strong>Resultado:</strong> 1+2+3+4+5 = <strong>15</strong>. " +
        "O imperativo acumula estado; o SQL declara a agregação; o funcional compõe operações sobre a coleção.";
      markSection("origem");
    });
  }

  /* ---------- Imperative simulator ---------- */
  function initImperative() {
    const steps = [
      { line: 1, i: "—", soma: 0, action: "Inicializa soma = 0" },
      { line: 2, i: 1, soma: 0, action: "Entra no laço com i = 1" },
      { line: 3, i: 1, soma: 1, action: "soma = 0 + 1" },
      { line: 2, i: 2, soma: 1, action: "Próximo i = 2" },
      { line: 3, i: 2, soma: 3, action: "soma = 1 + 2" },
      { line: 2, i: 3, soma: 3, action: "Próximo i = 3" },
      { line: 3, i: 3, soma: 6, action: "soma = 3 + 3" },
      { line: 2, i: 4, soma: 6, action: "Próximo i = 4" },
      { line: 3, i: 4, soma: 10, action: "soma = 6 + 4" },
      { line: 2, i: 5, soma: 10, action: "Próximo i = 5" },
      { line: 3, i: 5, soma: 15, action: "soma = 10 + 5" },
      { line: 4, i: 5, soma: 15, action: "Fim do laço" },
      { line: 5, i: "—", soma: 15, action: "Imprime 15" },
    ];

    let idx = -1;
    let timer = null;
    const tbody = document.getElementById("impTable");

    function render() {
      tbody.innerHTML = steps
        .slice(0, idx + 1)
        .map(
          (s, i) =>
            `<tr class="${i === idx ? "current" : ""}"><td>${i + 1}</td><td>${s.line}</td><td>${s.i}</td><td>${s.soma}</td><td>${s.action}</td></tr>`
        )
        .join("");
      tbody.parentElement.parentElement.scrollTop = tbody.parentElement.parentElement.scrollHeight;
    }

    function step() {
      if (idx < steps.length - 1) {
        idx += 1;
        render();
        markSection("imperativo");
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    document.getElementById("impStep")?.addEventListener("click", step);
    document.getElementById("impReset")?.addEventListener("click", () => {
      if (timer) clearInterval(timer);
      timer = null;
      idx = -1;
      tbody.innerHTML = "";
    });
    document.getElementById("impAuto")?.addEventListener("click", () => {
      if (timer) return;
      if (idx >= steps.length - 1) {
        idx = -1;
        tbody.innerHTML = "";
      }
      timer = setInterval(step, 700);
    });
  }

  /* ---------- Structured / CC ---------- */
  function initStructured() {
    const range = document.getElementById("ccRange");
    const val = document.getElementById("ccVal");
    const result = document.getElementById("ccResult");
    const canvas = document.getElementById("flowCanvas");

    function paint() {
      const d = Number(range.value);
      val.textContent = String(d);
      const cc = d + 1;
      let risk = "baixa";
      if (cc >= 5 && cc <= 7) risk = "moderada";
      if (cc >= 8) risk = "alta — considere refatorar";
      result.innerHTML = `<strong>Complexidade ciclomática V(G) ≈ ${cc}</strong><br />Decisões: ${d}. Risco de manutenção: ${risk}.`;

      let html = `<div class="flow-node start">INÍCIO</div><div class="flow-arrow">↓</div><div class="flow-node">Comando 1</div>`;
      for (let i = 0; i < d; i++) {
        html += `<div class="flow-arrow">↓</div><div class="flow-node decision">Condição ${i + 1}?</div>`;
        html += `<div class="flow-arrow">↓ sim / não</div><div class="flow-node">Bloco ${i + 1}</div>`;
      }
      if (d > 0) {
        html += `<div class="flow-arrow">↓</div><div class="flow-node">Repetição (laço)</div>`;
      }
      html += `<div class="flow-arrow">↓</div><div class="flow-node end">FIM</div>`;
      canvas.innerHTML = html;
      markSection("estruturado");
    }

    range?.addEventListener("input", paint);
    paint();
  }

  /* ---------- OOP ---------- */
  function initOO() {
    const logEl = document.getElementById("ooConsole");
    let car = null;

    class Carro {
      constructor(marca = "Genérica", modelo = "Base", ano = 2024) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.ligado = false;
        this.tipo = "Carro";
      }
      ligar() {
        this.ligado = true;
        return `${this.tipo} ${this.modelo} ligado.`;
      }
      acelerar() {
        if (!this.ligado) return "Não é possível acelerar: carro desligado.";
        return `${this.modelo} acelerando (combustão/padrão)...`;
      }
      info() {
        return `${this.tipo} { marca: ${this.marca}, modelo: ${this.modelo}, ano: ${this.ano}, ligado: ${this.ligado} }`;
      }
    }

    class CarroEletrico extends Carro {
      constructor() {
        super("Tesla", "Model Edu", 2025);
        this.bateria = 40;
        this.tipo = "CarroElétrico";
      }
      carregarBateria() {
        this.bateria = Math.min(100, this.bateria + 30);
        return `Bateria em ${this.bateria}%.`;
      }
      acelerar() {
        if (!this.ligado) return "Não é possível acelerar: carro desligado.";
        if (this.bateria <= 0) return "Bateria esgotada.";
        this.bateria -= 5;
        return `${this.modelo} acelerando elétrico (bateria ${this.bateria}%). // polimorfismo`;
      }
      info() {
        return `${super.info()} bateria=${this.bateria}%`;
      }
    }

    function log(msg, cls = "line-ok") {
      const line = document.createElement("div");
      line.className = cls;
      line.textContent = `› ${msg}`;
      logEl.appendChild(line);
      logEl.scrollTop = logEl.scrollHeight;
      markSection("oo");
    }

    function ensure() {
      if (!car) {
        log("Crie um objeto primeiro (new Carro / new CarroElétrico).", "line-err");
        return false;
      }
      return true;
    }

    document.getElementById("ooNew")?.addEventListener("click", () => {
      car = new Carro("Fiat", "Argo", 2022);
      log(car.info(), "line-info");
    });
    document.getElementById("ooNewE")?.addEventListener("click", () => {
      car = new CarroEletrico();
      log(car.info(), "line-info");
    });
    document.getElementById("ooLigar")?.addEventListener("click", () => {
      if (ensure()) log(car.ligar());
    });
    document.getElementById("ooAcelerar")?.addEventListener("click", () => {
      if (ensure()) log(car.acelerar());
    });
    document.getElementById("ooCarregar")?.addEventListener("click", () => {
      if (!ensure()) return;
      if (typeof car.carregarBateria !== "function") {
        log("Este objeto não possui carregarBateria() (não é CarroElétrico).", "line-err");
        return;
      }
      log(car.carregarBateria());
    });

    logEl.textContent = "Console OO pronto. Instancie um objeto para começar.";
  }

  /* ---------- Mini Prolog ---------- */
  function initProlog() {
    const facts = [
      ["pai", "joao", "maria"],
      ["pai", "maria", "ana"],
      ["animal", "gato"],
      ["animal", "cao"],
      ["tem_pelo", "gato"],
      ["tem_pelo", "cao"],
    ];

    function isVar(x) {
      return typeof x === "string" && /^[A-Z_]/.test(x);
    }

    function unify(a, b, env) {
      const A = isVar(a) && env[a] !== undefined ? env[a] : a;
      const B = isVar(b) && env[b] !== undefined ? env[b] : b;
      if (isVar(A) && isVar(B)) {
        const n = { ...env, [A]: B };
        return n;
      }
      if (isVar(A)) return { ...env, [A]: B };
      if (isVar(B)) return { ...env, [B]: A };
      return A === B ? env : null;
    }

    function queryFact(pred, args, env) {
      const out = [];
      for (const f of facts) {
        if (f[0] !== pred || f.length - 1 !== args.length) continue;
        let e = { ...env };
        let ok = true;
        for (let i = 0; i < args.length; i++) {
          e = unify(args[i], f[i + 1], e);
          if (!e) {
            ok = false;
            break;
          }
        }
        if (ok) out.push(e);
      }
      return out;
    }

    function proveAvo(X, Y, env) {
      const sols = [];
      for (const f1 of facts) {
        if (f1[0] !== "pai") continue;
        let e1 = unify(X, f1[1], { ...env });
        if (!e1) continue;
        e1 = unify("Z", f1[2], e1);
        if (!e1) continue;
        for (const f2 of facts) {
          if (f2[0] !== "pai") continue;
          let e2 = unify(e1.Z, f2[1], e1);
          if (!e2) continue;
          e2 = unify(Y, f2[2], e2);
          if (!e2) continue;
          sols.push(e2);
        }
      }
      return sols;
    }

    function parseQuery(raw) {
      const q = raw.trim().replace(/\?-/g, "").replace(/\.$/, "").trim();
      const m = q.match(/^([a-z_]+)\((.*)\)$/i);
      if (!m) return null;
      const pred = m[1];
      const args = m[2].split(",").map((s) => s.trim()).filter(Boolean);
      return { pred, args };
    }

    function formatEnv(env, queryArgs) {
      const vars = queryArgs.filter(isVar);
      if (!vars.length) return "true";
      return vars.map((v) => `${v} = ${env[v] ?? "?"}`).join(", ");
    }

    function runQuery(text) {
      const out = document.getElementById("prologOut");
      const parsed = parseQuery(text);
      if (!parsed) {
        out.innerHTML = `<span class="line-err">Consulta inválida. Ex.: avo(joao, ana).</span>`;
        return;
      }

      let sols = [];
      if (parsed.pred === "avo") {
        sols = proveAvo(parsed.args[0], parsed.args[1], {});
      } else if (parsed.pred === "mamifero") {
        const X = parsed.args[0];
        for (const e1 of queryFact("animal", [X], {})) {
          const boundX = isVar(X) ? e1[X] : X;
          for (const e2 of queryFact("tem_pelo", [boundX], e1)) {
            sols.push(e2);
          }
        }
      } else {
        sols = queryFact(parsed.pred, parsed.args, {});
      }

      if (!sols.length) {
        out.innerHTML = `<span class="line-err">false.</span>`;
      } else {
        const lines = sols.map((e) => formatEnv(e, parsed.args));
        const unique = [...new Set(lines)];
        out.innerHTML = unique.map((l) => `<div class="line-ok">${l}.</div>`).join("") + `<div class="line-info">Soluções: ${unique.length}</div>`;
      }
      markSection("logico");
    }

    document.getElementById("prologRun")?.addEventListener("click", () => {
      runQuery(document.getElementById("prologQuery").value);
    });
    document.getElementById("prologQuery")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") runQuery(e.target.value);
    });
    document.querySelectorAll(".query-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("prologQuery").value = btn.dataset.q;
        runQuery(btn.dataset.q);
      });
    });

    document.getElementById("prologOut").textContent = "Motor pronto. Experimente ?- avo(joao, ana).";
  }

  /* ---------- Countdown reactive ---------- */
  function initCountdown() {
    const val = document.getElementById("countdownVal");
    const log = document.getElementById("eventLog");
    let n = null;
    let timer = null;
    const observers = [
      (v) => {
        val.textContent = v === null ? "—" : String(v);
      },
      (v) => {
        if (v === null) return;
        const line = document.createElement("div");
        line.className = "line-info";
        line.textContent = `observer: UI atualizada → ${v}`;
        log.appendChild(line);
        log.scrollTop = log.scrollHeight;
      },
    ];

    function notify(v) {
      observers.forEach((fn) => fn(v));
    }

    function stop() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    document.getElementById("btnCountdown")?.addEventListener("click", () => {
      stop();
      log.innerHTML = `<div class="line-ok">evento: click → inicia countdown</div>`;
      n = 10;
      notify(n);
      timer = setInterval(() => {
        n -= 1;
        notify(n);
        if (n <= 0) {
          stop();
          const done = document.createElement("div");
          done.className = "line-ok";
          done.textContent = "stream concluído (0).";
          log.appendChild(done);
        }
      }, 1000);
      markSection("concorrencia");
    });

    document.getElementById("btnCountdownStop")?.addEventListener("click", () => {
      stop();
      const line = document.createElement("div");
      line.className = "line-err";
      line.textContent = "evento: stop → stream cancelado";
      log.appendChild(line);
    });
  }

  /* ---------- Multiparadigm styles ---------- */
  function initStyles() {
    const code = document.getElementById("styleCode");
    const result = document.getElementById("styleResult");
    let current = "imp";

    function show(style) {
      current = style;
      code.textContent = styleSnippets[style];
      document.querySelectorAll("#styleTabs .nav-link").forEach((b) => {
        b.classList.toggle("active", b.dataset.style === style);
      });
    }

    document.querySelectorAll("#styleTabs .nav-link").forEach((btn) => {
      btn.addEventListener("click", () => show(btn.dataset.style));
    });

    document.getElementById("btnRunStyle")?.addEventListener("click", () => {
      const nums = [1, 2, 3, 4, 5, 6];
      let soma = 0;
      if (current === "imp" || current === "oop") {
        for (const n of nums) if (n % 2 === 0) soma += n * n;
      } else {
        soma = nums.filter((n) => n % 2 === 0).map((n) => n * n).reduce((a, b) => a + b, 0);
      }
      result.classList.remove("d-none");
      result.innerHTML = `<strong>Saída:</strong> ${soma}. Estilo atual: <em>${
        current === "imp" ? "imperativo" : current === "fun" ? "funcional" : "orientado a objetos"
      }</em>. Compare legibilidade e manutenção.`;
      markSection("hibrido");
    });

    show("imp");
  }

  /* ---------- Checklist ---------- */
  function initChecklist() {
    const data = loadProgress();
    document.querySelectorAll("#checklist input[type=checkbox]").forEach((cb) => {
      cb.checked = !!data.tasks[cb.dataset.task];
      cb.addEventListener("change", () => {
        const d = loadProgress();
        d.tasks[cb.dataset.task] = cb.checked;
        saveProgress(d);
        markSection("pratica");
      });
    });
  }

  /* ---------- Quiz ---------- */
  function initQuiz() {
    let i = 0;
    let score = 0;
    let locked = false;

    const qEl = document.getElementById("quizQuestion");
    const optEl = document.getElementById("quizOptions");
    const fb = document.getElementById("quizFeedback");
    const next = document.getElementById("quizNext");
    const restart = document.getElementById("quizRestart");
    const prog = document.getElementById("quizProgress");
    const scoreEl = document.getElementById("quizScore");

    function render() {
      locked = false;
      fb.classList.add("d-none");
      next.classList.add("d-none");
      restart.classList.add("d-none");
      if (i >= quiz.length) {
        qEl.textContent = `Quiz concluído! Você acertou ${score} de ${quiz.length}.`;
        optEl.innerHTML = "";
        fb.classList.remove("d-none");
        fb.innerHTML =
          score >= 6
            ? "Excelente domínio dos paradigmas. Revise só os pontos em que errou."
            : "Bom começo — releia as seções marcadas no mapa e tente de novo.";
        restart.classList.remove("d-none");
        const d = loadProgress();
        d.quizBest = Math.max(d.quizBest || 0, score);
        d.sections.quiz = true;
        saveProgress(d);
        prog.textContent = "Finalizado";
        return;
      }
      const item = quiz[i];
      prog.textContent = `Pergunta ${i + 1} de ${quiz.length}`;
      scoreEl.textContent = `Acertos: ${score}`;
      qEl.textContent = item.q;
      optEl.innerHTML = item.options
        .map(
          (o, idx) =>
            `<button type="button" class="btn btn-quiz" data-idx="${idx}">${String.fromCharCode(65 + idx)}) ${o}</button>`
        )
        .join("");
      optEl.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          const idx = Number(btn.dataset.idx);
          const ok = idx === item.answer;
          optEl.querySelectorAll("button").forEach((b) => {
            b.disabled = true;
            if (Number(b.dataset.idx) === item.answer) b.classList.add("correct");
          });
          if (ok) {
            score += 1;
            btn.classList.add("correct");
          } else {
            btn.classList.add("wrong");
          }
          scoreEl.textContent = `Acertos: ${score}`;
          fb.classList.remove("d-none");
          fb.classList.toggle("error", !ok);
          fb.innerHTML = `<strong>${ok ? "Correto!" : "Ainda não."}</strong> ${item.explain}`;
          next.classList.remove("d-none");
        });
      });
    }

    next?.addEventListener("click", () => {
      i += 1;
      render();
    });
    restart?.addEventListener("click", () => {
      i = 0;
      score = 0;
      render();
    });
    render();
  }

  /* ---------- Intersection observer ---------- */
  function initSectionWatch() {
    const els = document.querySelectorAll("[data-section]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            markSection(en.target.dataset.section);
          }
        });
      },
      { threshold: 0.35 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Nav collapse on click ---------- */
  function initNav() {
    const nav = document.getElementById("navMain");
    if (!nav) return;
    nav.querySelectorAll(".nav-link, .dropdown-item").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.bootstrap && window.innerWidth < 992) {
          const collapse = bootstrap.Collapse.getInstance(nav);
          if (collapse) collapse.hide();
        }
      });
    });
  }

  document.getElementById("year").textContent = String(new Date().getFullYear());

  updateProgressUI(loadProgress());
  initTimeline();
  initSumDemo();
  initImperative();
  initStructured();
  initOO();
  initProlog();
  initCountdown();
  initStyles();
  initChecklist();
  initQuiz();
  initSectionWatch();
  initNav();
})();
