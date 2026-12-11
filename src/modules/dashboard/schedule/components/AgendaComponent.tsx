
"use client"

import { useState } from "react"
import { addDays, addWeeks, format, parseISO, startOfWeek } from "date-fns"
import { ChevronLeft, ChevronRight, Clock, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { ptBR } from "date-fns/locale"

// A ordem das chaves define a prioridade dos cards no dia
const STATUS = {
  sem_cobertura: { label: "Sem cobertura", className: "bg-rose-100 text-rose-700" },
  em_atraso: { label: "Em atraso", className: "bg-amber-100 text-amber-700" },
  programado: { label: "Programado", className: "bg-emerald-100/60 text-slate-500" },
  confirmado: { label: "Confirmado", className: "bg-teal-100 text-teal-700" },
} as const

type Status = keyof typeof STATUS
const PRIORIDADE = Object.keys(STATUS) as Status[]

export type Plantao = {
  id: string
  data: string
  inicio: string
  fim: string
  paciente: string
  profissional: string | null
  status: Status
}

const normalizar = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

function StatusBadge({ status }: { status: Status }) {
  const { label, className } = STATUS[status]

  return (
    <span className={cn(
      "inline-flex w-fit max-w-full rounded-full border-0 px-2 py-1 text-xs",
      className
    )}>
      {label}
    </span>
  )
}

export default function AgendaComponent({
  plantoes,
  hoje
}: {
  plantoes: any[]
  hoje: string
}) {
  const inicioDaSemana = (d: Date) =>
    startOfWeek(d, { weekStartsOn: 1 })

  const [semana, setSemana] = useState(() =>
    inicioDaSemana(parseISO(hoje))
  )

  const [busca, setBusca] = useState("")

  const dias = Array.from({ length: 7 }, (_, i) =>
    addDays(semana, i)
  )

  const curto = (d: Date) =>
    format(d, "dd 'de' MMM'.'", { locale: ptBR })

  const termo = normalizar(busca.trim())

  const filtrados = plantoes.filter((p) =>
    normalizar(`${p.paciente} ${p.profissional ?? ""}`).includes(termo)
  )

  return (
    <section className="min-w-0 w-full space-y-4 bg-emerald-50/40 py-2">

      {/* Navegação e busca */}
      <div className="flex min-w-0 flex-wrap items-center gap-3">

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Semana anterior"
            onClick={() => setSemana((s) => addWeeks(s, -1))}
          >
            <ChevronLeft />
          </Button>

          <strong className="whitespace-nowrap text-sm">
            {curto(dias[0])} – {curto(dias[6])}
          </strong>

          <Button
            variant="outline"
            size="icon"
            aria-label="Próxima semana"
            onClick={() => setSemana((s) => addWeeks(s, 1))}
          >
            <ChevronRight />
          </Button>
        </div>

        <Button
          variant="ghost"
          onClick={() => setSemana(inicioDaSemana(parseISO(hoje)))}
        >
          Hoje
        </Button>

        <div className="relative ml-auto w-full min-w-0 sm:w-80 sm:flex-1 sm:max-w-80">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            className="bg-white pl-9"
            placeholder="Buscar paciente ou profissional"
            aria-label="Buscar paciente ou profissional"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>

      {/* Legenda */}
      <div className="flex flex-wrap items-center gap-3">
        {PRIORIDADE.map((s) => (
          <StatusBadge key={s} status={s} />
        ))}

        <span className="ml-auto text-xs text-muted-foreground">
          Horários de Brasília
        </span>
      </div>

      {/* Agenda semanal */}
      <div className="w-full min-w-0 overflow-x-auto">
        <div className="grid w-auto min-w-[1000px] grid-cols-7 border-l border-t">

          {dias.map((dia) => {
            const chave = format(dia, "yyyy-MM-dd")
            const ehHoje = chave === hoje

            const doDia = filtrados
              .filter((p) => p.data === chave)
              .sort((a, b) =>
                PRIORIDADE.indexOf(a.status) -
                PRIORIDADE.indexOf(b.status) ||
                a.inicio.localeCompare(b.inicio)
              )

            return (
              <div
                key={chave}
                className="min-w-0 border-b border-r bg-white"
              >

                {/* Cabeçalho do dia */}
                <header
                  className={cn(
                    "border-b py-3 text-center",
                    ehHoje
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-emerald-50"
                  )}
                >
                  <div className="text-[10px] font-bold uppercase sm:text-[11px]">
                    {format(dia, "EEE", { locale: ptBR })}.
                  </div>

                  <div className="text-lg font-bold sm:text-xl">
                    {format(dia, "d")}
                  </div>
                </header>

                {/* Plantões */}
                <ul className="min-w-0 space-y-2 p-1 sm:space-y-3 sm:p-2">

                  {doDia.map((p) => (
                    <li key={p.id} className="min-w-0">

                      <Card className="min-w-0 space-y-2 overflow-hidden rounded-lg bg-emerald-50/40 p-1.5 shadow-none sm:rounded-xl sm:p-3">

                        <div className="flex min-w-0 items-center gap-1 text-[10px] text-muted-foreground sm:gap-1.5 sm:text-xs">
                          <Clock className="size-3 shrink-0 sm:size-4" />

                          <span className="min-w-0 truncate">
                            {p.inicio}–{p.fim}
                          </span>
                        </div>

                        <p className="break-words text-xs font-semibold sm:text-sm">
                          {p.paciente}
                        </p>

                        <p className="break-words text-[10px] text-muted-foreground sm:text-xs">
                          {p.profissional ?? "Não escalado"}
                        </p>

                        <StatusBadge status={p.status} />

                      </Card>
                    </li>
                  ))}

                </ul>
              </div>
            )
          })}

        </div>
      </div>

    </section>
  )
}
