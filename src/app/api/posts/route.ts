import { connectMongoDB } from "../../../../lib/mongodb";
import Post from "../../../../models/post";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req : Request) {
    //รับค่ามา แล้วแปลงข้อมูลเป็นjavascript
    const {title, img, content, userEmail} = await req.json();
    //เชื่อมต่อฐานข้อมูล
    await connectMongoDB();
    //เพิ่มข้อมูลลงฐานข้อมูล
    await Post.create ({title, img, content, userEmail});
    return NextResponse.json({message: "Post created"}, {status: 201});
}

export async function GET(req: NextRequest) {
    //เอาemailไปmatchข้อมูลในฐานข้อมูลว่าpostนั้นตรงกับuseremailคนไหนถ้าตรงก็ดึงข้อมูลpostมา
    //get("email") คือรับค่าที่ยิงมาจาก welcome/page.ts
    const userEmail = req.nextUrl.searchParams.get("email");
    await connectMongoDB();
    //เรียกใช้Postจากmodels/post.ts เพื่อหาpostที่มีuser emailที่matchกัน
    const posts = await Post.find({userEmail: userEmail})
    return NextResponse.json({posts});
}

export async function DELETE(req: NextRequest) {

    //สร้างตัวแปรเพื่อรับค่าid
    const id = req.nextUrl.searchParams.get("id");
    await connectMongoDB();
    await Post.findByIdAndDelete(id);
    return NextResponse.json({message:"Post Delete"}, {status: 200});
}