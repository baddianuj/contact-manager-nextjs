import { cookies } from "next/headers"
import { UserType } from "../_types/users"




//set session cookie

export  async  function  setSession(user: UserType  ) :  Promise<void>  {
    (await cookies()).set("session", JSON.stringify(user), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 27 * 7,
        path:"/"
    });
};



//get session cookie

export  async  function  getSession() :  Promise<UserType | null> {
    const session = (await cookies()).get("session")?.value;
    if(!session) return null;
    const user = JSON.parse(session)as UserType;
    return user;
};



//delete session cookie


export async function deleteSession() {
    const cookieStore = await cookies();
    cookieStore.delete("session");
}