"use server"

import axios from "axios";
import { redirect } from "next/navigation";
import { UserType } from "../_types/users";
import { deleteSession,setSession } from "../_lib/session";


const API_URL = "http://localhost:3001";

export  async function login(formData: FormData){
    
console.log(formData);
    try {
        const response = await axios.get(`${API_URL}/users?email=${formData.get("email")}&password=${formData.get("password")}`);
        const user: UserType = response.data[0];

        if(!user){
            throw new Error('Invalid Creds!');
        }

       await setSession({name: user.name, email: user.email , id: user.id});

    }
    
    catch (error) {
        console.log(error);
        throw new Error("something went wrong, failed to login");
    }
    
    redirect("/contact");
}


export async function logout(){
    await deleteSession();
    redirect("/login");
}