"use client"

import React, {useState} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Container from '../components/Contener'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import {redirect} from 'next/navigation'

function RegisterPage() {

    //สร้างstate
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const {data: session} = useSession();
    //ถ้ามีการloginให้redirectไปที่หน้าwelcome
    if(session) redirect("/welcome");

    //แจ้งเตือนหลังจากสมัครสมาชิกแล้ว
    const [success, setSuccess] =useState("");

    // ใส่ React.FormEvent เพื่อบอกว่าเป็น Event ที่มาจาก Form  ถ้านามสกุล.jsxจะไม่ error 
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();  //ป้องกันหน้สเว็บrefreshเวลากดsubmit

        //เช็คpassword
        if (password != confirmPassword) {
            setError("Password donot match");
            return;
        }

        if (!name || !email || !password || !confirmPassword) {
            setError("Plaese complete all inputs");
            return;
        } 

        try {

            const resUserExists = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/userExists`, {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify ({email}) //ส่งค่า email ไป api/userExists เพื่อตรวจสอบตามที่เขียนไว้ในtry
            })

            //รับค่าuserที่returnจากapi/userExists
            const {user} = await resUserExists.json();
           
            //เช็คuserซ้ำในฐานข้อมูล
            if (user) {
                setError("User already exists.");
                return;
            }

            //ดึงข้อมูลจากapi/register
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/register`, {
                method: "POST", 
                headers: {
                    "Content-Type": "application/json"
                },
                //ส่งข้อมูลไปที่request body แปลงข้อมูลjavascript objectเป็นstring
                body: JSON.stringify({
                    name, email, password
                })
            })
            // เช็คว่าres ok สร้างตัวแปรformเพื่อเข้าถึงform ใช้ HTMLFormElement TypeScript ว่าคือ Form 
            //กดsign upแล้วformจะreset
            if (res.ok) {
                const form = e.target as HTMLFormElement;
                setError("");
                setSuccess("User registered successfully.")
                form.reset();
            }else {
                console.log("User registration failed.")
            }

        } catch(error) {
            console.log("Error during registration: ", error);
        }
    }

  return (
    <Container>
        <Navbar />
        <div className='flex-grow'>
            <div className='flex justify-center items-center'>
                <div className='w-[400px] shadow-xl p-10 mt-5 rounded-xl'>
                    <h3 className='text-3xl'>Register</h3>
                    <hr className='my-3' />
                    {/* เรียกใช้เงื่อนไขที่เรากำหนดไว้จากfunction handleSubmit */}
                    <form onSubmit={handleSubmit}>
                        {/* เช็คerror */}
                        {error && (
                            <div className='bg-red-500 w-fit text-sm text-white py-1 px-3 rounded-md mt-2'>
                                {error}
                            </div>
                        )}
                        {/* แสดงถ้าสำเร็จ */}
                        {success && (
                            <div className='bg-green-500 w-fit text-sm text-white py-1 px-3 rounded-md mt-2'>
                                {success}
                            </div>
                        )}

                        <input type="text" onChange={(e) => setName(e.target.value)} className='w-full bg-gray-200 border border-gray-200 py-2 px-3 rounded text-lg my-2' placeholder='Enter your name' />
                        <input type="email" onChange={(e) => setEmail(e.target.value)} className='w-full bg-gray-200 border border-gray-200 py-2 px-3 rounded text-lg my-2' placeholder='Enter your email' />
                        <input type="password" onChange={(e) => setPassword(e.target.value)} className='w-full bg-gray-200 border border-gray-200 py-2 px-3 rounded text-lg my-2' placeholder='Enter your password' />
                        <input type="password" onChange={(e) => setConfirmPassword(e.target.value)} className='w-full bg-gray-200 border border-gray-200 py-2 px-3 rounded text-lg my-2' placeholder='Confirm your password' />
                        <button type='submit' className='bg-green-500 text-white border py-2 px-3 rounded text-lg my-2 cursor-pointer'>Sign Up</button>
                        <hr className='my-3' />
                        <p>
                            Already have an account? Go to <Link href="/login" className='text-blue-500 hover:underline'>Login</Link>
                        </p>
                    </form>

                </div>
            </div>
        </div>
        <Footer />
    </Container>
  )
}

export default RegisterPage