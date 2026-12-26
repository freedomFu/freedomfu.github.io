(() => {
  "use strict";

  const index = document.querySelector("#journal-index");
  const tools = index.querySelector(".journal-tools");
  const search = tools.querySelector('[type="search"]');
  const fullText = tools.querySelector('[type="checkbox"]');
  const filters = [...tools.querySelectorAll("[data-topic]")];
  const status = index.querySelector('[role="status"]');
  const clear = index.querySelector(".journal-summary button");
  // Fold full-width ASCII without expanding punctuation and shifting snippet offsets.
  const normalize = text => text.replace(/[！-～]/g, char => char.normalize("NFKC")).toLowerCase();
  const articles = [...index.querySelectorAll(".journal-item")].map(item => ({
    item,
    url: item.querySelector("h2 a").getAttribute("href"),
    topics: [...item.querySelectorAll("[data-topic]")].map(link => link.dataset.topic),
    metadata: normalize(item.dataset.title + " " + item.textContent).replace(/\s+/g, ""),
    snippet: item.querySelector(".journal-excerpt[hidden]")
  }));

  const params = new URLSearchParams(location.search);
  let topic = params.get("topic") || "";
  if (!filters.some(button => button.dataset.topic === topic)) topic = "";
  search.value = params.get("q") || "";
  fullText.checked = params.get("body") === "1";
  let loaded = false;
  let loading = false;
  let failed = false;

  async function loadBodies() {
    loading = true;
    try {
      const response = await fetch(fullText.dataset.src);
      if (!response.ok) throw new Error(response.status);
      const bodies = await response.json();
      for (const article of articles) {
        article.body = bodies[article.url] || "";
        article.searchText = normalize(article.body);
      }
      loaded = true;
    } catch {
      failed = fullText.checked;
      fullText.checked = false;
    } finally {
      loading = false;
      render();
    }
  }

  function render() {
    const query = search.value.trim();
    const terms = query ? query.split(/\s+/).map(normalize) : [];
    const includeBody = fullText.checked && terms.length > 0;
    if (includeBody && !loaded && !loading) loadBodies();

    filters.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.topic === topic));
    });
    let count = 0;
    for (const { item, topics, metadata, snippet, body, searchText } of articles) {
      const missing = terms.filter(term => !metadata.includes(term));
      const matches = !missing.length || (includeBody && loaded && missing.every(term => searchText.includes(term)));
      item.hidden = !matches || (topic !== "" && !topics.includes(topic));
      snippet.hidden = item.hidden || !missing.length;
      if (!snippet.hidden) {
        const pos = searchText.indexOf(missing[0]);
        const start = Math.max(0, pos - 18);
        const end = pos + missing[0].length;
        const mark = document.createElement("mark");
        mark.textContent = body.slice(pos, end);
        snippet.replaceChildren(
          (start ? "…" : "") + body.slice(start, pos),
          mark,
          body.slice(end, end + 34) + (end + 34 < body.length ? "…" : "")
        );
      }
      if (!item.hidden) count++;
    }
    clear.hidden = !query && !topic && !fullText.checked;
    let message = count ? "共 " + count + " 篇" : "没有匹配的文章，请换个关键词或清除筛选。";
    if (includeBody && loading) message = "正在搜索正文…";
    if (failed) message += " 正文加载失败，请重新勾选重试。";
    status.textContent = message;

    const url = new URL(location.href);
    for (const [key, value] of Object.entries({ q: query, topic, body: fullText.checked ? "1" : "" })) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(null, "", url);
  }

  index.addEventListener("click", event => {
    const control = event.target.closest("[data-topic]");
    if (!control || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    topic = control.dataset.topic;
    render();
  });
  search.addEventListener("input", render);
  fullText.addEventListener("change", () => {
    failed = false;
    render();
  });
  clear.addEventListener("click", () => {
    search.value = "";
    fullText.checked = false;
    failed = false;
    topic = "";
    render();
    search.focus();
  });
  tools.hidden = false;
  render();
})();
