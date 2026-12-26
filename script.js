// Adicione, remova ou edite seus atalhos nesta lista.
const sites = [
  {
    name: "Google",
    url: "https://www.google.com",
    description: "Pesquise qualquer coisa na web.",
    category: "Busca",
    initials: "G",
    color: "#4285f4",
    background: "#eaf1ff",
    isFundraiser: true,

  },
  {
    name: "YouTube",
    url: "https://www.youtube.com",
    description: "Vídeos, música e muito mais.",
    category: "Entretenimento",
    initials: "▶",
    color: "#e53935",
    background: "#fff0ef",
    isFundraiser: true,

  },
  {
    name: "GitHub",
    url: "https://github.com",
    description: "Projetos e comunidades de código.",
    category: "Trabalho",
    initials: "GH",
    color: "#30383f",
    background: "#edf0f2",
    isFundraiser: true,

  },
  {
    name: "Wikipedia",
    url: "https://www.wikipedia.org",
    description: "Conhecimento livre e aberto.",
    category: "Aprendizado",
    initials: "W",
    color: "#52616b",
    background: "#edf1f3",
    isFundraiser: true,

  },
  {
    name: "Spotify",
    url: "https://open.spotify.com",
    description: "Encontre sua próxima música favorita.",
    category: "Entretenimento",
    initials: "S",
    color: "#16874b",
    background: "#e8f6ed",    
    isFundraiser: true,

  },
  {
    name: "Gmail",
    url: "https://mail.google.com",
    description: "Seus e-mails em um só lugar.",
    category: "Trabalho",
    initials: "M",
    color: "#d84a3a",
    background: "#fff0ed",
    isFundraiser: true,
  },
  {
    name: "Samuel/Vaquinha",
    url:"https://samuelferreira242010-gif.github.io/vaquinha/",
    description: "Ajude a construir um futuro melhor.",
    category: "Vaquinha",
    initials: "./financiamento-colaborativo.png",
    color: "#d84a3a",
    background: "#fff0ed",
    isFundraiser: true,
  },
  {
    name: "Olivia/Vaquinha",
    url:"https://samuelferreira242010-gif.github.io/vaquinha2/",
    description: "Ajude a ter uma recuperação.",
    category: "Vaquinha",
    initials: "./financiamento-colaborativo.png",
    color: "#d84a3a",
    background: "#fff0ed",
    isFundraiser: true,
  },  
  {
      name: "Arrecadação para Adolescente",
      url:"https://samuelferreira242010-gif.github.io/arrecada-o/",
      description: "Ajude nesta arrecadação.",
      category: "Vaquinha",
      initials: "./financiamento-colaborativo.png",
      color: "#d84a3a",
      background: "#fff0ed",
      isFundraiser: true,
    },
    {
      name: "Meli",
      url: "https://samuelferreira242010-gif.github.io/loja_redi/",
      description: "Compre produtos com desconto.",
      category: "Compras",
      initials: "./carrinho.png",
      color: "#32845e",
      background: "#ffffff",
      isFundraiser: false,
    },
    {
      name: "ZW_Store",
      url: "https://macedosamuel-creator.github.io/ZwStore/",
      description: "Compre produtos com desconto.",
      category: "Compras",
      initials: "./Sacola.jpg.jpeg",
      color: "#000000",
      background: "#000000",
      isFundraiser: false,
    },
];

const searchInput = document.querySelector("#site-search");
const siteGrid = document.querySelector("#site-grid");
const categoryFilters = document.querySelector("#category-filters");
const siteCount = document.querySelector("#site-count");
const emptyState = document.querySelector("#empty-state");
const fundraiserButton = document.querySelector("#fundraiser-button");

const validSites = sites.filter((site) => {
  try {
    const url = new URL(site.url);
    if (url.protocol === "http:" || url.protocol === "https:") return true;
  } catch {
    // The invalid entry is reported below instead of generating a broken link.
  }

  console.error(`Atalho ignorado: URL inválida para "${site.name}".`);
  return false;
});

const fundraiserSites = validSites.filter((site) => site.category === "Vaquinha");
if (fundraiserSites.length > 0) {
  fundraiserButton.hidden = false;
}

let selectedCategory = "Todos";

function createFilterButton(category) {
  const button = document.createElement("button");
  button.className = "filter-button";
  button.type = "button";
  button.textContent = category;
  button.setAttribute("aria-pressed", String(category === selectedCategory));
  button.addEventListener("click", () => {
    selectedCategory = category;
    renderFilters();
    renderSites();
  });
  return button;
}

function renderFilters() {
  categoryFilters.replaceChildren();
  const categories = ["Todos", ...new Set(validSites.map((site) => site.category || "Geral"))];
  categories.forEach((category) => categoryFilters.append(createFilterButton(category)));
}

function createSiteCard(site) {
  const link = document.createElement("a");
  link.className = "site-card";
  link.href = site.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `Abrir ${site.name} em uma nova aba`);

  const top = document.createElement("div");
  top.className = "card-top";

  const icon = document.createElement("span");
  icon.className = "site-icon";
  icon.style.setProperty("--icon-color", site.color || "#32845e");
  icon.style.setProperty("--icon-bg", site.background || "#eaf3ec");

  const imagePath = site.initials;
  if (typeof imagePath === "string" && /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#].*)?$/i.test(imagePath)) {
    const image = document.createElement("img");
    image.className = "site-icon-image";
    if (/carrinho\.png(?:[?#].*)?$/i.test(imagePath)) {
      image.classList.add("cart-icon-image");
    }
    image.src = imagePath;
    image.alt = "";
    image.addEventListener("error", () => {
      console.error(`Não foi possível carregar o ícone "${imagePath}" para "${site.name}".`);
      image.replaceWith(document.createTextNode(site.name.slice(0, 2).toUpperCase()));
    }, { once: true });
    icon.append(image);
  } else {
    icon.textContent = site.initials || site.name.slice(0, 2).toUpperCase();
  }

  const externalIcon = document.createElement("span");
  externalIcon.className = "external-icon";
  externalIcon.setAttribute("aria-hidden", "true");
  externalIcon.textContent = "↗";
  top.append(icon, externalIcon);

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";

  const text = document.createElement("div");
  text.style.minWidth = "0";

  const name = document.createElement("div");
  name.className = "site-name";
  name.textContent = site.name;

  const description = document.createElement("p");
  description.className = "site-description";
  description.textContent = site.description || new URL(site.url).hostname;
  text.append(name, description);

  const category = document.createElement("span");
  category.className = "site-category";
  category.textContent = site.category || "Geral";
  bottom.append(text, category);

  link.append(top, bottom);
  return link;
}

function renderSites() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const filteredSites = validSites.filter((site) => {
    const category = site.category || "Geral";
    const matchesCategory = selectedCategory === "Todos" || category === selectedCategory;
    const searchableText = `${site.name} ${site.description || ""} ${category}`.toLocaleLowerCase("pt-BR");
    return matchesCategory && searchableText.includes(query);
  });

  siteGrid.replaceChildren(...filteredSites.map(createSiteCard));
  siteCount.textContent = String(filteredSites.length);
  emptyState.hidden = filteredSites.length > 0;
  siteGrid.hidden = filteredSites.length === 0;
}

searchInput.addEventListener("input", renderSites);
fundraiserButton.addEventListener("click", (event) => {
  event.preventDefault();
  selectedCategory = "Vaquinha";
  searchInput.value = "";
  renderFilters();
  renderSites();
  document.querySelector("#links-title").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderFilters();
renderSites();