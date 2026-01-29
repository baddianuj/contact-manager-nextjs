import LoginForm from "@/app/_components/LoginForm";
import Link from "next/link";




export default function Page() {
    return (
        <div className="max-w-md mx-autom bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-6">Login</h1>
            <LoginForm/>
            <p className="mt-4 text-center">Dont have an acc? , <Link href={"/register"} className="hover:underline text-blue-600 ">Register</Link></p>
        </div>
    );
}