import { connectMongoDB } from "../../../../../lib/mongodb";
import User from "../../../../../models/user";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function GET(req: NextRequest, {params}: any) {

    const {id} = await params;
    await connectMongoDB();
    const user = await User.findOne({_id: id});
    return NextResponse.json({user}, {status: 200});
    
}

export async function PUT(req: Request, {params}: any) {

    const {id} = await params;
    const {newName: name, newEmail: email, newPassword: password} = await req.json();

    const hashedPassword = await bcrypt.hash(password, 10)
    //เรียกใช้การเชื่อมต่อฐานข้อมูล
    await connectMongoDB();
    await User.findByIdAndUpdate(id, {name, email, password: hashedPassword});
    return NextResponse.json({message: "User updated"}, {status: 200})

}