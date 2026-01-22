import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import User from "../../../../models/user";

export async function POST(req: Request) {
    try {
        //เชื่อมต่อฐานข้อมูล
        await connectMongoDB();
        //รับค่าemail ดึงมาจาก req
        const {email} = await req.json();
        //ดึงmodels/userมาและใช้findOneส่งค่าemail แล้วใช้selectเลือกค่าid
        const user = await User.findOne({email}).select("_id");
        console.log("User: ", user)

        return NextResponse.json({user})

    } catch(error) {
        console.log(error);
    }
}