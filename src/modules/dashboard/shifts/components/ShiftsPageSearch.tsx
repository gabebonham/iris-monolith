import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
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

export function ScheduleTable() {
    return (
        <Table>
            <TableHeader className=" bg-shift-badge-foreground/50 ">
                <TableRow>
                    <TableHead className="p-4 text-xs">Paciente / Região</TableHead>
                    <TableHead className="p-4 text-xs">Profissional</TableHead>
                    <TableHead className="p-4 text-xs">Horário Previsto</TableHead>
                    <TableHead className="p-4 text-xs">Entrada Registrada</TableHead>
                    <TableHead className="p-4 text-xs">Saída</TableHead>
                    <TableHead className="p-4 text-xs">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {invoices.map((invoice) => (
                    <TableRow key={invoice.invoice} className="h-10 bg-white">
                        <TableCell className="text-xs font-semibold">{invoice.invoice}</TableCell>
                        <TableCell className="text-xs">{invoice.paymentStatus}</TableCell>
                        <TableCell className="text-xs">{invoice.paymentMethod}</TableCell>
                        <TableCell className="text-xs">{invoice.totalAmount}</TableCell>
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
            <SelectTrigger className="w-full max-w-48 bg-white">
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

export default function ShiftsPageSearch() {
    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <InputGroup className="bg-white">
                    <InputGroupInput className="text-sm lg:text-sm " placeholder="Buscar por Paciente ou Profissional" />
                    <InputGroupAddon align="inline-start">
                        <Search className="size-3" />
                    </InputGroupAddon>
                </InputGroup>
            </div>
            <div>
                <SelectStatus />
            </div>
            <div className="rounded-xl border border-card-foreground/15">
                <ScrollArea className="rounded-xl">
                    <div className="w-[278px] h-72 rounded-xl">
                        <ScheduleTable />
                    </div>
                </ScrollArea>
            </div>
        </div>
    )
}