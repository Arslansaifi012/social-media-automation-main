import { useState } from "react";
import Sidebar from "./Sidebar";
import { Outlet, useLocation } from "react-router-dom";
import { MenuIcon } from "lucide-react";


const pageTitles: Record<string, string> ={
    "/dashboard": "Dashboard",
    "/accounts": "Accounts",
    "/schedule": "Post Schedule",
    "/ai-composer": "AI Composer"
}


const Layout = () => {

    const location = useLocation() ;

    const title = pageTitles[location.pathname] || "SocialAI" ;

    console.log(title);
    

    const [isMobileMenuOpen, setIsMobileOpen] = useState(false) ;


  return (
    <div className="flex h-screen bg-slate-50">

        {isMobileMenuOpen &&  <div className="fixed inset-0 bg-slate-900/50 z-50 md:hidden" onClick={()=>{setIsMobileOpen(false)}}/>}

        <Sidebar isOpen = {isMobileMenuOpen} setIsOpen = {setIsMobileOpen}/>

        <div className="flex-1 flex flex-col overflow-hidden">
            {/*Top Bar */}

            <header className="h-16 bg-white border-slate-200 flex items-center px-4 md:px-8 gap-4">

                <button className="md:hidden p-2 -ml-2 text-slate-200" onClick={()=>{setIsMobileOpen(true)}}>
                    <MenuIcon className="size-6"/>
                </button>

                <div>
                    <h1 className="text-slate-900">{title}</h1>
                    <p className="text-sm text-slate-400 hidden sm:block"> Manage and Automate your social presence </p>
                </div>

            </header>

            <main className="flex-1 overflow-auto p-4 sm:p-6 md:p-8 xl:p-12">

                <Outlet/>

            </main>


        </div>

    </div>
  )
} ;


export default Layout