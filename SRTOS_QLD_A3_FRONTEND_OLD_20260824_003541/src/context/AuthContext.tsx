import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { accountApi, type Profile } from "@/lib/account-api";

type User = { id:number; email:string };
type AuthValue = {
  user: User | null; profile: Profile | null; loading:boolean;
  refresh:()=>Promise<void>; login:(email:string,password:string)=>Promise<void>;
  register:(email:string,password:string,displayName:string)=>Promise<void>; logout:()=>Promise<void>;
};
const AuthContext=createContext<AuthValue|null>(null);
export function AuthProvider({children}:{children:React.ReactNode}){
  const [user,setUser]=useState<User|null>(null); const [profile,setProfile]=useState<Profile|null>(null); const [loading,setLoading]=useState(true);
  const refresh=useCallback(async()=>{try{const d=await accountApi<{user:User;profile:Profile}>("/api/auth/me");setUser(d.user);setProfile(d.profile)}catch{setUser(null);setProfile(null)}finally{setLoading(false)}},[]);
  useEffect(()=>{void refresh()},[refresh]);
  const login=useCallback(async(email:string,password:string)=>{const d=await accountApi<{user:User;profile:Profile}>("/api/auth/login",{method:"POST",body:JSON.stringify({email,password})});setUser(d.user);setProfile(d.profile)},[]);
  const register=useCallback(async(email:string,password:string,displayName:string)=>{const d=await accountApi<{user:User;profile:Profile}>("/api/auth/register",{method:"POST",body:JSON.stringify({email,password,displayName})});setUser(d.user);setProfile(d.profile)},[]);
  const logout=useCallback(async()=>{try{await accountApi("/api/auth/logout",{method:"POST"})}finally{setUser(null);setProfile(null)}},[]);
  const value=useMemo(()=>({user,profile,loading,refresh,login,register,logout}),[user,profile,loading,refresh,login,register,logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){const v=useContext(AuthContext);if(!v)throw new Error("useAuth must be used inside AuthProvider");return v}
