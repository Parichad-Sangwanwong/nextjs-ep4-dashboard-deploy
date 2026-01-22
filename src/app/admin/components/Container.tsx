import React from 'react'


interface ContainerProps {
  children: React.ReactNode; // รับได้ทุกอย่างที่ Render ได้
}
//childrenคือcomponentลูก
function Container ({children} : ContainerProps) {
  return (
    <div className='flex flex-col min-h-screen'>
        {children}
    </div>
  )
}

export default Container