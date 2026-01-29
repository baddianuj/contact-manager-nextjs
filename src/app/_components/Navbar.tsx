import Link from "next/link";
import LogoutButton from "./LogoutButton";
import { getSession } from "../_lib/session";


export default async function Navbar() {
    const session = await getSession();
    return (
        <nav className="bg-white">
        <div className="container mx-auto p-4 flex justify-between items-center">
            <Link href={"/"} className={`text-xl fond-bold text-blue-600 drop-shadow-[0_2px_2px_rgba(0,255,0,0.7)]`} >
                Contact Manager
            </Link>

            <div className="flex items-center space-x-4">
                {session ? (
                    <>
                        <Link href={"/contact"} className="text-black hover:text-yellow-600 mr-8"> 
                        Contacts
                        </Link>
                        <LogoutButton />
                    </>
                ) : (
                    <>
                    <Link href={"/login"} className="text-black hover:yello-600 mr-8"  >
                    Login
                    </Link>
                    <Link href={"/register"} className="text-black hover:yello-600 mr-8"  >
                    Register
                    </Link>
                    </>
                )}
            </div>
        </div>
        </nav>
    );
}