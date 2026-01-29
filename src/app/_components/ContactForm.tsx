"use client"

import { useActionState, useEffect } from "react";
import { ContactType } from "../_types/contact";
import { redirect } from "next/navigation";
import { useRouter } from "next/navigation";


type ContactFormProps = {
    action: (prevState : any, formData: FormData) => Promise<any>;
    contact?: ContactType;
}

export default function ContactForm({action, contact}: ContactFormProps) {
    const router = useRouter();
    const [state, formAction] = useActionState(action, null);
    console.log(state);
    useEffect( () => {
        if(state?.success) {
            router.push("/contact");
        }
    }, [state, router]);
    return (
      <form className="bg-white p-6 rounded-lg shadow-md " action={formAction}>
     
        <input type="hidden" name="id" value={contact?.id} />
               
        
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter Name"
                    required
                    className="block w-full mt-1 rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    defaultValue={contact?.name}
                  />
                </div>
        
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mt-4"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter Email"
                    required
                    className="block w-full  rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    defaultValue={contact?.email}
                  />
                </div>
        
                <button
                  type="submit"
                  className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition mt-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Save Contact 
                </button>
              </form> 
    );
}