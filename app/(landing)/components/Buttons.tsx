'use client'

import { Button } from "@heroui/react";
import { CircleCheck } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Buttons() {
    const router = useRouter()

    return (
        <div className="flex gap-5 flex-wrap justify-center">
            <Button
                variant="tertiary"
                onClick={() => router.push('/home')}
            >
                <CircleCheck />
                Homepage
            </Button>
            <Button     
                variant="tertiary"
                onClick={() => router.push('/dasuboard')}
            >
                <CircleCheck />
                Product Detail Page
            </Button>
            <Button
                variant="tertiary"
                onClick={() => router.push('/dasuboard')}
            >
                <CircleCheck />
                Category Page
            </Button>
            <Button
                variant="tertiary"
                onClick={() => router.push('/dasuboard')}
            >
                <CircleCheck />
                Cart
            </Button>
        </div>
    )
}