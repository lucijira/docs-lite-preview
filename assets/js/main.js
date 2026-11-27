// Small progressive enhancements. The site works without this file.
(() => {
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]

  // Theme toggle (initial theme is set inline in <head> to avoid a flash)
  $('.theme-btn')?.addEventListener('click', () => {
    const root = document.documentElement
    const current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const next = current === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch {}
  })

  // Mobile navigation drawer
  const sidebar = $('#sidebar')
  const backdrop = $('.sidebar-backdrop')
  const menuBtn = $('.menu-btn')
  const setNav = (open) => {
    sidebar.classList.toggle('is-open', open)
    backdrop.hidden = !open
    menuBtn.setAttribute('aria-expanded', String(open))
  }
  menuBtn?.addEventListener('click', () => setNav(!sidebar.classList.contains('is-open')))
  backdrop?.addEventListener('click', () => setNav(false))

  // Keep the current page visible in the sidebar
  const current = $('.sidebar .is-current')
  if (current) {
    const r = current.getBoundingClientRect()
    if (r.top < 80 || r.bottom > innerHeight - 40) current.scrollIntoView({ block: 'center' })
  }
  // Clicking the chevron toggles; clicking the label of a group without a page also toggles
  $$('.sidebar summary .nav-link').forEach((a) => a.addEventListener('click', (e) => e.stopPropagation()))

  // Copy buttons on code blocks
  $$('pre.code').forEach((pre) => {
    const btn = document.createElement('button')
    btn.className = 'copy-btn'
    btn.type = 'button'
    btn.textContent = 'Copy'
    btn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(pre.querySelector('code').innerText)
      btn.textContent = 'Copied'
      setTimeout(() => (btn.textContent = 'Copy'), 1500)
    })
    pre.append(btn)
  })

  // Copy page as Markdown
  $('[data-copy-page]')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget
    const res = await fetch(btn.dataset.copyPage)
    await navigator.clipboard.writeText(await res.text())
    const label = btn.textContent
    btn.textContent = 'Copied'
    setTimeout(() => (btn.textContent = label), 1500)
  })

  // Heading anchor links
  $$('.content h2[id], .content h3[id]').forEach((h) => {
    const a = document.createElement('a')
    a.className = 'anchor'
    a.href = '#' + h.id
    a.textContent = '#'
    a.setAttribute('aria-label', 'Link to this section')
    h.append(a)
  })

  // TOC: highlight the section in view
  const tocLinks = $$('.toc a')
  if (tocLinks.length) {
    const map = new Map(tocLinks.map((a) => [decodeURIComponent(a.hash.slice(1)), a]))
    const heads = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean)
    const update = () => {
      let active = heads[0]
      for (const h of heads) if (h.getBoundingClientRect().top < 120) active = h
      tocLinks.forEach((a) => a.classList.remove('is-active'))
      map.get(active?.id)?.classList.add('is-active')
    }
    addEventListener('scroll', update, { passive: true })
    update()
  }

  // Image lightbox (only for images in text, not cards)
  const lightbox = $('.lightbox')
  $$('.content img:not(.card-img)').forEach((img) => img.addEventListener('click', () => {
    if (img.closest('a')) return
    lightbox.querySelector('img').src = img.currentSrc || img.src
    lightbox.querySelector('img').alt = img.alt
    lightbox.showModal()
  }))
  lightbox?.addEventListener('click', () => lightbox.close())

  // Search (Pagefind, loaded on first use)
  const dialog = $('.search-dialog')
  let loaded = false
  async function openSearch() {
    dialog.showModal()
    if (!loaded) {
      loaded = true
      const css = document.createElement('link')
      css.rel = 'stylesheet'
      css.href = (window.DOCS_BASE || '') + '/_pagefind/pagefind-ui.css'
      document.head.append(css)
      const s = document.createElement('script')
      s.src = (window.DOCS_BASE || '') + '/_pagefind/pagefind-ui.js'
      s.onload = () => {
        new PagefindUI({ element: '#search', baseUrl: (window.DOCS_BASE || '') + '/', showSubResults: true, showImages: false, autofocus: true, resetStyles: false })
        $('#search input')?.focus()
      }
      s.onerror = () => { $('#search').textContent = 'Search index not built. Run `npm run build`.' }
      document.head.append(s)
    } else {
      $('#search input')?.focus()
    }
  }
  $$('[data-search-open]').forEach((b) => b.addEventListener('click', openSearch))
  addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch() }
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch() }
  })
  dialog?.addEventListener('click', (e) => { if (e.target === dialog) dialog.close() })
})()
