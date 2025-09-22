import React, { useState } from 'react' 

import user from '../Assets/images/user.png'
import logo from '../Assets/images/logo.png'
import { useNavigate } from 'react-router-dom';


const Header = () => { 
    let navigate = useNavigate();
    const [dropMenu, setDropMenu] = useState(false);


    const signout = () => {
        localStorage.removeItem('token');
        navigate("/");
        window.location.reload()
    }

    return ( 
        <div className="header-wrapper flex bg-white justify-between px-4">
            <div className="flex items-center">
                <div className="logo flex justify-center">
                    <img src={logo} alt='' />
                </div>
                <div className="mx-0 sm:mx-3">
                    <button 
                        className="strokeLinecap menu-toggle cursor-pointer text-gray-500 align-middle focus:outline-none" 
                        type="button"
                    >
                        <svg fill="#828794" xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 48 48" width="20px" height="20px">
                            <path d="M 5.5 9 A 1.50015 1.50015 0 1 0 5.5 12 L 42.5 12 A 1.50015 1.50015 0 1 0 42.5 9 L 5.5 9 z M 5.5 22.5 A 1.50015 1.50015 0 1 0 5.5 25.5 L 42.5 25.5 A 1.50015 1.50015 0 1 0 42.5 22.5 L 5.5 22.5 z M 5.5 36 A 1.50015 1.50015 0 1 0 5.5 39 L 42.5 39 A 1.50015 1.50015 0 1 0 42.5 36 L 5.5 36 z"/>
                        </svg>
                    </button>
                </div>
                <div className="relative text-gray-600 search-bar mx-3 sm:flex hidden">
                    <input 
                        className="bg-purple-50 bg-gray-100 h-10 px-5 pr-10 rounded-full text-sm focus:outline-none" 
                        type="search" 
                        name="search" 
                        placeholder="Search" 
                    />
                    <button className="absolute right-0 top-0 mt-2 mr-4 focus:outline-none" type="submit"></button>   
                </div>
            </div>
            <div className="flex items-center">
                <div className="relative inline-block text-left">
                    <div>
                        <button 
                            id="headlessui-menu-button-1" 
                            type="button" 
                            aria-haspopup="true" 
                            aria-expanded="false" 
                            className="btn btn-sm hover:bg-gray-100 rounded badge-top-container inline-flex justify-center w-full px-4 py-2 text-sm font-medium"
                        >
                            <i className="i-Bell text-xl header-icon text-gray-800"></i>
                        </button>
                    </div>
                </div>
                <div className="relative inline-block text-left">
                    <div>
                        <button 
                            id="headlessui-menu-button-3" 
                            onClick={()=> setDropMenu(!dropMenu)} 
                            type="button" 
                            aria-haspopup="true" 
                            aria-expanded="false" 
                            className="inline-flex justify-center w-full px-4 py-2 text-sm font-medium"
                        >
                            <img className="avatar rounded-full h-10 w-10" src={user} alt="" />
                        </button>
                    </div>
                {
                    dropMenu && 
                    <div className="absolute right-0 w-44 mt-2 overflow-hidden origin-top-right bg-white rounded-md drop-shadow-md focus:outline-none">
                        <div className="">
                            <button className="hover:bg-gray-200 hover:text-white text-gray-900 group flex  items-center w-full px-4 py-2 text-sm bg-white" id="headlessui-menu-item-5"> Settings </button>
                            <button 
                                className="hover:bg-gray-200 hover:text-white text-gray-900 group flex  items-center w-full px-4 py-2 text-sm bg-white" 
                                id="headlessui-menu-item-6" 
                                role="menuitem"
                                onClick={signout}
                            > 
                                Sign Out 
                            </button>
                        </div>
                    </div>
                }
                </div>
            </div>
        </div> 
)
} 


export default Header