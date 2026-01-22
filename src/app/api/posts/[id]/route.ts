import { connectMongoDB } from "../../../../../lib/mongodb";
import Post from "../../../../../models/post";
import { NextRequest, NextResponse } from "next/server";

// รับค่า req params
export async function GET(req: NextRequest, { params }: any) {

    const { id } = await params; 
    
    await connectMongoDB();
    // ดึงค่า post เก่ามา หาค่า id
    const post = await Post.findOne({ _id: id });
    
    // ถ้าเจอจะส่งค่า post มา
    return NextResponse.json({ post }, { status: 200 })
}

export async function PUT(req: Request, { params }: any) {

    const { id } = await params; 
    
    // ดึงค่าใหม่จาก Body (ชื่อตัวแปรฝั่งซ้ายต้องตรงกับที่ Frontend ส่งมา)
    const { newTitle: title, newImg: img, newContent: content } = await req.json();
    
    await connectMongoDB();
    
    // อัปเดตข้อมูลโดยใช้ id และค่าใหม่
    await Post.findByIdAndUpdate(id, { title, img, content });
    
    return NextResponse.json({ message: "Post updated" }, { status: 200 })
}