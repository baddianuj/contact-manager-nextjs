"use client"

import { createContactAction } from "@/app/actions/contact";
import ContactForm from "@/app/_components/ContactForm";


export default function Page() {
    return (
        <div className="mx-auto  w-full max-w-sm">

                <div className="max-w-md mx-auto bg-white rounded-lg shadow-md">
                            <h1 className="text-2xl font-bold mb-6">Create  Contact</h1>
                            <ContactForm action ={createContactAction}/>
                        </div>


            </div>
        
    );
}