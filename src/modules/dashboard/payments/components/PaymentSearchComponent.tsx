import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Search } from "lucide-react";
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
                    <TableHead className="p-4 text-xs">Profissional</TableHead>
                    <TableHead className="p-4 text-xs">Plantões</TableHead>
                    <TableHead className="p-4 text-xs">Horas apuradas</TableHead>
                    <TableHead className="p-4 text-xs">Valor previsto</TableHead>
                    <TableHead className="p-4 text-xs">Situação</TableHead>
                    <TableHead className="p-4 text-xs"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {invoices.map((invoice) => (
                    <TableRow key={invoice.invoice} className="h-10 bg-white">
                        <TableCell className="text-xs p-6 font-semibold">{invoice.invoice}</TableCell>
                        <TableCell className="text-xs p-6">{invoice.paymentStatus}</TableCell>
                        <TableCell className="text-xs p-6">{invoice.paymentMethod}</TableCell>
                        <TableCell className="text-xs p-6">{invoice.totalAmount}</TableCell>
                        <TableCell className="text-xs p-6">{invoice.totalAmount}</TableCell>
                        <TableCell className="text-xs p-6"><ArrowRight className="size-4"/></TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
const items = [
    { label: "Todos status", value: null },
    { label: "A pagar", value: "unpayed" },
    { label: "Pago", value: "payed" },
    { label: "Em conferência", value: "pending" },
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

export default function PaymentSearchComponent() {
    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <InputGroup className="bg-white lg:w-2/6">
                    <InputGroupInput className="text-sm lg:text-sm " placeholder="Buscar por Profissional" />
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
                    <div className="h-72 rounded-xl">
                        <ScheduleTable />
                    </div>
                </ScrollArea>
            </div>
        </div>
    )
}