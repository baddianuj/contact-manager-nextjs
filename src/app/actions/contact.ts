"use server"
import { revalidatePath } from "next/cache";
import { createContact, deleteContact, updateContact } from "../api/contact";
import { getSession } from "../_lib/session";
import { ContactType } from "../_types/contact";





export async function deleteContactAction(prevState: any, formdata: FormData) {
    const id = formdata.get("id") as string;
    try {
        await deleteContact(id);
        revalidatePath("/contact");
        return {success: true};
    } catch (error) {
        console.log(error);
        return {error: "failed to delete"};
    }
};

export async function createContactAction(prevState: any, formData: FormData) {
    if (!formData) {
    return { error: "Form data is missing" };
  }

  const name = formData.get("name");
  const email = formData.get("email");

  if (!name) {
    return { error: "Name is required" };
  }

  const user = await getSession();
  if (!user) {
    return { error: "Unauthorized" };
  }

  const newContact: ContactType = {
    name: name as string,
    email: email as string,
    userId: user.id,
  };

  try {
    await createContact(newContact);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.error("Create failed:", error);
    return { error: "Failed to create contact" };
  }

    
};

export async function updateContactAction(prevState: any, formData: FormData) {
    const user = await getSession();
    const id = formData.get("id") as string;

    const updatedContact: ContactType = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        userId: user?.id,
    }

  try {
    await updateContact(id, updatedContact);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.error("Update failed:", error);
    return { error: "Failed to update contact" };
  }
};