"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { ArrowRight } from "lucide-react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"

const invoices = [
    {
        invoice: "INV001",
        paymentStatus: "Paid",
        totalAmount: "$250.00",
        paymentMethod: "Credit Card",
    },
    {
        invoice: "INV002",
        paymentStatus: "Pending",
        totalAmount: "$150.00",
        paymentMethod: "PayPal",
    },
    {
        invoice: "INV003",
        paymentStatus: "Unpaid",
        totalAmount: "$350.00",
        paymentMethod: "Bank Transfer",
    },
    {
        invoice: "INV004",
        paymentStatus: "Paid",
        totalAmount: "$450.00",
        paymentMethod: "Credit Card",
    },
    {
        invoice: "INV005",
        paymentStatus: "Paid",
        totalAmount: "$550.00",
        paymentMethod: "PayPal",
    },
    {
        invoice: "INV006",
        paymentStatus: "Pending",
        totalAmount: "$200.00",
        paymentMethod: "Bank Transfer",
    },
    {
        invoice: "INV007",
        paymentStatus: "Unpaid",
        totalAmount: "$300.00",
        paymentMethod: "Credit Card",
    },
    {
        invoice: "INV008",
        paymentStatus: "Paid",
        totalAmount: "$550.00",
        paymentMethod: "PayPal",
    },
    {
        invoice: "INV009",
        paymentStatus: "Pending",
        totalAmount: "$200.00",
        paymentMethod: "Bank Transfer",
    },
    {
        invoice: "INV010",
        paymentStatus: "Unpaid",
        totalAmount: "$300.00",
        paymentMethod: "Credit Card",
    },
]

export function ShiftMonitorTable() {
    return (
        <Table>
            <TableHeader className="bg-shift-badge-foreground/50">
                <TableRow>
                    <TableHead className="p-4 text-xs">Paciente</TableHead>
                    <TableHead className="p-4 text-xs">Profissional</TableHead>
                    <TableHead className="p-4 text-xs">Horário Previsto</TableHead>
                    <TableHead className="p-4 text-xs">Entrada Registrada</TableHead>
                    <TableHead className="p-4 text-xs">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {invoices.map((invoice) => (
                    <TableRow key={invoice.invoice} className="h-10">
                        <TableCell className="text-xs font-semibold">{invoice.invoice}</TableCell>
                        <TableCell className="text-xs">{invoice.paymentStatus}</TableCell>
                        <TableCell className="text-xs">{invoice.paymentMethod}</TableCell>
                        <TableCell className="text-xs">{invoice.totalAmount}</TableCell>
                        <TableCell className="text-xs">{invoice.totalAmount}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

const items = [
    { label: "Todos status", value: null },
    { label: "Sem cobertura", value: "uncovered" },
    { label: "Em atraso", value: "late" },
    { label: "Em andamento", value: "ongoing" },
    { label: "Programado", value: "programed" },
]

export function SelectStatus() {
    return (
        <Select items={items}>
            <SelectTrigger className="w-full max-w-48">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Status</SelectLabel>
                    {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}

export default function ShiftMonitorComponent() {
    return (
        <Card className="pt-4 pb-6 w-full">
            <div className="flex flex-col gap-4 md:flex-row w-full md:justify-between">
                <div className="space-y-2 px-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-xl font-extrabold">Monitor de plantões</h1>
                    </div>
                    <p className="text-xs text-muted-foreground w-2/3 md:w-full">Acompanhe o registro de ponto e a situação de cada plantão.</p>
                </div>
                <div className="flex items-center gap-2 px-4">
                    <SelectStatus />
                    <Button className='bg-shift-badge-foreground/50 text-primary flex items-center gap-2'>
                        <span className="text-xs font-semibold">Ver todos</span>
                        <ArrowRight />
                    </Button>
                </div>

            </div>
            <div>
                <ScrollArea >
                    <div className="h-72">
                        <ShiftMonitorTable />
                    </div>
                </ScrollArea>
            </div>
        </Card>
    )
}
