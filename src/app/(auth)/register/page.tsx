import Link from "next/link";
import RegisterForm from "@/app/_components/RegisterForm";


export default function Page() {
    return (
        <div className="max-w-md mx-autom bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-6">Register</h1>
            <RegisterForm/>
            <p className="mt-4 text-center"> Have an acc? , <Link href={"/login"} className="hover:underline">Login</Link></p>
        </div>
    );
}