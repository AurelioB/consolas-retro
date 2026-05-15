<script>
  import { base } from '$app/paths';
  import handhelds from '../data/handhelds.json';

  const money = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0
  });

  const totalValue = handhelds.reduce((sum, item) => sum + item.priceMxn, 0);
  const imageSrc = (src) => (src.startsWith('/') ? `${base}${src}` : src);
</script>

<svelte:head>
  <title>Handhelds retro en venta</title>
  <meta
    name="description"
    content="Catalogo personal de consolas retro portatiles en excelente estado"
  />
</svelte:head>

<main class="min-h-screen bg-paper text-ink">
  <section class="border-b border-ink/10 bg-panel">
    <div class="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:py-12">
      <div>
        <p class="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-arcade">
          Coleccion personal
        </p>
        <h1 class="max-w-4xl text-4xl font-black leading-none text-ink sm:text-5xl lg:text-6xl">
          Handhelds retro para volver a jugar como en los 90s y 2000s
        </h1>
        <p class="mt-5 max-w-2xl text-base leading-7 text-ink/75 sm:text-lg">
          Todas estan en excelente estado!
        </p>
      </div>

      <aside class="grid gap-3 rounded-lg border border-ink/10 bg-white/70 p-4 shadow-soft sm:grid-cols-3 lg:grid-cols-1">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">Disponibles</p>
          <p class="mt-1 text-3xl font-black">{handhelds.length}</p>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">Precios desde</p>
          <p class="mt-1 text-3xl font-black">{money.format(Math.min(...handhelds.map((item) => item.priceMxn)))}</p>
        </div>
      </aside>
    </div>
  </section>

  <section class="mx-auto max-w-7xl px-5 py-6 sm:px-8">
    <div class="flex flex-wrap gap-2">
      {#each handhelds as handheld}
        <a
          class="rounded-full border border-ink/15 bg-white px-3 py-2 text-sm font-semibold text-ink/70 transition hover:border-arcade hover:text-arcade"
          href={`#${handheld.id}`}
        >
          {handheld.name}
        </a>
      {/each}
    </div>
  </section>

  <section class="mx-auto grid max-w-7xl gap-5 px-5 pb-12 sm:px-8">
    {#each handhelds as handheld}
      <article
        id={handheld.id}
        class="grid overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft lg:grid-cols-[320px_1fr]"
      >
        <div class="flex min-h-[320px] flex-col justify-between bg-shell/60 p-5">
          <div class="overflow-hidden rounded-md border border-ink/10 bg-white">
            <img
              class="aspect-square h-full w-full object-cover"
              src={imageSrc(handheld.image.src)}
              alt={handheld.image.alt}
              loading="lazy"
            />
          </div>
          <div class="mt-4 flex items-center justify-between gap-3">
            <span class="rounded-full bg-arcade px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
              {handheld.tier}
            </span>
            <span class="text-sm font-semibold text-ink/65">{handheld.brand}</span>
          </div>
        </div>

        <div class="grid gap-6 p-5 sm:p-6">
          <header class="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
            <div>
              <p class="text-sm font-bold uppercase tracking-[0.14em] text-cartridge">{handheld.colorway}</p>
              <h2 class="mt-1 text-3xl font-black leading-tight text-ink">{handheld.name}</h2>
              <p class="mt-3 max-w-3xl text-sm leading-6 text-ink/70">{handheld.condition}</p>
            </div>
            <div class="rounded-md border border-ink/10 bg-panel px-4 py-3 text-right">
              <p class="text-xs font-bold uppercase tracking-[0.16em] text-ink/50">Precio</p>
              <p class="mt-1 text-3xl font-black text-ink">{money.format(handheld.priceMxn)}</p>
<!--              <p class="mt-1 text-xs text-ink/55">Piso rapido: {money.format(handheld.quickSaleFloorMxn)}</p>-->
            </div>
          </header>

          <p class="max-w-4xl text-base leading-7 text-ink/78">{handheld.capabilities}</p>

          <div class="grid gap-5 xl:grid-cols-[1fr_1fr]">
            <section>
              <h3 class="section-title">Highlights</h3>
              <ul class="mt-3 grid gap-2">
                {#each handheld.highlights as highlight}
                  <li class="flex gap-2 text-sm leading-6 text-ink/75">
                    <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-arcade"></span>
                    <span>{highlight}</span>
                  </li>
                {/each}
              </ul>
            </section>

            <section>
              <h3 class="section-title">Incluye</h3>
              <div class="mt-3 flex flex-wrap gap-2">
                {#each handheld.included as item}
                  <span class="rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-sm font-semibold text-ink/70">
                    {item}
                  </span>
                {/each}
              </div>
            </section>
          </div>

          <section>
            <h3 class="section-title">Juegos que pegan directo en la nostalgia</h3>
            <div class="mt-3 grid gap-3 md:grid-cols-3">
              {#each handheld.nostalgiaGames as game}
                <div class="rounded-md border border-ink/10 bg-panel p-3">
                  <p class="text-sm font-black text-ink">{game.title}</p>
                  <p class="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-pixel">{game.system}</p>
                  <p class="mt-2 text-sm leading-5 text-ink/68">{game.note}</p>
                </div>
              {/each}
            </div>
            <p class="mt-2 text-xs text-ink/50">
              Ejemplos de compatibilidad y estilo de juego.
            </p>
          </section>

          <div class="grid gap-5 xl:grid-cols-[1fr_auto] xl:items-end">
            <section>
              <h3 class="section-title">Specs clave</h3>
              <dl class="mt-3 grid gap-2 sm:grid-cols-2">
                {#each Object.entries(handheld.specs) as [label, value]}
                  <div class="rounded-md border border-ink/10 bg-white px-3 py-2">
                    <dt class="text-xs font-bold uppercase tracking-[0.12em] text-ink/45">{label}</dt>
                    <dd class="mt-1 text-sm font-semibold text-ink/75">{value}</dd>
                  </div>
                {/each}
              </dl>
            </section>

            <a
              class="inline-flex items-center justify-center rounded-md bg-ink px-4 py-3 text-sm font-bold text-white transition hover:bg-arcade"
              href={handheld.review.url}
              target="_blank"
              rel="noreferrer"
            >
              {handheld.review.label}
            </a>
          </div>
        </div>
      </article>
    {/each}
  </section>

  <section class="border-t border-ink/10 bg-ink text-white">
    <div class="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-sm font-bold uppercase tracking-[0.16em] text-white/55">Interesado?</p>
        <p class="mt-1 text-2xl font-black">Mandame mensaje y vemos cual te late.</p>
      </div>
      <p class="max-w-xl text-sm leading-6 text-white/65">
        Son consolas de mi coleccion personal, cuidadas y probadas. Las vendo para liberar espacio,
        no porque tengan fallas.
      </p>
    </div>
  </section>
</main>
