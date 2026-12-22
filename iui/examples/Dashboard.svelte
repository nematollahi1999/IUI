<script lang="ts">
  import { Avatar, AvatarFallback } from "$lib/components/ui/avatar"
  import { Badge } from "$lib/components/ui/badge"
  import { Button } from "$lib/components/ui/button"
  import { Card } from "$lib/components/ui/card"
  import { Checkbox } from "$lib/components/ui/checkbox"
  import { Icon } from "$lib/components/ui/icon"
  import { Input, InputGroup } from "$lib/components/ui/input"
  import { Meter } from "$lib/components/ui/meter"
  import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "$lib/components/ui/menu"
  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "$lib/components/ui/segmented-control"
  import { Switch } from "$lib/components/ui/switch"
  import { Table } from "$lib/components/ui/table"

  const en = { nav: ["Overview", "Servers", "Databases", "Team", "Billing"], title: "Servers", add: "Add server", search: "Search servers", range: ["Day", "Week", "Month"], stats: ["Requests", "Uptime", "Errors"], traffic: "Traffic", usage: "Usage", cpu: "CPU", mem: "Memory", disk: "Disk", auto: "Auto scaling", cols: ["Server", "Region", "Status", "Requests"], reg: ["Frankfurt", "Helsinki", "Tehran"], st: ["Online", "Degraded", "Offline"], more: "More actions", menu: ["Open logs", "Restart", "Terminate"], light: "Light", dark: "Dark" }
  const fa = { nav: ["نمای کلی", "سرورها", "پایگاه داده", "تیم", "صورتحساب"], title: "سرورها", add: "افزودن سرور", search: "جستجوی سرور", range: ["روز", "هفته", "ماه"], stats: ["درخواست‌ها", "آپتایم", "خطاها"], traffic: "ترافیک", usage: "مصرف", cpu: "پردازنده", mem: "حافظه", disk: "دیسک", auto: "مقیاس خودکار", cols: ["سرور", "منطقه", "وضعیت", "درخواست‌ها"], reg: ["فرانکفورت", "هلسینکی", "تهران"], st: ["آنلاین", "کند", "آفلاین"], more: "کارهای بیشتر", menu: ["مشاهده لاگ‌ها", "راه‌اندازی مجدد", "حذف سرور"], light: "روشن", dark: "تیره" }
  let lang = $state<string | null>("en")
  let theme = $state<string | null>(document.documentElement.dataset.theme ?? "light")
  const t = $derived(lang === "fa" ? fa : en)
  const num = $derived((n: number, o: Intl.NumberFormatOptions = {}) => n.toLocaleString(lang === "fa" ? "fa-IR" : "en-US", o))
  const icons = ["home", "server", "database", "users", "card"] as const
  const bars = [42, 55, 48, 61, 72, 66, 80, 58, 64, 77, 90, 84, 70, 62]
  const rows = [
    { n: "web-01", r: 0, s: 0, v: "success", q: 12480 },
    { n: "web-02", r: 1, s: 0, v: "success", q: 9310 },
    { n: "worker-01", r: 0, s: 1, v: "warning", q: 2204 },
    { n: "db-01", r: 2, s: 2, v: "danger", q: 0 },
  ] as const
</script>

<div class="db" data-theme={theme} dir={lang === "fa" ? "rtl" : "ltr"} lang={lang}>
  <nav aria-label="Main">
    <div class="brand">IUI</div>
    {#each t.nav as item, i (i)}
      <a href="#top" aria-current={i === 1 ? "page" : undefined} onclick={(e) => e.preventDefault()}><Icon name={icons[i]} />{item}</a>
    {/each}
  </nav>
  <main>
    <header>
      <h2>{t.title}</h2>
      <div class="tools">
        <SegmentedControl aria-label="Language" bind:value={lang}><SegmentedControlIndicator /><SegmentedControlItem value="en">EN</SegmentedControlItem><SegmentedControlItem value="fa">فا</SegmentedControlItem></SegmentedControl>
        <SegmentedControl aria-label="Theme" bind:value={theme}><SegmentedControlIndicator /><SegmentedControlItem value="light">{t.light}</SegmentedControlItem><SegmentedControlItem value="dark">{t.dark}</SegmentedControlItem></SegmentedControl>
        <Button variant="primary"><Icon name="plus" />{t.add}</Button>
        <Avatar><AvatarFallback>SM</AvatarFallback></Avatar>
      </div>
    </header>
    <div class="stats">
      {#each [[num(24_480), "success", "+", 8.2], [num(0.9998, { style: "percent", maximumFractionDigits: 2 }), "success", "+", 0.1], [num(31), "danger", "+", 12]] as const as [v, tone, sign, d], i (i)}
        <Card><span class="label">{t.stats[i]}</span><div class="stat"><strong>{v}</strong><Badge variant={tone}><Icon name="arrow-up" /><bdi>{num(d)}%</bdi></Badge></div></Card>
      {/each}
    </div>
    <div class="cols">
      <Card>
        <header><h3>{t.traffic}</h3>
          <SegmentedControl defaultValue="1" aria-label={t.traffic}><SegmentedControlIndicator />{#each t.range as r, i (i)}<SegmentedControlItem value={String(i)}>{r}</SegmentedControlItem>{/each}</SegmentedControl>
        </header>
        <div class="bars" role="img" aria-label={t.traffic}>{#each bars as b, i (i)}<i style:height="{b}%"></i>{/each}</div>
      </Card>
      <Card>
        <header><h3>{t.usage}</h3></header>
        <Meter label={t.cpu} value={34} locale={lang === "fa" ? "fa-IR" : "en-US"} /><Meter label={t.mem} value={78} tone="warning" locale={lang === "fa" ? "fa-IR" : "en-US"} /><Meter label={t.disk} value={94} tone="danger" locale={lang === "fa" ? "fa-IR" : "en-US"} />
        <label><Switch defaultChecked />{t.auto}</label>
      </Card>
    </div>
    <div class="find iui-field-row"><InputGroup><Icon name="search" /><Input placeholder={t.search} aria-label={t.search} /></InputGroup><Button variant="outline" aria-label="Filter"><Icon name="filter" /></Button></div>
    <Table>
      <thead><tr><th style="width:18px"><Checkbox aria-label="All" /></th>{#each t.cols as c, i (i)}<th data-numeric={i === 3 ? "" : undefined}>{c}</th>{/each}<th style="width:32px"></th></tr></thead>
      <tbody>
        {#each rows as r, i (r.n)}
          <tr><td><Checkbox aria-label={r.n} defaultChecked={i === 0} /></td><td><bdi style="font-weight:500">{r.n}</bdi></td><td>{t.reg[r.r]}</td><td><Badge variant={r.v}>{t.st[r.s]}</Badge></td><td data-numeric>{num(r.q)}</td>
            <td><Menu><MenuTrigger data-variant="ghost" data-size="sm" aria-label={t.more}><Icon name="more" /></MenuTrigger><MenuContent dir={lang === "fa" ? "rtl" : "ltr"}><MenuItem value="logs"><Icon name="activity" />{t.menu[0]}</MenuItem><MenuItem value="restart"><Icon name="server" />{t.menu[1]}</MenuItem><MenuSeparator /><MenuItem value="kill" destructive><Icon name="trash" />{t.menu[2]}</MenuItem></MenuContent></Menu></td></tr>
        {/each}
      </tbody>
    </Table>
  </main>
</div>

<style>
  .db { display: grid; grid-template-columns: 180px minmax(0, 1fr); margin: -20px; min-height: 760px; background: var(--color-bg-canvas); color: var(--color-text-default); }
  nav { display: flex; flex-direction: column; gap: 2px; padding: 16px 10px; border-inline-end: 1px solid var(--color-edge-surface-bottom); background: var(--color-bg-surface); }
  .brand { padding: 4px 10px 14px; font: 600 18px/24px var(--font-sans); }
  nav a { display: flex; align-items: center; gap: 10px; height: 32px; padding-inline: 10px; border-radius: var(--radius-row); color: var(--color-text-muted); text-decoration: none; }
  nav a:hover { background: var(--color-bg-subtle); }
  nav a[aria-current] { background: var(--color-bg-subtle); color: var(--color-text-default); font-weight: 500; }
  main { display: flex; flex-direction: column; gap: 16px; padding: 16px 20px 20px; min-width: 0; }
  main > header, .tools { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  main > header { justify-content: space-between; }
  h2 { margin: 0; font: 600 22px/28px var(--font-sans); }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .label { color: var(--color-text-muted); font: 500 13px/18px var(--font-sans); }
  .stat { display: flex; align-items: center; justify-content: space-between; margin-top: -6px; }
  .stat strong { font: 600 28px/34px var(--font-sans); letter-spacing: -0.02em; }
  .cols { display: grid; grid-template-columns: 1.7fr 1fr; gap: 16px; }
  .bars { display: flex; align-items: flex-end; gap: 6px; height: 132px; }
  .bars i { flex: 1; border: 1px solid transparent; border-radius: 5px; background: linear-gradient(var(--color-primary-fill-top), var(--color-primary-fill-bottom)) padding-box, linear-gradient(var(--color-primary-edge-top), var(--color-primary-edge-bottom)) border-box; }
  .find > :global(:first-child) { flex: 0 1 18rem; }
  @media (width < 700px) { .db { grid-template-columns: 1fr; } nav { display: none; } .stats, .cols { grid-template-columns: 1fr; } }
</style>
