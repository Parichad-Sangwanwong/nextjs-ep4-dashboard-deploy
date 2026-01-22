import Post from "../../../../../models/post";
import { connectMongoDB } from "../../../../../lib/mongodb";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest, {params}: any) {
    const {id} = await params;
    await connectMongoDB();
    const post = await Post.findOne({_id: id});
    return NextResponse.json({post}, {status: 200});
}

export async function PUT(req: Request, {params}: any) {

    const {id} = await params;
    const {newTitle: title, newImg: img, newContent: content} = await req.json();

    //เรียกใช้การเชื่อมต่อฐานข้อมูล
    await connectMongoDB();
    await Post.findByIdAndUpdate(id, {title, img, content});
    return NextResponse.json({message: "Post updated"}, {status: 200})

}