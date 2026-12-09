"use client"
import { useEffect, useState } from "react"

export default function TodayDateComponent({ upperCase = false, weekDay = false }: { upperCase?: boolean, weekDay?: boolean }) {
    const [today, setToday] = useState("")

    useEffect(() => {
        const date = new Date()
        let options = {}
        if (weekDay) {
            options = {
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric",
            }
        } else {
            options = {
                day: "2-digit",
                month: "long",
                year: "numeric",
            }
        }

        let formatted = date.toLocaleDateString("pt-BR", options)

        if (upperCase) {
            formatted.toUpperCase()
        }
        
        setToday(formatted)
    }, [])

    return <span>{today}</span>
}
