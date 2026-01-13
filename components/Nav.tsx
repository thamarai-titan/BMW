'use client';

import { Menu } from "lucide-react";

export default function Nav(){
    return (
        <>
            <div className="">
                <nav className="w-full flex justify-between items-center fixed top-0 left-0 z-50 px-4 py-4 sm:p-8 text-white">
                <div className="text-xl sm:text-2xl">
                    BMW.
                </div>
                <div>
                    <Menu/>
                </div>
            </nav>
            </div>
        </>
    );
}