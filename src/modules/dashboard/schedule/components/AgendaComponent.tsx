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
  data: string // yyyy-MM-dd
  inicio: string // HH:mm, horário de Brasília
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
    <span className={cn("rounded-full border-0 px-2.5 py-1 text-xs", className)}>
      {label}
    </span>
  )
}

export default function AgendaComponent({ plantoes, hoje }: { plantoes: any[]; hoje: string }) {
  const inicioDaSemana = (d: Date) => startOfWeek(d, { weekStartsOn: 1 })
  const [semana, setSemana] = useState(() => inicioDaSemana(parseISO(hoje)))
  const [busca, setBusca] = useState("")

  const dias = Array.from({ length: 7 }, (_, i) => addDays(semana, i))
  const curto = (d: Date) => format(d, "dd 'de' MMM'.'", { locale: ptBR })
  const termo = normalizar(busca.trim())
  const filtrados = plantoes.filter((p) =>
    normalizar(`${p.paciente} ${p.profissional ?? ""}`).includes(termo)
  )

  return (
    <section className="space-y-4 bg-emerald-50/40 py-2">
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="outline" size="icon" aria-label="Semana anterior"
          onClick={() => setSemana((s:any) => addWeeks(s, -1))}>
          <ChevronLeft />
        </Button>
        <strong className="text-sm">{curto(dias[0])} – {curto(dias[6])}</strong>
        <Button variant="outline" size="icon" aria-label="Próxima semana"
          onClick={() => setSemana((s:any) => addWeeks(s, 1))}>
          <ChevronRight />
        </Button>
        <Button variant="ghost" onClick={() => setSemana(inicioDaSemana(parseISO(hoje)))}>
          Hoje
        </Button>
        <div className="relative ml-auto w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="bg-white pl-9" placeholder="Buscar paciente ou profissional"
            aria-label="Buscar paciente ou profissional"
            value={busca} onChange={(e) => setBusca(e.target.value)} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {PRIORIDADE.map((s) => <StatusBadge key={s} status={s} />)}
        <span className="ml-auto text-xs text-muted-foreground">Horários de Brasília</span>
      </div>

      <div className="overflow-x-auto">
        <div className="grid min-w-[1050px] grid-cols-7 border-l border-t">
          {dias.map((dia) => {
            const chave = format(dia, "yyyy-MM-dd")
            const ehHoje = chave === hoje
            const doDia = filtrados
              .filter((p) => p.data === chave)
              .sort((a, b) =>
                PRIORIDADE.indexOf(a.status) - PRIORIDADE.indexOf(b.status) ||
                a.inicio.localeCompare(b.inicio))

            return (
              <div key={chave} className="border-b border-r bg-white">
                <header className={cn("border-b py-4 text-center",
                  ehHoje ? "bg-emerald-100 text-emerald-700" : "bg-emerald-50")}>
                  <div className="text-[11px] font-bold uppercase">
                    {format(dia, "EEE", { locale: ptBR })}.
                  </div>
                  <div className="text-xl font-bold">{format(dia, "d")}</div>
                </header>

                <ul className="space-y-3 p-2">
                  {doDia.map((p) => (
                    <li key={p.id}>
                      <Card className="block space-y-2 rounded-xl bg-emerald-50/40 p-3 shadow-none">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="size-4" />
                          {p.inicio}–{p.fim}
                        </div>
                        <p className="text-sm font-semibold">{p.paciente}</p>
                        <p className="text-xs text-muted-foreground">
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