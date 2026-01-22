import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import Post from "../../../../models/post";

export async function GET() {
    await connectMongoDB();
    //ค้นหาข้อมูลทั้งหมดในฐานข้อมูล
    const totalPosts = await Post.find();
    //ส่งข้อมูลtotalPostsกลับมา
    return NextResponse.json({totalPosts});
}

export async function DELETE (req: NextRequest) {
    const id = req.nextUrl.searchParams.get("id");
    await connectMongoDB();
    await Post.findByIdAndDelete(id);
    return NextResponse.json({massage: "Post deleted"}, {status: 200})
}