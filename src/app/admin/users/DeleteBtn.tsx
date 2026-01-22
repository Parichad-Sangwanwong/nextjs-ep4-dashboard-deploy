"use client"

import React from 'react'

//รับค่าid
function DeleteBtn({id}: any) {

    const handleDelete = async () => {
        const confirmed = confirm("Are you sure?");

        if(confirmed) {
            //ส่งค่าidที่รับมาไปที่api/totalusers
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/totalusers?id=${id}`, {
                method: "DELETE"
            })
            //ถ้าfetchได้ให้reloadหน้าเว็บ
            if(res.ok) {
                window.location.reload();
            }
        }
    }
  return (
    <a onClick={handleDelete} className='bg-red-500 text-white border py-2 px-3 rounded-md text-lg my-2 cursor-pointer'>
        Delete
    </a>
  )
}

export default DeleteBtn