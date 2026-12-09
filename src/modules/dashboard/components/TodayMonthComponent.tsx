"use client"
import { useEffect, useState } from "react"

export default function TodayMonthComponent({ upperCase = false }: { upperCase?: boolean }) {
    const [today, setToday] = useState("")

    useEffect(() => {
        const date = new Date()

        let formatted = date.toLocaleDateString("pt-BR", {month:'long'})

        if (upperCase) {
            formatted.toUpperCase()
        }

        setToday(formatted)
    }, [])

    return <span>{today}</span>
}
