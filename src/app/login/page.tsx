"use client"

import React, {useState, useEffect} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Container from '../components/Contener'
import Link from 'next/link'
import {signIn} from "next-auth/react"
import { useRouter } from 'next/navigation'
import {useSession} from 'next-auth/react'


function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const router = useRouter();

    const {data: session, status} = useSession();
    //เช็คถ้ามีsessionแล้วจะให้ไปที่หน้าwelcomeไม่ให้กลับมาที่หน้าlogin
    useEffect(() => {
        if (status === "authenticated") {
            router.replace('/welcome');
        }
    }, [status, router]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            //credentialsจากnameใน[...nextauth]/route.ts
            const res = await signIn("credentials", {
                email, password, redirect: false
            })

            //ใส่?เพื่อบอกว่าถ้า res มีค่าค่อยทำงานต่อ เพราะก่อนหน้านี้typescriptมองว่าค่าอาจจะเป็นundefined
            if(res?.error) {
                setError("Invalid Credentials");
                return;
            }

            //ถ้าloginเข้ามาได้ให้เปลี่ยนหน้าไปหน้าwelcome
            router.replace("/welcome");

        } catch(error) {
            console.log(error);
        }
    }


  return (
    <Container>
        <Navbar />
        <div className='flex-grow'>
            <div className='flex justify-center items-center'>
                <div className='w-[400px] shadow-xl p-10 mt-5 rounded-xl'>
                    <h3 className='text-3xl'>Login</h3>
                    <hr className='my-3' />
                    <form onSubmit={handleSubmit}>

                        {/* เช็คerror */}
                        {error && (
                            <div className='bg-red-500 w-fit text-sm text-white py-1 px-3 rounded-md mt-2'>
                                {error}
                            </div>
                        )}


                        <input type="email" onChange={(e) => setEmail(e.target.value)} className='w-full bg-gray-200 border border-gray-200 py-2 px-3 rounded text-lg my-2' placeholder='Enter your email' />
                        <input type="password" onChange={(e) => setPassword(e.target.value)} className='w-full bg-gray-200 border border-gray-200 py-2 px-3 rounded text-lg my-2' placeholder='Enter your password' />
                        <button type='submit' className='bg-green-500 text-white border py-2 px-3 rounded text-lg my-2 cursor-pointer'>Sign In</button>
                        <hr className='my-3' />
                        <p>
                            Do not have an account? Go to <Link href="/register" className='text-blue-500 hover:underline'>Register</Link>
                        </p>
                    </form>

                </div>
            </div>
        </div>
        <Footer />
    </Container>
  )
}

export default LoginPage