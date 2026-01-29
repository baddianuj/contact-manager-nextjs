import { ContactType } from "../_types/contact";
import Link from "next/link";
import {FiEdit } from "react-icons/fi";
import DeleteButton from "./DeleteButton";
import { deleteContactAction } from "../actions/contact";

export default function ContactPage({contacts} : {contacts:ContactType[]}) {
    return (
        <div className="space-y-4 ">
            {contacts.map((contact) => (
                <div key={contact.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-lg font-semibold">{contact.name}</h2>
                            <p>{contact.email}</p>
                        </div>
                        <div className="flex items-center self-center gap-3">
                            <Link href={`/contact/edit/${contact.id}`} className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white
             hover:bg-blue-700 transition">
                            Edit
                            <FiEdit className="h-4 w-4" />
                            </Link>
                            <DeleteButton action={deleteContactAction} contact={contact}/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}