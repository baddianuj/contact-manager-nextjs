"use client"
import { FiTrash2 } from "react-icons/fi";
import { ContactType } from "../_types/contact";
import { useActionState } from "react";

type DeleteButtonProp = {
    action: (prevState: any, formData: FormData) => Promise<any>;
    contact?: ContactType;
}


export default function DeleteButton({action, contact} : DeleteButtonProp) {
  const [state, formAction] = useActionState(action, null);

  return (
    <form action={formAction} >
      <input type="hidden" name="id" id="" value={contact?.id} />
    <button
      type="submit"
      className={"inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition"}
        onClick={(e) => {
            if(!confirm("are you sure you want to delete this contact? ")){
                e.preventDefault();
            }
        }}
    >
      <FiTrash2 className="h-4 w-4" />
      Delete
    </button>
    </form>
  );
}
