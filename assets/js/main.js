(function () {
  'use strict';

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  // ---------- Theme ----------
  var root = document.documentElement;
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var isDark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var next = isDark ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('theme', next);
  });

  // ---------- i18n ----------
  var ES = {
    'nav.about': 'Sobre mí',
    'nav.forecast': 'Meteorología',
    'nav.stack': 'Stack',
    'fc.title': 'El pronóstico WRF de hoy',
    'wx.title': 'Pronóstico del tiempo',
    'wx.lead': 'Donde la ingeniería de datos se encuentra con la meteorología: de los datos de un modelo global a un pronóstico que cualquiera puede explorar.',
    'wx.code': 'Ver código ↗',
    'wx.1.tag': 'Operativo',
    'wx.1.t': 'Pronóstico WRF diario',
    'wx.1.d': 'GFS 0.25° → WPS → WRF (15 km, 48 h) → mapa interactivo. Se compila una vez, queda en caché y corre todos los días en runners gratuitos de GitHub Actions.',
    'wx.2.tag': 'Investigación',
    'wx.2.t': 'Deep learning + asimilación de datos',
    'wx.2.d': 'CNNs que pronostican temperatura del aire y viento sobre el Reanálisis II de NCEP/NCAR, ajustadas con Optuna y combinadas con un Filtro de Kalman por Ensambles (EnKF).',
    'wx.3.tag': 'Ingeniería de datos',
    'wx.3.t': 'Datos meteorológicos a escala',
    'wx.3.d': 'Datos GRIB2 del FNL de NCAR ingeridos en Delta Lake y visualizados como un globo 3D con H3 y PyDeck, además de simulaciones WRF de episodios de El Niño sobre el Caribe.',
    'fc.desc': 'Pronóstico a 48 horas para el Caribe colombiano, corrido todos los días con el modelo WRF (15 km) sobre datos GFS 0.25°, automatizado con GitHub Actions. Experimental: no es un pronóstico oficial.',
    'fc.open': 'Ver en pantalla completa ↗',
    'fc.empty': 'El primer pronóstico se está generando. Vuelve pronto.',
    'nav.work': 'Proyectos',
    'nav.contact': 'Contacto',
    'hero.hello': 'Hola, soy',
    'hero.role': 'Ingeniero de Datos · Ingeniero de Sistemas · MSc en Ingeniería de Sistemas y Computación',
    'hero.email': 'Escríbeme',
    'hero.based': 'Desde Colombia',
    'hero.wx': 'Modelación del tiempo · WRF',
    'hero.open': 'Abierto a oportunidades internacionales',
    'about.title': 'Sobre mí',
    'about.p1': 'Soy Ingeniero de Datos en <strong>Efigas Gas Natural</strong>, donde lidero la migración de un Data Warehouse empresarial de Azure Synapse a un Lakehouse en Databricks.',
    'about.p2': 'Diseño pipelines ETL/ELT en PySpark para datos operativos de alto volumen y me importan mucho la calidad, la trazabilidad y la observabilidad de los datos. También soy docente de Compiladores, Programación Orientada a Objetos y Estructuras de Datos.',
    'about.p3': 'Mi otra pasión es la atmósfera: aplico la misma ingeniería al pronóstico del tiempo — modelos de deep learning con asimilación de datos, pipelines de datos meteorológicos y un pronóstico WRF para el Caribe colombiano que corre solo todos los días.',
    'about.loves': 'Me gusta: código limpio · pipelines reproducibles · buena documentación.',
    'focus.title': 'En qué estoy',
    'focus.1': 'Migración de un DWH empresarial (Azure Synapse → Databricks Lakehouse)',
    'focus.2': 'Diseño de pipelines ETL/ELT en PySpark para datos operativos de alto volumen',
    'focus.3': 'Calidad de datos, trazabilidad y observabilidad de pipelines',
    'focus.4': 'Modelación regional del tiempo con WRF sobre el Caribe colombiano',
    'learning.title': 'Aprendiendo',
    'stack.title': 'Stack tecnológico',
    'stack.lang': 'Lenguajes',
    'stack.cloud': 'Nube e infraestructura',
    'stack.db': 'Bases de datos',
    'stack.wx': 'Tiempo y clima',
    'stack.ml': 'ML y visualización',
    'certs.title': 'Certificaciones',
    'repos.title': 'Proyectos open source',
    'repos.wrf': 'Pronóstico WRF diario para el Caribe colombiano, automatizado con GitHub Actions.',
    'repos.nifi': 'Apache NiFi en contenedores.',
    'repos.dbx': 'Infraestructura como código para Databricks.',
    'repos.gha': 'GitHub Actions con contenedores Docker.',
    'repos.tyba': 'Prueba técnica de ingeniería de datos.',
    'repos.wx': 'Pronóstico con CNN + asimilación de datos sobre Reanalysis II.',
    'repos.all': 'Todos los repositorios ↗',
    'quote': '“Construye pipelines en los que confiarías para leer tu propia nómina.”',
    'contact.p': '¿Quieres hablar de plataformas de datos, migraciones a Lakehouse o de una oportunidad? Me encantará saber de ti.',
    'footer': 'Publicado en GitHub Pages'
  };

  var TYPED = {
    en: ['Building reliable data pipelines at scale', 'PySpark · Databricks · Lakehouse · Azure', 'Turning raw data into trustworthy insights'],
    es: ['Construyendo pipelines de datos confiables a escala', 'PySpark · Databricks · Lakehouse · Azure', 'Convirtiendo datos crudos en información confiable']
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  var EN = {};
  nodes.forEach(function (n) { EN[n.dataset.i18n] = n.innerHTML; });

  var langBtn = document.getElementById('lang-toggle');
  // English by default; a language the visitor chose before wins.
  var lang = store.get('lang') || 'en';

  function applyLang(l) {
    lang = l;
    var dict = l === 'es' ? ES : EN;
    nodes.forEach(function (n) {
      var v = dict[n.dataset.i18n];
      if (v != null) n.innerHTML = v;
    });
    root.lang = l;
    langBtn.textContent = l === 'es' ? 'EN' : 'ES';
    restartTyping();
  }

  langBtn.addEventListener('click', function () {
    var next = lang === 'es' ? 'en' : 'es';
    store.set('lang', next);
    applyLang(next);
  });

  // ---------- Typing effect ----------
  var typedEl = document.getElementById('typed');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer = null;

  function restartTyping() {
    clearTimeout(timer);
    var lines = TYPED[lang];
    if (reduce) { typedEl.textContent = lines[0]; return; }
    var li = 0, ci = 0, deleting = false;
    (function tick() {
      var line = lines[li];
      ci += deleting ? -1 : 1;
      typedEl.textContent = line.slice(0, ci);
      var delay = deleting ? 28 : 55;
      if (!deleting && ci === line.length) { deleting = true; delay = 1800; }
      else if (deleting && ci === 0) { deleting = false; li = (li + 1) % lines.length; delay = 400; }
      timer = setTimeout(tick, delay);
    })();
  }

  // ---------- WRF forecast (published by the sdariza/WRF repo) ----------
  // Only embed the map once it exists; until then a placeholder is shown.
  // The map is loaded lazily when the section gets close to the screen.
  var FORECAST_URL = 'https://sdariza.github.io/WRF/pronostico/';
  // The map plays by itself (in a loop) while it is on screen and pauses when the
  // visitor scrolls away. If the visitor pauses it, it stays paused.
  var frameBox = document.getElementById('forecast-frame');
  var iframe = null, mapVisible = false;
  function tellMap() {
    if (!iframe || !iframe.contentWindow) return;
    try { iframe.contentWindow.postMessage({ wrf: mapVisible ? 'play' : 'pause' }, location.origin); } catch (e) {}
  }
  function loadForecast() {
    fetch(FORECAST_URL, { method: 'HEAD', cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) return;
        iframe = document.createElement('iframe');
        iframe.src = FORECAST_URL + '?autoplay=1';
        iframe.title = 'WRF forecast map';
        iframe.addEventListener('load', tellMap);
        frameBox.innerHTML = '';
        frameBox.appendChild(iframe);
      })
      .catch(function () { /* keep the placeholder */ });
  }
  if ('IntersectionObserver' in window) {
    // Load a bit before it scrolls into view...
    var loader = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { loader.disconnect(); loadForecast(); }
    }, { rootMargin: '400px' });
    loader.observe(frameBox);
    // ...but only play while at least a third of the map is visible.
    new IntersectionObserver(function (entries) {
      mapVisible = entries[0].isIntersecting;
      tellMap();
    }, { threshold: 0.35 }).observe(frameBox);
  } else {
    mapVisible = true;
    loadForecast();
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  applyLang(lang);
})();
