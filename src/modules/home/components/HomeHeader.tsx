import { ArrowRight, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HomeHeaderComponent() {
    return <header className="fixed w-full flex items-center justify-between bg-white px-4 py-2 lg:py-2 lg:px-6 border-b-primary/20 border-b-1">
        <div className="flex items-center gap-2">
            <Image alt="Iris logo" src={'/assets/iris-logo.png'} width={128} height={128} className="size-6 lg:size-10"/>
            <h1 className="text-lg font-semibold">Iris</h1>
        </div>
        <div>
            <Link href={'/login'} className="bg-primary flex items-center text-white rounded-md px-4 py-1 text-sm gap-1 lg:py-2 lg:px-5">
                <span>Fazer Login</span>
                <ArrowRight className="size-4"/>
            </Link>
        </div>
    </header>
}