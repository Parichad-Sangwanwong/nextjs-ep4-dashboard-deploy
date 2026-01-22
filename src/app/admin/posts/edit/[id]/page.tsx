"use client"

import React, {useState, useEffect} from 'react'
import AdminNav from "../../../components/AdminNav"
import Footer from '../../../components/Footer'
import Container from '../../../components/Container'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { useRouter } from 'next/navigation'


//ดึงidมาจากparams ใช้ React.use เพื่อเอาตั๋วไปแลกรับข้อมูลid
function AdminEditPostPage({params}: { params: Promise<{ id: string }> }) {

    const {data: session} = useSession();
    if(!session) redirect("/login");
            
    //เช็คถ้ามีuserแต่roleไม่เท่ากับadminให้กลับไปหน้าwelcome ไม่ให้คนที่ไม่ใช่adminเข้ามาหน้านี้
    if ((session?.user as any)?.role !== "admin") {
        redirect("/welcome");
    }

    //รับค่าparamsแบบเป็นpromiseคือเหมือนรับตั๋วมาในตั๋วนั้นบอกว่ามีค่าidมา
    const {id} = React.use(params);

    //สร้างstate
    const [oldPostData, setOldPostData] = useState<any>(null);

    //new user data
        const [newTitle, setNewTitle] = useState("");
        const [newImg, setNewImg] = useState("");
        const [newContent, setNewContent] = useState("");
    
        const router = useRouter();
    

    const getPostById = async (id: any) => {
        try {

            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/totalposts/${id}`, {
                method: "GET",
                cache: "no-store"
            })

            if (!res.ok) {
                throw new Error("Failed to fetch posts")
            }

            const data = await res.json();
            //update state
            setOldPostData(data.post);

        } catch(error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getPostById(id);
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
            e.preventDefault();
    
            try {
    
                const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/totalposts/${id}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({newTitle, newImg, newContent})
    
                })
    
                if(!res.ok) {
                    throw new Error("Failed to update post");
                }
    
                router.refresh();
                router.push("/admin/posts");
    
            } catch(error) {
                console.log(error);
            }
        }

  return (
    <Container>
        <AdminNav session = {session} />
            <div className='flex-grow'>
                <div className='container mx-auto shadow-xl my-10 p-10 rounded-xl'>
                    <Link href="/admin/posts" className='bg-gray-500 inline-block text-white border py-2 px-3 rounded my-2'>Go Back</Link>
                    <hr className='my-3' />
                    <h3 className='text-xl'>Admin Edit User Post Post</h3>
                    <form onSubmit={handleSubmit}>
                        <input type="text" className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' placeholder={oldPostData?.title} onChange={(e) => setNewTitle(e.target.value)} value={newTitle} />
                        <input type="text" className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' placeholder={oldPostData?.img} onChange={(e) => setNewImg(e.target.value)} value={newImg} />
                        <textarea className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' name="" id="" placeholder={oldPostData?.content} onChange={(e) => setNewContent(e.target.value)} value={newContent}>
                            
                        </textarea>
                        <button type='submit' name='update' className='bg-green-500 text-white border py-2 px-3 rounded text-lg my-2 cursor-pointer'>Update Post</button>
                    </form>
                </div>
            </div>
        <Footer />
    </Container>
  )
}

export default AdminEditPostPage