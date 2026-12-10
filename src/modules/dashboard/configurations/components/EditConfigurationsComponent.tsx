import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, Building, User as UserIcon } from "lucide-react";
import EditClinicSection from "./EditClinicSection";
import { Clinic } from "@/src/models/clinic";
import { ScrollArea } from "@/components/ui/scroll-area";
import EditProfileSection from "./EditProfileSection";
import { User } from "@/src/models/user";
import EditNotificationsSection from "./EditNotificationsSection";

export default function EditConfiguraitonsComponent({ clinic, user }: { clinic: Clinic, user: User }) {
    return (
        <Tabs defaultValue="clinic" className="w-full">
            <ScrollArea className='overflow-y-hidden h-12'>
            <TabsList>
                <TabsTrigger value="clinic" className='px-8'>
                    <Building />
                    <span>Clínica</span>
                </TabsTrigger>
                <TabsTrigger value="profile" className='px-8'>
                    <UserIcon />
                    <span>Meu perfil</span>
                </TabsTrigger>
                <TabsTrigger value="notifications" className='px-8'>
                    <Bell />
                    <span>Notificações</span>
                </TabsTrigger>
            </TabsList>
            </ScrollArea>
            <TabsContent value="clinic">
                <EditClinicSection clinic={clinic} />
            </TabsContent>
            <TabsContent value="profile">
                <EditProfileSection user={user}/>
            </TabsContent>
            <TabsContent value="notifications">
                <EditNotificationsSection/>
            </TabsContent>
        </Tabs>
    )
}