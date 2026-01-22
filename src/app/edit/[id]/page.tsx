"use client"

import React,{useState, useEffect} from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Container from '../../components/Contener'
import Link from 'next/link'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import {redirect} from 'next/navigation'
import { useRouter } from 'next/navigation'


//รับค่าparamsแบบเป็นpromiseคือเหมือนรับตั๋วมาในตั๋วนั้นบอกว่ามีค่าidมา
function EditPage({params}: { params: Promise<{ id: string }> }) {

    const {data: session} = useSession();
    //ถ้าไม่มีsessionให้ไปที่หน้าlogin
    if(!session) redirect("/login");

    //ดึงidมาจากparams ใช้ React.use เพื่อเอาตั๋วไปแลกรับข้อมูลid
    const {id} = React.use(params);
    console.log(id)

    //สร้าง state ให้ค่าเริ่มต้นเป็นarray ใช้เป็น("")ไม่ได้เนื่องจากtypescripeเตือนว่า.mapใช้ได้แค่กับข้อมูลที่เป็นarray
    const [postData, setPostData] = useState<any>(null);

    //สร้างstateใหม่เพื่อนำไปแก้ไข
    const [newTitle, setNewTitle] = useState("");
    const [newImg, setNewImg] = useState("");
    const [newContent, setNewContent] = useState("");

    const router = useRouter();

    const getPostsById = async (id: any) => {
        try {
            //ดึงข้อมูลpostโดยเข้าถึงทางid
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/posts/${id}`, {
                method: "GET",
                cache: "no-store"
            })

            //ถ้าfetchข้อมูลไม่ได้
            if (!res.ok) {
                throw new Error("Failed to fetch post");
            }

            //ถ้าfetchข้อมูลได้
            const data = await res.json();
            console.log("Edit post: ", data);

            //ส่งdataไปupdateที่state
            setPostData(data);

            //เอาข้อมูลที่ดึงมาได้ โชว์ในช่อง Input
            if (data.post) {
                setNewTitle(data.post.title);
                setNewImg(data.post.img);
                setNewContent(data.post.content);
            }


        } catch(error) {
            console.log(error)
        }
    }

    useEffect(() => {
        //ส่งค่าidที่ดึงมาจากparams
        getPostsById(id);
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {

            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/posts/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({newTitle, newImg, newContent})
            })

            if(!res.ok) {
                throw new Error("Failed to update post")
            }
            //updateเสร็จให้refreshแล้วกลับไปหน้าwelcome
            router.refresh();
            router.push("/welcome")

        } catch(error) {
            console.log(error);
        }
    }

    //ป้องกัน Error จาก null
    //ถ้าpostData เป็น null -> เข้าเงื่อนไข if โชว์หน้า Loading
    //ดึงข้อมูลเสร็จ setPostData(data) ข้อมูลเปลี่ยนจาก null เป็นค่าจริง
    if (!postData || !postData.post) {
        return (
            <Container>
                <Navbar />
                <div className='p-10 text-center flex-grow'>กำลังโหลดข้อมูลจากระบบ...</div>
                <Footer />
            </Container>
        );
    }

        //หลังจากนั้นเช็คอีกที เงื่อนไขไม่เป็นจริง ข้ามไปทำส่วนของformต่อคือแสดงข้อมูลเดิม

  return (
    <Container>
        <Navbar />
            <div className='flex-grow'>
                <div className='container mx-auto shadow-xl my-10 p-10 rounded-xl'>
                    <Link href="/welcome" className='bg-gray-500 inline-block text-white border py-2 px-3 rounded my-2'>Go Back</Link>
                    <hr className='my-3' />
                    <h3 className='text-xl'>Edit Post</h3>
                    <form onSubmit={handleSubmit}>
                        <input type="text" className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' 
                        placeholder={postData?.post?.title} onChange={(e) => setNewTitle(e.currentTarget.value)} value={newTitle} />
                        <input type="text" className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' 
                        placeholder={postData?.post?.img} onChange={(e) => setNewImg(e.currentTarget.value)} value={newImg} />
                        <textarea className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' name="" id="" 
                        placeholder={postData?.post?.content} onChange={(e) => setNewContent(e.currentTarget.value)} value={newContent} >
                            
                        </textarea>
                        <button type='submit' name='update' className='bg-green-500 text-white border py-2 px-3 rounded text-lg my-2 cursor-pointer'>Update Post</button>
                    </form>
                </div>
            </div>
        <Footer />
    </Container>
  )
}

export default EditPage