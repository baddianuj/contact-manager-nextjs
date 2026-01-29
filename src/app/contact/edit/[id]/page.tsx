import ContactForm from "@/app/_components/ContactForm";
import { updateContactAction } from "@/app/actions/contact";
import { getContactById } from "@/app/api/contact";
import {use} from 'react';

export default   function Page({params}: {params: Promise<{id:string}>}) {
    const {id} =  use(params);
    const contact =  use(getContactById(id));
    return (
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-6">Update  Contact</h1>
            <ContactForm action ={updateContactAction} contact={contact}/>
        </div>
        
    );
}