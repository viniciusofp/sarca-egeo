import { motion } from 'motion/react';

const ease = [0.16, 1, 0.3, 1] as const;

type Kind = 'filme' | 'foto' | 'camarim' | 'geral';

type Item = { time: string; kind: Kind; label: string; text: string };
type Block = { title: string; subtitle?: string; items: Item[] };

const durations = [
  { value: '45', unit: 'min', label: 'Vídeo' },
  { value: '30', unit: 'min', label: 'Foto' },
  { value: '40', unit: 'min', label: 'Camarim (mínimo)' },
  { value: '5', unit: 'min', label: 'Ajuste' }
];

const blocks: Block[] = [
  {
    title: 'Início da diária',
    items: [
      {
        time: '08:00–08:30',
        kind: 'geral',
        label: 'Geral',
        text: 'Café da manhã'
      },
      {
        time: '08:30–09:10',
        kind: 'camarim',
        label: 'Camarim',
        text: 'Personagem 01 e ajuste de câmera'
      }
    ]
  },
  {
    title: 'Manhã',
    subtitle: 'Personagens 01, 02 e 03',
    items: [
      {
        time: '09:10–09:55',
        kind: 'filme',
        label: 'Set de filme',
        text: 'Personagem 01'
      },
      {
        time: '09:15–09:55',
        kind: 'camarim',
        label: 'Camarim',
        text: 'Personagem 02'
      },
      {
        time: '09:55–10:25',
        kind: 'foto',
        label: 'Set de foto',
        text: 'Personagem 01'
      },
      {
        time: '10:00–10:45',
        kind: 'filme',
        label: 'Set de filme',
        text: 'Personagem 02'
      },
      {
        time: '10:00–10:40',
        kind: 'camarim',
        label: 'Camarim',
        text: 'Personagem 03'
      },
      {
        time: '10:50–11:20',
        kind: 'foto',
        label: 'Set de foto',
        text: 'Personagem 02'
      },
      {
        time: '10:50–11:35',
        kind: 'filme',
        label: 'Set de filme',
        text: 'Personagem 03'
      },
      {
        time: '11:40–12:10',
        kind: 'foto',
        label: 'Set de foto',
        text: 'Personagem 03'
      }
    ]
  },
  {
    title: 'Almoço',
    items: [
      {
        time: '12:05–12:45',
        kind: 'camarim',
        label: 'Camarim',
        text: 'Personagem 04'
      },
      {
        time: '13:00–14:00',
        kind: 'geral',
        label: 'Geral',
        text: 'Almoço (1 hora)'
      }
    ]
  },
  {
    title: 'Tarde',
    subtitle: 'Personagens 04, 05 e 06',
    items: [
      {
        time: '14:00–14:45',
        kind: 'filme',
        label: 'Set de filme',
        text: 'Personagem 04'
      },
      {
        time: '14:05–14:45',
        kind: 'camarim',
        label: 'Camarim',
        text: 'Personagem 05'
      },
      {
        time: '14:45–15:15',
        kind: 'foto',
        label: 'Set de foto',
        text: 'Personagem 04'
      },
      {
        time: '14:50–15:35',
        kind: 'filme',
        label: 'Set de filme',
        text: 'Personagem 05'
      },
      {
        time: '14:55–15:35',
        kind: 'camarim',
        label: 'Camarim',
        text: 'Personagem 06'
      },
      {
        time: '15:40–16:25',
        kind: 'filme',
        label: 'Set de filme',
        text: 'Personagem 06'
      },
      {
        time: '15:40–16:10',
        kind: 'foto',
        label: 'Set de foto',
        text: 'Personagem 05'
      },
      {
        time: '16:30–17:00',
        kind: 'foto',
        label: 'Set de foto',
        text: 'Personagem 06'
      }
    ]
  }
];

const dot: Record<Kind, string> = {
  filme: 'bg-sky',
  foto: 'bg-sun',
  camarim: 'bg-ink/30',
  geral: 'bg-ink'
};

const legend: { kind: Kind; label: string }[] = [
  { kind: 'filme', label: 'Filme' },
  { kind: 'foto', label: 'Foto' },
  { kind: 'camarim', label: 'Camarim' }
];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, ease }
};

export default function Scene4() {
  return (
    <section className="relative bg-paper px-[6vw] py-[14vh] text-ink">
      {/* Linha superior + rótulo */}
      <div className="mb-[8vh]">
        <div className="h-px bg-ink/30" />
        <p className="mt-4 flex justify-between text-xs font-semibold uppercase tracking-[0.3em] text-ink/60">
          <span>04</span>
          <span>Produção</span>
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-12 md:gap-x-10">
        {/* Coluna esquerda: título + durações (fixa no desktop) */}
        <div className="md:col-span-4">
          <div className="md:sticky md:top-[10vh]">
            <h2 className="font-display text-5xl font-extrabold uppercase leading-none">
              Desenho de diária
            </h2>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-sky">
              6 personagens
            </p>

            <dl className="mt-10 grid grid-cols-2 border-t border-ink/20">
              {durations.map((d) => (
                <div
                  key={d.label}
                  className="border-b border-ink/20 py-5 pr-4 [&:nth-child(even)]:border-l [&:nth-child(even)]:pl-5"
                >
                  <dd className="text-xl font-display font-bold leading-none">
                    {d.value}
                    <span className="ml-1 text-base font-bold">{d.unit}</span>
                  </dd>
                  <dt className="mt-2 text-[0.65rem] uppercase tracking-[0.2em] text-ink/70">
                    {d.label}
                  </dt>
                </div>
              ))}
            </dl>

            <ul className="mt-6 hidden gap-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink/70 md:flex">
              {legend.map((l) => (
                <li key={l.kind} className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${dot[l.kind]}`} />
                  {l.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Coluna direita: agenda */}
        <div className="space-y-12 md:col-span-8">
          {blocks.map((block) => (
            <motion.div key={block.title} {...fade}>
              <div className="flex items-baseline justify-between border-b border-ink pb-3">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.2em]">
                  {block.title}
                </h3>
                {block.subtitle && (
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">
                    {block.subtitle}
                  </span>
                )}
              </div>

              <ul>
                {block.items.map((item) => (
                  <li
                    key={item.time + item.text}
                    className="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 border-b border-ink/15 py-3.5 text-base md:grid-cols-[9rem_10rem_1fr]"
                  >
                    <span className="tabular-nums font-semibold">
                      {item.time}
                    </span>
                    <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink/70 md:flex">
                      <span
                        className={`h-2 w-2 rounded-full ${dot[item.kind]}`}
                      />
                      {item.label}
                    </span>
                    <span className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full md:hidden ${dot[item.kind]}`}
                      />
                      <span>
                        <span className="md:hidden text-ink/60">
                          {item.label} ·{' '}
                        </span>
                        {item.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Encerramento */}
          <motion.div
            {...fade}
            className="flex items-baseline justify-between border-t-2 border-ink pt-4"
          >
            <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
              Encerramento previsto
            </span>
            <span className="text-3xl font-extrabold tabular-nums md:text-5xl">
              17:00
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
