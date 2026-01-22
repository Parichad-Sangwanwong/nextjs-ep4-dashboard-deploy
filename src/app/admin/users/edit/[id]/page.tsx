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
function AdminEditUserPage({params}: { params: Promise<{ id: string }> }) {

    const {data: session} = useSession();
    if(!session) redirect("/login");
        
    //เช็คถ้ามีuserแต่roleไม่เท่ากับadminให้กลับไปหน้าwelcome ไม่ให้คนที่ไม่ใช่adminเข้ามาหน้านี้
    if ((session?.user as any)?.role !== "admin") {
        redirect("/welcome");
    }

    //รับค่าparamsแบบเป็นpromiseคือเหมือนรับตั๋วมาในตั๋วนั้นบอกว่ามีค่าidมา
    const {id} = React.use(params);

    //สร้างstate
    const [userOldData, setUserOldData] = useState<any>(null);

    //new user data
    const [newName, setNewName] = useState("");
    const [newEmail, setNewEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const router = useRouter();

    const getUserById = async (id: any) => {
        try {

            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/totalusers/${id}`, {
                method: "GET",
                cache: "no-store"
            })

            if (!res.ok) {
                throw new Error("Failed to fetch users")
            }

            const data = await res.json();
            //update state
            setUserOldData(data.user);

        } catch(error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getUserById(id);
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {

            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/totalusers/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({newName, newEmail, newPassword})

            })

            if(!res.ok) {
                throw new Error("Failed to update user");
            }

            router.refresh();
            router.push("/admin/users");

        } catch(error) {
            console.log(error);
        }
    }

    //ป้องกัน Error จาก null
    //ถ้าpostData เป็น null -> เข้าเงื่อนไข if โชว์หน้า Loading
    //ดึงข้อมูลเสร็จ setPostData(data) ข้อมูลเปลี่ยนจาก null เป็นค่าจริง
    if (!userOldData) {
    return (
        <Container>
            <AdminNav />
            <div className='p-10 text-center flex-grow'>กำลังโหลดข้อมูลจากระบบ...</div>
            <Footer />
        </Container>
    );
}

        //หลังจากนั้นเช็คอีกที เงื่อนไขไม่เป็นจริง ข้ามไปทำส่วนของformต่อคือแสดงข้อมูลเดิม


  return (
    <Container>
        <AdminNav session = {session} />
            <div className='flex-grow'>
                <div className='container mx-auto shadow-xl my-10 p-10 rounded-xl'>
                    <Link href="/admin/users" className='bg-gray-500 inline-block text-white border py-2 px-3 rounded my-2'>Go Back</Link>
                    <hr className='my-3' />
                    <h3 className='text-xl'>Admin Edit User Page</h3>
                    <form onSubmit={handleSubmit}>
                        <input type="text" className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' placeholder={userOldData?.name} onChange={(e) => setNewName(e.target.value)} value={newName} />
                        <input type="Email" className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' placeholder={userOldData?.email} onChange={(e) => setNewEmail(e.target.value)} value={newEmail}  />
                        <input type="password" className='w-[300px] block bg-gray-200 border-gray-200 py2 px-3 rounded text-lg my-2' placeholder={userOldData?.password} onChange={(e) => setNewPassword(e.target.value)} value={newPassword}  />
                        <button type='submit' name='update' className='bg-green-500 text-white border py-2 px-3 rounded text-lg my-2 cursor-pointer'>Update User</button>
                    </form>
                </div>
            </div>
        <Footer />
    </Container>
  )
}

export default AdminEditUserPage