import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectMongoDB } from "../../../../../lib/mongodb";
import User from "../../../../../models/user";
import bcrypt from "bcryptjs";


const authOptions = {
    providers: [
            CredentialsProvider({
                name: 'credentials',
                credentials: {},

                //ตรวจสอบสิทธิ์
                async authorize(credentials: any, req) {

                    console.log("CREDENTIALS:", credentials);
                    const {email, password} = credentials;

                    try {
                        //เชื่อมต่อฐานข้อมูล
                        await connectMongoDB();
                        //หาemail
                        const user = await User.findOne({email});

                        //เช็คถ้าไม่มีuserที่ไม่มีemailที่เราหา
                        if(!user) {
                            return null;
                        }
                        //ถ้ามี
                        //เปรียบเทียบ password ที่ใช้loginเข้ามากับpasswordในระบบโดยใช้userเข้าถึงpassword
                        const passwordMatch = await bcrypt.compare(password, user.password);

                        //เช็คถ้าpasswordไม่ไmatch
                        if(!passwordMatch) {
                            return null;
                        }

                        //ถ้ามีuser + passwordmatch
                        return user;

                    }catch(error) {
                        console.log("Error: ",error);
                    }

                }
            })
        ],
        session: {
            strategy: "jwt" as const  //บอกว่าเป็นค่าคงที่ไม่ใช่string
        },
        secret: process.env.NEXTAUTH_SECRET,
        pages: {
            signIn: "/login"
        },

        callbacks: {

            async jwt ({token, user, session}: any) {
                //ถ้ามีuserจะส่งค่าtoken id role
                if (user) {
                    return {
                        ...token,
                        id: user.id,
                        role: user.role
                    }
                }
                return token;  
            },
            async session({session, user, token}: any) {
                //ส่งค่าsession ไปที่user
                return {
                    ...session,
                    user: {
                        ...session.user,
                        //id,roleเอามมาจากที่tokenส่งมา
                        id: token.id,
                        role: token.role
                    }
                }
            }
        }
}

const handler =NextAuth(authOptions);
export {handler as GET, handler as POST};