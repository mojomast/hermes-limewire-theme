// "Turbo Lime" shell: early-2000s P2P client look for Hermes Desktop.
import { THEMES_AREA } from '@hermes/plugin-sdk'
import { createShell } from './shared/runtime.js'

const id = 'shell-limewire'
const colors = {
  background: '#ffffff', foreground: '#13200b', card: '#ffffff', cardForeground: '#13200b',
  muted: '#e6f2d6', mutedForeground: '#3b4a30', popover: '#ffffff', popoverForeground: '#13200b',
  primary: '#5aa312', primaryForeground: '#ffffff', secondary: '#e3f4ce', secondaryForeground: '#13200b',
  accent: '#d6f5a8', accentForeground: '#13200b', midground: '#3d7a0a', midgroundForeground: '#ffffff',
  destructive: '#b00000', destructiveForeground: '#ffffff', border: '#9fbf7a', input: '#8fae6a',
  ring: '#326b06', composerRing: '#8fae6a', sidebarBackground: '#eef7e2', sidebarBorder: '#9fbf7a',
  userBubble: '#e8f8cf', userBubbleBorder: '#b6dc84'
}

function build(api) {
  const { make, button, actions } = api
  const elements = []
  const top = make(document.body, 'div', 'rt-chrome rt-top lw-top'); elements.push(top)

  const title = make(top, 'div', 'lw-title')
  make(title, 'span', 'lw-title-icon')
  make(title, 'span', 'lw-title-text', 'Turbo Lime PRO 4.0.0')
  const caps = make(title, 'span', 'lw-caps')
  const capDefault = { min: 'chats', max: 'rightSidebar', close: 'chats' }
  for (const [cls, label] of [['min', 'Minimize'], ['max', 'Maximize'], ['close', 'Close']]) {
    const cb = button(caps, 'lw-cap lw-cap-' + cls, '', () => api.runNamed(capDefault[cls]), { title: label })
    cb.tabIndex = -1
    api.control(cb, 'caption.' + cls, 'Title bar: ' + label, capDefault[cls])
  }

  const menubar = make(top, 'div', 'lw-menubar')
  menubar.setAttribute('role', 'menubar')
  const pops = []
  function closeMenus() { for (const p of pops) { p.pop.hidden = true; p.head.setAttribute('aria-expanded', 'false') } }
  function menu(label, items) {
    const wrap = make(menubar, 'div', 'rt-menu lw-menu')
    const head = button(wrap, 'lw-menu-head', label, () => {
      const open = pop.hidden; closeMenus()
      if (open) { pop.hidden = false; head.setAttribute('aria-expanded', 'true') }
    })
    head.setAttribute('aria-haspopup', 'menu'); head.setAttribute('aria-expanded', 'false'); head.dataset.rtHandler = 'menu'
    const pop = make(wrap, 'div', 'rt-menu-pop lw-menu-pop'); pop.hidden = true; pop.setAttribute('role', 'menu')
    for (const it of items) {
      if (it === '-') { make(pop, 'hr'); continue }
      button(pop, 'lw-menu-item', it[0], () => { closeMenus(); it[1]() }).setAttribute('role', 'menuitem')
    }
    pops.push({ pop, head })
  }
  menu('File', [['New chat', actions.newChat], ['Search chats', actions.searchChats], '-', ['Wallpaper…', () => api.openWallpaper()]])
  menu('View', [['Chats', actions.chats], ['Library', () => actions.nav('artifacts')], ['Routines', () => actions.nav('cron')], ['Inbox', () => actions.nav('inbox')]])
  menu('Tools', [['Settings', actions.settings], ['Connections', () => actions.nav('capabilities')], '-', ['Options…', () => api.openOptions('display')], ['Configure buttons…', () => api.openOptions('buttons')], ['Wallpaper…', () => api.openWallpaper()]])
  menu('Transfers', [['Agents', () => actions.nav('profiles')], ['Routines', () => actions.nav('cron')]])
  menu('Help', [['Hermes Market', () => actions.nav('market')], ['Notifications', () => actions.nav('notifications')]])
  api.listen(document, 'pointerdown', e => { if (!e.target.closest?.('.lw-menu')) closeMenus() }, true)
  api.listen(document, 'keydown', e => { if (e.key === 'Escape') closeMenus() }, true)

  // header strip with logo and big tabs
  const head = make(top, 'div', 'lw-head')
  const brand = button(head, 'lw-brand', '', actions.chats, { title: 'Chats' })
  api.control(brand, 'logo', 'Turbo Lime logo', 'chats')
  make(brand, 'span', 'lw-brand-lime')
  const word = make(brand, 'span', 'lw-brand-word')
  make(word, 'b', '', 'Turbo Lime')
  make(word, 'span', 'lw-brand-pro', ' PRO™4')
  const tabs = make(head, 'div', 'lw-tabs')
  tabs.setAttribute('role', 'tablist')
  const tabDefs = [
    ['search', 'Search', () => actions.searchChats(), () => false],
    ['monitor', 'Monitor', () => actions.nav('cron'), () => !!api.q('[data-overlay-surface]') && /routine/i.test(api.q('[data-overlay-surface] h1')?.textContent || '')],
    ['library', 'Library', () => actions.nav('artifacts'), () => /library/i.test(api.q('[data-overlay-surface] h1, [data-slot=workspace-page-layer] h1')?.textContent || '')]
  ]
  const tabDefault = { search: 'search', monitor: 'routines', library: 'library' }
  const tabButtons = tabDefs.map(([icon, label, act]) => {
    const b = button(tabs, 'lw-tab', '', act)
    b.dataset.icon = icon
    make(b, 'span', 'lw-tab-ico')
    make(b, 'span', 'lw-tab-label', label)
    b.setAttribute('role', 'tab')
    api.control(b, 'tab.' + icon, 'Tab: ' + label, tabDefault[icon])
    return b
  })

  // bottom connections status bar
  const bottom = make(document.body, 'div', 'rt-chrome rt-bottom lw-bottom'); elements.push(bottom)
  const conn = button(bottom, 'lw-status lw-status-conn', '', () => api.runNamed('connections'), { title: 'Connections' })
  api.control(conn, 'status.connection', 'Status bar: connection', 'connections')
  const bars = make(conn, 'span', 'lw-signal')
  for (let i = 0; i < 5; i++) make(bars, 'i')
  const connText = make(conn, 'span', '', 'Turbo-Charged Connection')
  const fw = button(bottom, 'lw-status lw-status-fw', '', () => api.runNamed('connections'), { title: 'Connections' })
  api.control(fw, 'status.gateway', 'Status bar: gateway', 'connections')
  make(fw, 'span', 'lw-fw-ico')
  const fwText = make(fw, 'span', '', '')
  const work = button(bottom, 'lw-status lw-status-work', '', () => api.runNamed('routines'), { title: 'Routines' })
  api.control(work, 'status.work', 'Status bar: agent work', 'routines')
  make(work, 'span', 'lw-work-ico')
  const workText = make(work, 'span', '', 'Agent idle')
  const prog = make(work, 'span', 'lw-progress')
  make(prog, 'span', 'lw-progress-fill')
  prog.setAttribute('role', 'progressbar'); prog.setAttribute('aria-label', 'Agent work')
  const chats = button(bottom, 'lw-status lw-status-chats', '', () => api.runNamed('chats'), { title: 'Chats' })
  api.control(chats, 'status.chats', 'Status bar: chat count', 'chats')

  function refresh() {
    const connected = api.isConnected()
    connText.textContent = connected ? 'Turbo-Charged Connection' : 'Not Connected'
    conn.classList.toggle('lw-off', !connected)
    fwText.textContent = connected ? 'Gateway: Connected' : 'Gateway: Offline'
    const run = api.isRunning()
    workText.textContent = run ? 'Agent working' : 'Agent idle'
    work.classList.toggle('lw-running', run)
    prog.toggleAttribute('data-indeterminate', run)
    if (run) prog.removeAttribute('aria-valuenow'); else prog.setAttribute('aria-valuenow', '0')
    const n = api.sessionRows().length
    chats.textContent = 'Chats: ' + n
    tabButtons.forEach((b, i) => b.setAttribute('aria-selected', String(tabDefs[i][3]())))
  }
  refresh()
  return { elements, refresh }
}

export default createShell({
  id, THEMES_AREA, label: 'Turbo Lime PRO',
  description: 'Early-2000s file-sharing client look: green chrome, Search/Monitor/Library tabs, lime sidebar and a connections status bar.',
  colors, fontSans: '"Liberation Sans", Arial, sans-serif', fontMono: '"Liberation Mono", monospace',
  css: '/*theme*/', build,
  wallpaperTitle: 'Turbo Lime Wallpaper', soundLabel: 'interface sounds',
  walls: [{ id: 'lime', label: 'Lime waves (kit)' }, { id: 'silver', label: 'Silver' }, { id: 'white', label: 'Plain white' }],
  optionsTitle: 'Turbo Lime Options', displayLabel: 'Display',
  schemes: [{ id: 'default', label: 'Lime green' }, { id: 'blue', label: 'Blue' }, { id: 'orange', label: 'Orange' }, { id: 'graphite', label: 'Graphite' }],
  fonts: [{ id: 'default', label: 'Tahoma / sans serif' }, { id: 'serif', label: 'Serif' }, { id: 'mono', label: 'Monospace' }],
  decorations: [{ id: 'logo', label: 'logo header' }, { id: 'signal', label: 'signal bars' }, { id: 'progress', label: 'progress bar' }]
})
