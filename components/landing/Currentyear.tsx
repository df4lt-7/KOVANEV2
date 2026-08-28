"use client";

import { useState, useEffect } from "react";

export function CurrentYear() {
    const [formattedDate, setFormattedDate] = useState<string>("");

    useEffect(() => {
        // Computed safely on the client side after hydration
        const date = new Date();
        const dayOfWeek = date.toLocaleDateString("en-US", { weekday: "long" });
        const day = date.getDate();
        const month = date.toLocaleDateString("en-US", { month: "long" });
        const year = date.getFullYear();

        setFormattedDate(`${year}`);
    }, []);}


