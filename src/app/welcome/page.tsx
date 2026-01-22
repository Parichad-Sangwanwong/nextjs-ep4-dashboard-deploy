"use client"

import React, {useState, useEffect} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Container from '../components/Contener'
import Link from 'next/link'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import DeleteBtn from './DeleteBtn'


function WelcomePage() {

    //ดึงค่าsessionจากuseSession
    const {data: session} = useSession();

    //เช็คถ้าไม่มีการloginให้กลับไปที่หน้าlogin
    if(!session) redirect('/login');

    console.log(session);

    //เช็คถ้าsession, user, role = admin ให้ไปหน้า admin
    if ((session?.user as any)?.role === "admin") {
    redirect("/admin");
    }

    //สร้าง state ให้ค่าเริ่มต้นเป็นarray ใช้เป็น("")ไม่ได้เนื่องจากtypescripeเตือนว่า.mapใช้ได้แค่กับข้อมูลที่เป็นarray
    const [postData, setPostData] = useState<any[]>([]);


    //ส้รางตัวแปรเก็บค่าจากsession
    const userEmail = session?.user?.email;

    const getPosts = async () => {
        try {
            //ส่งค่าemailจากตัวแปรuserEmailไปที่api/posts
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/posts?email=${userEmail}`, {
                //กำหนดไม่ให้cache เพราะต้องการข้อมูลใหม่ทุกครั้งที่fetch
                cache: "no-store"
            })

            //เช็คถ้าresไม่ok
            if(!res.ok) {
                throw new Error("Failed to fetch posts.");
            }
            //ถ้าok แปลงข้อมูลเป็นjavascriptแล้วเก็บไว้ที่ตัวแปรdata
            const data = await res.json();
            //console.log(data);
            //updateไปที่state
            setPostData(data.posts);

        }catch(error) {
            console.log("Error loading posts:", error)
        }
    }

    useEffect(() => {
        getPosts();
    }, [])

  return (
    <Container>
        <Navbar session={session} />
            <div className='flex-grow'>
                <div className='container mx-auto shadow-xl my-10 p-10 rounded-xl'>
                    <div className='flex justify-between'>
                        <div>
                            <h3 className='text-3xl'>Profile</h3>
                            <p>Welcome, {session?.user?.name}</p>
                            <p>Email: {session?.user?.email}</p>
                        </div>
                        <div>
                            <Link href="/create" className='bg-green-500 text-white border py-2 px-3 rounded-md text-lg my-2'>Create Post</Link>
                        </div>
                    </div>


                    {/* User Post Data */}

                    <div>
                        {/* ถ้ามีข้อมูลจริงจะให้ลูป */}
                        {postData && postData.length > 0 ? (
                            postData.map((val: any) => (
                                <div key={val._id} className='shadow-xl my-10 p-10 rounded-xl'>
                                    <h4 className='text-2xl'>{val.title}</h4>
                                    <Image 
                                    className='my-3 rounded-md' 
                                    src={val.img}
                                    width={300}
                                    height={0}
                                    alt={val.title}
                                    />
                                    <p>
                                        {val.content}
                                    </p>
                                    <div className='mt-5'>
                                        <Link className='bg-gray-500 text-white border py-2 px-3 rounded-md text-lg my-2' href={`/edit/${val._id}`}>Edit</Link>
                                        <DeleteBtn id={val._id} />
                                    </div>

                                </div>
                            ))
                        ) : (
                            <p className='bg-gray-300 py-3 my-3'>
                                You do not have any posts yet.
                            </p>
                        )}
                        
                    </div>

                </div>
            </div>
        <Footer />
    </Container>
  )
}

export default WelcomePage