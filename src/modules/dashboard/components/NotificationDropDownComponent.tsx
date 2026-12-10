import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Bell } from "lucide-react";
import NotificationComponent from "./NotificationComponent";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function NotificationDropDownComponent() {
    return (
        <Popover>
            <PopoverTrigger render={
                <Button className='w-fit py-0 my-0 h-min px-0 bg-transparent'>
                    <Bell className="size-4 cursor-pointer border border-brand-mark-foreground/30 text-brand-mark-foreground rounded-md box-content p-1.5" />
                </Button>}>
                Open Popover
            </PopoverTrigger>
            <PopoverContent className={'rounded-xl px-0'}>
                <PopoverHeader className="px-4 flex-row items-center justify-between">
                    <div>
                        <PopoverTitle className={'font-bold text-base'}>Notificações</PopoverTitle>
                        <PopoverDescription className={'text-xs'}>4 não lidos</PopoverDescription>
                    </div>
                    <div>
                        <p className="text-xs text-primary font-semibold">
                            Marcar todas
                        </p>
                    </div>
                </PopoverHeader>
                <Separator />
                <div>
                    <ScrollArea>
                        <div className="h-96 space-y-4 px-3">
                            <NotificationComponent />
                            <NotificationComponent />
                            <NotificationComponent />
                            <NotificationComponent />
                            <NotificationComponent />
                            <NotificationComponent />
                            <NotificationComponent />
                        </div>
                    </ScrollArea>
                </div>
            </PopoverContent>
        </Popover>
    )
}