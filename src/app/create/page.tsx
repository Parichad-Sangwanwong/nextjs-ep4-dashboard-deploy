"use client"

import React, {useState} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Container from '../components/Contener'
import Link from 'next/link'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import {redirect} from 'next/navigation'
import { useRouter } from 'next/navigation'

function CreatePage() {

    const {data: session} = useSession();
    if (!session) redirect("/login")
    
    //สร้างตัวแปรเก็บค่าที่มาจากsession  ใส่ ? เพื่อตรวจสอบว่ามีค่าไหมถ้าไม่มีจะหยุดทำงานและเก็บundefinedไว้แทน 
    const userEmail = session?.user?.email

    //สร้างstate
    const [title, setTitle] = useState("");
    const [img, setImg] = useState("");
    const [content, setContent] = useState("");

    const router = useRouter();

    console.log(title, img, content);

    const handleSubmit = async (e: React.FormEvent) => {
            e.preventDefault();

            //เช็คถ้าไม่มีข้อมูล
            if(!title || !img || !content) {
                alert("Please complete all inputs.");
                return;
            }

            try {

                const res = await fetch("${process.env.NEXT_PUBLIC_URL}/api/posts", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    //ส่งค่าไป
                    body: JSON.stringify({title, img, content, userEmail})
                })

                if (res.ok) {
                    router.push("/welcome");
                } else {
                    throw new Error ("Failed to create a post");
                }

            }catch(error) {
                console.log(error)
            }
    }

  return (
    <Container>
        <Navbar session={session} />
            <div className='flex-grow'>
                <div className='container mx-auto shadow-xl my-10 p-10 rounded-xl'>
                    <Link href="/welcome" className='bg-gray-500 inline-block text-white border py-2 px-3 rounded my-2'>Go Back</Link>
                    <hr className='my-3' />
                    <h3 className='text-xl'>Create Post</h3>
                    <form onSubmit={handleSubmit}>
                        <input type="text" onChange={(e) => setTitle(e.target.value)} className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' placeholder='Post Title' />
                        <input type="text" onChange={(e) => setImg(e.target.value)} className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' placeholder='Post Img Url' />
                        <textarea onChange={(e) => setContent(e.target.value)} className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' name="" id="" placeholder='Enter your post content'></textarea>
                        <button type='submit' name='create' className='bg-green-500 text-white border py-2 px-3 rounded text-lg my-2 cursor-pointer'>Create Post</button>
                    </form>
                </div>
            </div>
        <Footer />
    </Container>
  )
}

export default CreatePage