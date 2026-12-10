"use client"
import { useEffect, useState } from "react"

export default function TodayDateComponent(
    { upperCase = false, applyWeekDay = false, applyYear = false }: 
    { upperCase?: boolean, applyWeekDay?: boolean, applyYear?: boolean }
) {
    const [today, setToday] = useState("")

    useEffect(() => {
        const date = new Date()
        let options: any = {
            day: "2-digit",
            month: "long",
        }
        if (applyWeekDay) {
            options = {
                ...options,
                weekday: "long",
            }
        } 
        if (applyYear) {
            options = {
                ...options,
                year: "numeric",
            }
        }

        let formatted = date.toLocaleDateString("pt-BR", options)

        if (upperCase) {
            formatted = formatted.toUpperCase()
        }

        setToday(formatted)
    }, [])

    return <span>{today}</span>
}
