import React, { createContext, useCallback, useEffect, useState } from 'react';
import { apiClient } from '../services/api';
export const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [user,setUser]=useState(null); const [loading,setLoading]=useState(true); const [token,setToken]=useState(null);
  const logout=useCallback(()=>{localStorage.removeItem('token');setToken(null);setUser(null);},[]);
  const refreshUser=useCallback(async()=>{const saved=localStorage.getItem('token');if(!saved){setLoading(false);return null;}const r=await apiClient.getProfile();if(r.profile){setToken(saved);setUser({...r.profile,token:saved});setLoading(false);return r.profile;}logout();setLoading(false);return null;},[logout]);
  useEffect(()=>{void refreshUser();const expired=()=>logout();window.addEventListener('srtos-auth-expired',expired);return()=>window.removeEventListener('srtos-auth-expired',expired);},[refreshUser,logout]);
  const accept=async(response)=>{if(response?.user?.token){localStorage.setItem('token',response.user.token);setToken(response.user.token);setUser(response.user);return{success:true,user:response.user};}return{success:false,error:response?.error||'Authentication failed'};};
  const login=async(email,password)=>accept(await apiClient.login(email,password));
  const register=async(email,password,firstName,lastName)=>accept(await apiClient.register(email,password,firstName,lastName));
  return <AuthContext.Provider value={{user,loading,token,login,register,logout,refreshUser}}>{children}</AuthContext.Provider>;
}
