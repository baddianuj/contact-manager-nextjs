import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center px-6">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Welcome to Contact Manager
        </h1>

        <p className="mt-3 text-lg text-gray-600">
          Manage all your contacts in one place
        </p>

        <div className="mt-8 flex justify-center">
          <Image
            src="/phoneImg.jpg"
            height={350}
            width={350}
            alt="Phone image"
            className="rounded-xl shadow-lg"
            priority
          />
          
        </div>
        <p className="mt-3 text-lg text-gray-600">
          Get startted toodayy
        </p>
      </div>
    </main>
  );
}
