
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import type { LucideIcon } from "lucide-react";

interface Props {
    title: string;
    description: string;
    icon: LucideIcon;
}

export default function ClinicCharacteristicsCardComponent({
    title,
    description,
    icon: Icon,
}: Props) {
    return (
        <Card className="w-full">
            <CardHeader className="w-full flex items-center justify-start gap-4">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon className="size-5" />
                </div>
                <div className="flex flex-col justify-start">
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </div>
            </CardHeader>
        </Card>
    );
}
