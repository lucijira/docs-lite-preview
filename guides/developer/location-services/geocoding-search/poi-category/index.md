# Geocoding Points of interest (POI) Category

> List of POIs categories definitions.

<p>Category values may change in the near future.</p>
<p>Type: <code class="language-plain">string</code>.</p>

List of POIs categories definitions.

<ul id="pois-categories-list" class="inline-list"></ul>

<script type="module">
  import JSON5 from 'https://unpkg.com/json5@2/dist/index.min.mjs';

  (async () => {
    const response = await fetch((window.DOCS_BASE || '') + '/cloud/api/geocoding/definitions.json5');
    const text = await response.text();
    const data = JSON5.parse(text);
    const {refs,definitions} = data;
    const categories = new Set();
    readDefs(definitions, categories, refs);
    const list = [...categories].map((c) => c.replaceAll("_", " "));
    const sortedCategories = list.sort();
    document.getElementById('pois-categories-list').innerHTML = createObjectList(sortedCategories).join("");
  })()

  function readDefs(definitions, categories, refs) {
    for (const [, defs] of Object.entries(definitions)) {
      readDefMap(defs, categories, refs);
    }
  }

  function readDefMap(defs, categories, refs) {
    for (const [value, def] of Object.entries(defs)) {
      if (def.__names) {
        for (const name of def.__names) {
          categories.add(name);
        }
      } else if (!def.__stub) {
        categories.add(value);
      }

      if (def.__sub) {
        readDefs(def.__sub, categories, refs);
      }

      if (def.__refs) {
        for (const ref of def.__refs) {
          readDefMap(refs[ref], categories, refs);
        }
      }
    }
  }

  function createObjectList(list) {
    const htmlList = list.map(item => `<li><code class="language-plain">${item}</code></li>`);
    return htmlList;
  }
</script>
