import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import User from "../../../../models/user";

export async function GET() {
    await connectMongoDB();
    //ค้นหาข้อมูลทั้งหมดในฐานข้อมูล
    const totalUsers = await User.find();
    //ส่งข้อมูลtotalUsersกลับมา
    return NextResponse.json({totalUsers});
}

export async function DELETE (req: NextRequest) {
    const id = req.nextUrl.searchParams.get("id");
    await connectMongoDB();
    await User.findByIdAndDelete(id);
    return NextResponse.json({massage: "User deleted"}, {status: 200})
}