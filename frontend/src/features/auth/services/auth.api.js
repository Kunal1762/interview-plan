require("dotenv").config();
import axios from "axios"
const URL=process.env.VITE_API_URL || "http://localhost:3000"

const api=axios.create({
    baseURL:URL,
    withCredentials:true
})

export async function register({username, email,password}){
    try{
        const response=await api.post("/api/auth/register",{
            username,email,password
        })

        return response.data
    }catch(err){
        console.log(err)
    }
}

export async function login({email,password}){
    try{
        const response=await api.post("/api/auth/login",{
            email,password
        })
        return response.data;
    }catch(err){
        console.log(err)
    }
}

export async function logout(){
    try{
        const response=await axios.get("/api/auth/logout",{
            withCredentials:true
        });

        return response.data;
    }catch(err){
        console.log(err);
    }
}

export async function getMe(){
    try{
        const response=await api.get("/api/auth/get-me")

        return response.data;
    }catch(err) {
        console.log(err)
        throw err
    }
}