'use-client'

import { Button } from "@heroui/react";
import { CircleCheck } from "lucide-react";

export default async function Buttons() {
    return (
        <div className="flex gap-5 flex-wrap justify-center">
            <Button variant="tertiary" >
                <CircleCheck />
                Homepage
            </Button>
            <Button variant="tertiary" >
                <CircleCheck />
                Product Detail Page
            </Button>
            <Button variant="tertiary" >
                <CircleCheck />
                Category Page
            </Button>
            <Button variant="tertiary" >
                <CircleCheck />
                Cart
            </Button>
        </div>
    )
}