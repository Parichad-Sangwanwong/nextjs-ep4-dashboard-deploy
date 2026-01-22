"use client"

import React from "react";
import {SessionProvider} from "next-auth/react";


interface AuthProviderProps {
  children: React.ReactNode; // รับได้ทุกอย่างที่ Render ได้
}

export const AuthProvider = ({children} : AuthProviderProps) => {
    return <SessionProvider>{children}</SessionProvider>;
};