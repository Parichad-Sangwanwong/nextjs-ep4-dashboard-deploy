import { NextRequest, NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import User from "../../../../models/user";
import bcrypt from "bcryptjs";  //packageที่ใช้เข้ารหัส

export async function POST(req: Request) {
    try {
        // รับค่าname, email, passwordโดยดึงมาจากreq
        const {name, email, password} = await req.json();
        // console.log("Name: ",name);
        // console.log("Email: ",email);
        // console.log("Password: ",password);

        const hashedPassword = await bcrypt.hash(password, 10)
        //เรียกใช้การเชื่อมต่อฐานข้อมูล
        await connectMongoDB();
        //เพิ่มข้อมูลลงฐานข้อมูล ดึงUserจากmodels/user 
        await User.create({name, email, password: hashedPassword});

        return NextResponse.json({message: "User registered."}, {status: 201})

    } catch(error) {
        console.error("DEBUG ERROR:", error);
        return NextResponse.json({ message: "An error occured while registrating the user."}, {status: 500});
    }
    
}