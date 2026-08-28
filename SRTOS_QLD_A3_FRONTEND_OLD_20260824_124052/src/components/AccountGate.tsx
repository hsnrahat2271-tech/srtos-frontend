import { Link } from "@tanstack/react-router";
import { useAuth } from "@/context/AuthContext";
export default function AccountGate({children}:{children:React.ReactNode}){
 const {user,loading}=useAuth();
 if(loading)return <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted-foreground">Checking your session…</div>;
 if(!user)return <div className="mx-auto max-w-xl px-4 py-10"><div className="srtos-card p-5"><h1 className="text-xl font-bold">Sign in required</h1><p className="mt-2 text-sm text-muted-foreground">This section contains personal account data.</p><Link to="/login" className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Sign in</Link></div></div>;
 return <>{children}</>;
}
