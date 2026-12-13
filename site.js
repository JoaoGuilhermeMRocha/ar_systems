// A.R Systems. Sem JavaScript a página continua inteira:
// os projetos aparecem todos abertos (modo lista) e os prints abrem como imagem.
const config = window.AR_CONFIG || {};
const calmo = matchMedia("(prefers-reduced-motion: reduce)");

// Contatos vindos do config.js. Botão com data-msg leva a mensagem própria dele.
function preencherContatos() {
  const wa = (msg) => config.whatsapp && `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(msg || config.mensagem || "")}`;
  const links = {
    instagram: config.instagram && `https://instagram.com/${config.instagram}`,
    github: config.github && `https://github.com/${config.github}`,
  };
  for (const a of document.querySelectorAll("[data-link]")) {
    const href = a.dataset.link === "whatsapp" ? wa(a.dataset.msg) : links[a.dataset.link];
    if (href) a.href = href;
  }
  for (const ano of document.querySelectorAll("[data-ano]")) ano.textContent = new Date().getFullYear();
}

// Cabeçalho ganha fundo ao rolar; menu do celular
function cabecalho() {
  const topo = document.querySelector("[data-cabecalho]");
  const botao = document.querySelector("[data-menu-botao]");
  const menu = document.querySelector("[data-menu]");
  const aberto = () => menu.classList.contains("aberto");
  const atualizar = () => topo.classList.toggle("rolado", scrollY > 24 || aberto());
  addEventListener("scroll", atualizar, { passive: true });
  atualizar();

  function alternar(abrir) {
    menu.classList.toggle("aberto", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = abrir ? "hidden" : "";
    atualizar();
  }
  botao.addEventListener("click", () => alternar(!aberto()));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) alternar(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && aberto()) { alternar(false); botao.focus(); } });
  matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches) alternar(false); });
}

// Peças que sobem quando entram na tela
function revelar() {
  const itens = document.querySelectorAll(".rv");
  if (calmo.matches || !("IntersectionObserver" in window)) { itens.forEach((el) => el.classList.add("visivel")); return; }
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  itens.forEach((el) => obs.observe(el));
}

// WhatsApp flutuante some quando um botão grande de WhatsApp já está na tela
function waFlutuante() {
  const botao = document.querySelector("[data-wa-flutuante]");
  if (!botao || !("IntersectionObserver" in window)) return;
  const visiveis = new Set();
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target);
    botao.classList.toggle("oculto", visiveis.size > 0);
  });
  document.querySelectorAll("[data-cta-grande]").forEach((el) => obs.observe(el));
}

// Projetos em janelas: uma aberta por vez. Sem JavaScript fica data-modo="lista" (tudo aberto).
(() => {
  const sec = document.querySelector("[data-projetos]");
  const artigos = [...sec.querySelectorAll("[data-proj]")];
  const celular = matchMedia("(max-width: 899.98px)");
  let atual = "agendamento";

  function aplicar() {
    const modo = sec.dataset.modo;
    for (const a of artigos) {
      const aberto = modo === "lista" || a.dataset.proj === atual;
      a.classList.toggle("aberta", a.dataset.proj === atual);
      const aba = a.querySelector(".proj__aba");
      aba.setAttribute("aria-expanded", String(aberto));
      aba.disabled = modo === "lista"; // na lista o nome é só título
      a.querySelector(".proj__corpo").inert = modo === "janelas" && !aberto; // fechado não pega foco
    }
  }

  function abrir(nome) {
    if (artigos.some((a) => a.dataset.proj === nome)) atual = nome;
    aplicar();
  }

  sec.addEventListener("click", (e) => {
    const botao = e.target.closest(".proj__aba");
    if (!botao || sec.dataset.modo === "lista") return;
    const art = botao.closest("[data-proj]");
    if (art.dataset.proj === atual) return;
    abrir(art.dataset.proj);
    // No celular a janela de cima fecha e a página sobe: traz a que abriu para a vista
    if (celular.matches) setTimeout(() => {
      const y = botao.getBoundingClientRect().top;
      if (y < 70 || y > innerHeight * .5) botao.scrollIntoView({ block: "start", behavior: calmo.matches ? "auto" : "smooth" });
    }, calmo.matches ? 0 : 560);
  });

  // Cartões de serviço e links do rodapé abrem o projeto certo
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-abrir]");
    if (!link) return;
    e.preventDefault();
    abrir(link.dataset.abrir);
    sec.closest("section").scrollIntoView({ block: "start", behavior: calmo.matches ? "auto" : "smooth" });
  });

  sec.dataset.modo = "janelas";
  aplicar();
})();

// Encaixe das etapas no computador: quando a rolagem para perto do começo de uma etapa (menos de
// 20% da tela), termina o caminho até ela, para a etapa ficar inteira na tela. Nunca puxa de volta
// para a etapa de onde a pessoa saiu (senão quem rola devagar, um giro por vez, ficaria preso).
// (O scroll-snap do CSS prendia a rolagem assim.)
function encaixe() {
  const etapas = [...document.querySelectorAll(".etapa")];
  const computador = matchMedia("(min-width: 900px) and (min-height: 640px)");
  let espera, rolando = false, origem = scrollY, repouso = scrollY;
  function assentar() {
    rolando = false;
    repouso = scrollY;
    if (!computador.matches || document.querySelector("[data-menu].aberto")) return;
    for (const etapa of etapas) {
      const distancia = etapa.getBoundingClientRect().top;
      const alvo = Math.round(scrollY + distancia);
      if (Math.abs(distancia) > 2 && Math.abs(distancia) < innerHeight * 0.2 && Math.abs(alvo - origem) > 2) {
        repouso = alvo;
        scrollTo({ top: alvo, behavior: calmo.matches ? "auto" : "smooth" });
        return;
      }
    }
  }
  addEventListener("scroll", () => {
    if (!rolando) { rolando = true; origem = repouso; }
    clearTimeout(espera);
    espera = setTimeout(assentar, 160);
  }, { passive: true });
}

// Print ampliado num <dialog>
function zoom() {
  const caixa = document.querySelector("[data-zoom]");
  if (!caixa || typeof caixa.showModal !== "function") return;
  const img = caixa.querySelector(".zoom__img");
  const legenda = caixa.querySelector(".zoom__legenda");
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-ampliar]");
    if (!link) return;
    e.preventDefault();
    const original = link.querySelector("img");
    img.src = link.href;
    img.alt = original ? original.alt : "";
    legenda.textContent = original ? original.alt : "";
    caixa.showModal();
  });
  caixa.addEventListener("click", (e) => { if (e.target === caixa) caixa.close(); });
}

preencherContatos();
cabecalho();
revelar();
waFlutuante();
zoom();
encaixe();
