const pages = [
  { title: "O que é alimento perecível? Exemplos e como conservar", url: "/nutricao/o-que-e-alimento-perecivel/", },
  { title: "Como congelar banana da terra", url: "/nutricao/como-congelar-banana-da-terra/", },
  { title: "Como manter a água fresca no trabalho sem geladeira", url: "/saude/agua-fresca-no-trabalho-sem-geladeira/", },
  { title: "Como lavar a marmita no trabalho quando não há pia", url: "/saude/como-lavar-marmita-no-trabalho/" },
  { title: "Pode congelar ovo cozido? Veja o que muda", url: "/nutricao/pode-congelar-ovo-cozido/", },
  { title: "Como organizar a geladeira para evitar contaminação", url: '/nutricao/como-organizar-a-geladeira-para-evitar-contaminacao/' },
  { title: "Diagnóstico médico e de enfermagem: qual a diferença?", url: "/saude/diagnostico-medico-e-de-enfermagem/" },
  { title: "Como arrumar a mala para dormir bem em viagem", url: "/sono-e-descanso/como-arrumar-a-mala-para-dormir-bem-em-viagem/" },
  { title: "Como lavar as mãos antes de cozinhar", url: "/saude/como-lavar-as-maos-antes-de-cozinhar/" },
  { title: "Postura ao usar o computador: como ajustar cadeira e tela", url: "/saude/postura-ao-usar-o-computador/" },
  { title: "Como arrumar a mala para dormir bem em viagem", url: "/sono-e-descanso/como-arrumar-a-mala-para-dormir-bem-em-viagem/" },
  { title: "Observação clínica: o que é, para que serve e como é feita", url: "/saude/observacao-clinica-o-que-e/" },
  { title: "Hábitos para dormir melhor: 12 dicas para um sono mais profundo e reparador", url: "/sono-e-descanso/habitos-para-dormir-melhor/" },
  { title: "Convulsão e mioclonia: Qual a diferença?", url: "/saude/convulsao-e-mioclonia-qual-a-diferenca/" },
  { title: "Por que sonhamos? Sono REM, teorias e pesadelos", url: "/sono-e-descanso/por-que-sonhamos-sono-rem-pesadelos/" },
  { title: "Como tratar a água em casa para prevenir a cólera", url: "/saude/como-tratar-agua-em-casa-prevenir-colera/" },
  { title: "Como dormir rápido: hábitos que ajudam a pegar no sono", url: "/sono-e-descanso/como-dormir-rapido/" },
  { title: "Como dormir bem sem ar-condicionado nem ventilador", url: "/sono-e-descanso/como-dormir-bem-sem-ar-condicionado/" },
  { title: "Como criar um quarto confortável para dormir", url: '/sono-e-descanso/quarto-confortavel-para-dormir/' },
  { title: "Como congelar mandioca descascada corretamente", url: "/nutricao/como-congelar-mandioca-descascada/" },
  { title: "Como guardar lanche no trabalho sem geladeira", url: "/nutricao/como-guardar-lanche-trabalho-sem-geladeira/" },
  { title: "Água que ficou destampada durante a noite: pode beber?", url: "/saude/agua-destampada-durante-a-noite/", }
];

// =====================================================
function buildHref(url) {
  if (window.SITE_LOCALE && typeof window.SITE_LOCALE.buildHref === 'function') {
    return window.SITE_LOCALE.buildHref(url);
  }
  return url; // fallback caso locale.js não tenha carregado
}

// =====================================================
// ELEMENTOS
// =====================================================
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const mobileBtn = document.getElementById('mobile-search-button');
const mobileBar = document.getElementById('search-input-bar');
const mobileInput = document.getElementById('search-input-mobile-top');
const mobileResults = document.getElementById('search-results-mobile-top');

// =====================
// DESKTOP
// =====================
if (searchBtn && searchInput && searchResults) {
  searchBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    searchInput.classList.toggle('hidden');
    requestAnimationFrame(() => searchInput.focus());
  });

  searchInput.addEventListener('input', (e) => {
    doSearch(e.target.value, searchResults);
  });
}

// =====================
// MOBILE
// =====================
if (mobileBtn && mobileBar && mobileInput && mobileResults) {
  mobileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileBar.classList.toggle('hidden');
    requestAnimationFrame(() => mobileInput.focus());
  });

  mobileInput.addEventListener('input', (e) => {
    doSearch(e.target.value, mobileResults);
  });
}

// =====================
// NORMALIZAÇÃO (remove acentos, ignora maiúsc., colapsa espaços extra)
// =====================
function normalizeText(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

// =====================
// FRASES EM INGLÊS (traduzidas antes de dividir em palavras)
// =====================
const PHRASES_EN = {
  "blood pressure": "hipertensao pressao alta",
  "high blood pressure": "hipertensao pressao alta",
  "social media": "redes sociais",
  "menstrual cycle": "ciclo menstrual",
  "fertile period": "periodo fertil",
  "fertile window": "periodo fertil",
  "gestational age": "idade gestacional",
  "tooth decay": "carie dentaria",
  "labor pain": "trabalho de parto",
  "labour pain": "trabalho de parto",
  "muscle mass": "massa muscular hipertrofia",
  "kidney failure": "insuficiencia renal",
  "missed period": "atraso menstrual",
  "vaginal discharge": "corrimento",
  "sleep habits": "habitos para dormir",
  "mental health": "saude mental",
  "Chorela": "Cólera",
};

// =====================
// PALAVRAS EM INGLÊS (traduzidas palavra a palavra)
// =====================
const SYNONYMS_EN = {
  "pregnancy": "gravidez gestacao gestante",
  "pregnant": "gravidez gestante",
  "birth": "parto",
  "labor": "parto trabalho",
  "labour": "parto trabalho",
  "asthma": "asma",
  "yeast": "candidiase",
  "candidiasis": "candidiase",
  "cavity": "carie",
  "cavities": "carie",
  "tooth": "dentaria dentista bucal",
  "teeth": "dentaria bucal",
  "dentist": "dentista",
  "muscle": "muscular hipertrofia",
  "bodybuilding": "hipertrofia",
  "sinusitis": "sinusite",
  "bronchiolitis": "bronquiolite",
  "bronchitis": "bronquite",
  "tuberculosis": "tuberculose",
  "diabetes": "diabetes",
  "malaria": "malaria",
  "hypertension": "hipertensao",
  "stroke": "avc vascular cerebral",
  "anxiety": "ansiedade",
  "elderly": "idosos",
  "breastfeeding": "aleitamento amamentacao materno",
  "breastfeed": "aleitamento materno",
  "meningitis": "meningite",
  "pneumonia": "pneumonia",
  "dextrose": "dextrose",
  "period": "menstrual menstruacao periodo",
  "fertile": "fertil",
  "children": "criancas",
  "child": "crianca",
  "kidney": "renal",
  "cramps": "colicas",
  "discharge": "corrimento",
  "odor": "cheiro",
  "odour": "cheiro",
  "smell": "cheiro",
  "itching": "coceira",
  "itch": "coceira",
  "eggs": "ovo",
  "egg": "ovo",
  "paracetamol": "paracetamol",
  "acetaminophen": "paracetamol",
  "seizure": "convulsao",
  "myoclonus": "mioclonia",
  "cholesterol": "colesterol",
  "sleep": "dormir sono",
  "weight": "peso corporal",
  "bmi": "imc massa corporal",
  "respiratory": "respiratorias respiratorio",
  "diet": "dieta alimentacao",
  "nutrition": "nutricao",
  "dilution": "diluicao",
  "vaginal": "vaginal",
  "ebola": "ebola",
  "clinical": "clinica",
  "Vitamin": "vitamina"
};

// aplica as frases (multi-palavra) antes de dividir a query
function translatePhrases(nQuery) {
  let result = nQuery;
  for (const phrase in PHRASES_EN) {
    if (result.includes(phrase)) {
      result = result.split(phrase).join(phrase + ' ' + PHRASES_EN[phrase]);
    }
  }
  return result;
}

// =====================
// DISTÂNCIA DE EDIÇÃO (Levenshtein) - tolera erros de digitação
// =====================
function levenshtein(a, b) {
  const matrix = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      matrix[i][j] = a[i - 1] === b[j - 1]
        ? matrix[i - 1][j - 1]
        : 1 + Math.min(matrix[i - 1][j], matrix[i][j - 1], matrix[i - 1][j - 1]);
    }
  }
  return matrix[a.length][b.length];
}

function wordMatchesTitle(qw, nTitle, titleWords) {
  if (nTitle.includes(qw)) return 2; // match exato/substring

  const maxDist = qw.length <= 4 ? 1 : 2;
  for (const tw of titleWords) {
    if (levenshtein(qw, tw) <= maxDist) return 1; // match aproximado (erro de digitação)
  }

  const syn = SYNONYMS_EN[qw];
  if (syn) {
    const synWords = syn.split(' ');
    for (const sw of synWords) {
      if (nTitle.includes(sw)) return 2; // match via tradução EN->PT
    }
  }

  return 0;
}


// =====================
function doSearch(query, container) {
  let nQuery = normalizeText(query);

  if (!nQuery) {
    container.classList.add('hidden');
    return;
  }

  nQuery = translatePhrases(nQuery);
  const queryWords = [...new Set(nQuery.split(' ').filter(Boolean))];

  const scored = pages
    .filter(p => p.title)
    .map(p => {
      const nTitle = normalizeText(p.title);
      const titleWords = nTitle.split(' ');

      let score = 0;
      let allMatch = true;

      for (const qw of queryWords) {
        const wordScore = wordMatchesTitle(qw, nTitle, titleWords);
        if (wordScore === 0) {
          allMatch = false;
          break;
        }
        score += wordScore;
      }

      return allMatch ? { ...p, score } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  container.innerHTML = scored.length
    ? scored.map(r =>
      `<a href="${buildHref(r.url)}" class="block py-2 p-2 hover:text-blue-400">${r.title}</a>`
    ).join('')
    : `<div class="p-3 text-gray-500">Sem resultados, iremos atualizar</div>`;
  container.classList.remove('hidden');
}

// =====================
// FECHAR AO CLICAR FORA
// =====================
document.addEventListener('click', (e) => {
  if (searchResults && !searchResults.contains(e.target) && e.target !== searchInput && e.target !== searchBtn) {
    searchResults.classList.add('hidden');
  }
  if (mobileBar && !mobileBar.contains(e.target) && e.target !== mobileBtn) {
    mobileBar.classList.add('hidden');
  }
});

// =====================
// ESC FECHA TUDO
// =====================
document.addEventListener('keydown', (e) => {
  if (e.key === "Escape") {
    if (mobileBar) mobileBar.classList.add('hidden');
    if (searchResults) searchResults.classList.add('hidden');
    if (searchInput) searchInput.classList.add('hidden');
  }
});
// FIM JS

(function () {
  const LOCALE_PREFIXES = {
    'pt-br': '',
    'pt-pt': '',
    'pt': '',
  };
  const DEFAULT_LOCALE_PREFIX = '';

  function detectFromPath() {
    const m = window.location.pathname.match(/^\/(pt-br|pt-pt|pt)(\/|$)/i);
    return m ? LOCALE_PREFIXES[m[1].toLowerCase()] : null;
  }

  function detectFromBrowser() {
    const langs = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || 'pt'];

    for (const lang of langs) {
      const key = lang.toLowerCase();
      if (LOCALE_PREFIXES[key] !== undefined) return LOCALE_PREFIXES[key];
      const base = key.split('-')[0];
      if (LOCALE_PREFIXES[base] !== undefined) return LOCALE_PREFIXES[base];
    }
    return DEFAULT_LOCALE_PREFIX;
  }

  const fromPath = detectFromPath();
  const LOCALE_PREFIX = fromPath !== null ? fromPath : detectFromBrowser();

  function buildLocaleHref(url) {
    if (!url.startsWith('/')) return url;
    if (LOCALE_PREFIX && url.startsWith(LOCALE_PREFIX + '/')) return url;
    return LOCALE_PREFIX + url;
  }

  window.SITE_LOCALE = {
    prefix: LOCALE_PREFIX,
    buildHref: buildLocaleHref,
  };
})();