"use client"

import React, {useState, useEffect} from 'react'
import AdminNav from './components/AdminNav'
import Container from './components/Container'
import Footer from './components/Footer'
import SideNav from './components/SideNav'
import Content from './components/Content'

import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'

function AdminPage() {

  const{data: session} = useSession();
  //เช็คว่าถ้าไม่มีsessionให้กลับไปหน้าlogin
  if (!session) redirect("/login");

  //เช็คถ้ามีuserแต่roleไม่เท่ากับadminให้กลับไปหน้าwelcome ไม่ให้คนที่ไม่ใช่adminเข้ามาหน้านี้
  if ((session?.user as any)?.role !== "admin") {
    redirect("/welcome");
  }

  //สร้างstate
  const [totalUsersData, setTotalUsersData] = useState([]);
  const [totalPostsData, setTotalPostsData] = useState([]);

  console.log(totalUsersData);
  console.log(totalPostsData);

  const getTotalUsers = async () => {
    try {

      const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/totalusers`, {
        cache: "no-store"
      })

      if (!res.ok) {
        throw new Error("Failed to fecth user");
      }

      const data = await res.json();
      //เข้าถึงข้อมูลtotalUsersที่ส่งมาจากหน้าtotalusers
      setTotalUsersData(data.totalUsers);

    } catch(error) {
      console.log("Error loading users: ", error);
    }
  }

  const getTotalPosts = async () => {
    try {

      const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/totalposts`, {
        cache: "no-store"
      })

      if (!res.ok) {
        throw new Error("Failed to fecth posts");
      }

      const data = await res.json();

      //เข้าถึงข้อมูลtotalPostsที่ส่งมาจากหน้าtotalposts
      setTotalPostsData(data.totalPosts);

    } catch(error) {
      console.log("Error loading posts: ", error);
    }
  }

  useEffect(() => {
    getTotalUsers();
    getTotalPosts();
  },[])



  return (
    <Container>
      {/* ส่งsessionไปที่AdminNav */}
      <AdminNav session = {session} />
      <div className='flex-grow'>
        <div className='container mx-auto'>
          <div className='flex justify-between mt-10'>
            <SideNav />
            <Content totalUsersData = {totalUsersData} totalPostsData = {totalPostsData} />
          </div>
        </div>

      </div>
      <Footer />
    </Container>
  )
}

export default AdminPage