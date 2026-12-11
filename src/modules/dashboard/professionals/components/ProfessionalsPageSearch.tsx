import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area"
import ProfessionalCardComponent from "./ProfessionalCardComponent";

const items = [
    { label: "Todos status", value: null },
    { label: "Disponível", value: "available" },
    { label: "Em plantão", value: "onshift" },
    { label: "Em férias", value: "onvocation" },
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

export default function ProfessionalsPageSearch() {
    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <InputGroup className="bg-white lg:w-2/6">
                    <InputGroupInput className="text-sm lg:text-sm " placeholder="Buscar por Paciente ou Bairro" />
                    <InputGroupAddon align="inline-start">
                        <Search className="size-3" />
                    </InputGroupAddon>
                </InputGroup>
            </div>
            <div>
                <SelectStatus />
            </div>
            <div className="">
                <ScrollArea className="rounded-xl">
                    <div className="px-4 w-full gap-4 h-96 rounded-xl space-y-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                        <div className="w-full flex justify-center">
                            <ProfessionalCardComponent />
                        </div>
                        <div className="w-full flex justify-center">
                            <ProfessionalCardComponent />
                        </div>
                        <div className="w-full flex justify-center">
                            <ProfessionalCardComponent />
                        </div>
                        <div className="w-full flex justify-center">
                            <ProfessionalCardComponent />
                        </div>
                        <div className="w-full flex justify-center">
                            <ProfessionalCardComponent />
                        </div>
                        <div className="w-full flex justify-center">
                            <ProfessionalCardComponent />
                        </div>
                        <div className="w-full flex justify-center">
                            <ProfessionalCardComponent />
                        </div>
                        <div className="w-full flex justify-center">
                            <ProfessionalCardComponent />
                        </div>
                    </div>
                </ScrollArea>
            </div>
        </div>
    )
}