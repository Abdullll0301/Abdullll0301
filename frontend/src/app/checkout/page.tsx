'use client'
import { Suspense } from "react";
import CheckoutForm from "./_components/checkout-form";

export default function Checkout() {
    return (
        <Suspense>
            <CheckoutForm/>
        </Suspense>
    )
}
