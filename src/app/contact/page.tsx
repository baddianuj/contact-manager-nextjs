import ContactList from "../_components/ContactList";
import { getSession } from "../_lib/session";
import { getContacts } from "../api/contact";

export default async function Page() {
  const user = await getSession();

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-gray-700">
          Please{" "}
          <a href="/login" className="font-semibold text-blue-600 hover:underline">
            Login
          </a>{" "}
          to continue
        </p>
      </div>
    );
  }

  const contacts = await getContacts(user?.id);

  if (!contacts || contacts.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-gray-700">
          Please{" "}
          <a
            href="/contact/new"
            className="font-semibold text-blue-600 hover:underline"
          >
            Create a new contact
          </a>{" "}
          to your contact list
        </p>
      </div>
    );
  }

  return (
    <div className="px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          Your Contacts
        </h1>

        <a
          href="/contact/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          Add contact
        </a>
      </div>

      <ContactList contacts={contacts} />
    </div>
  );
}
