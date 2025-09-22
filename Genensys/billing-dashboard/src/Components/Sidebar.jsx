import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
        <div className="side-content-wrap">
            <div className="sidebar-left">
                <ul className="navigation-left mb-20">
                    <li className="nav-item" data-item="dashboard">
                        <NavLink to='/dashboard'>
                            <i className="i-Bar-Chart text-3xl"></i>
                            <p className='mt-2 text-sm'>Dashboard</p>
                        </NavLink>
                    </li>
                    <li className="nav-item" data-item="apps">
                        <NavLink to='/claims'>
                            <i className="i-Wallet text-3xl"></i>
                            <p className='mt-2 text-sm'>Claims</p>
                        </NavLink>
                    </li>
                    <li className="nav-item" data-item="components">
                        <NavLink to='/patients'>
                            <i className="i-Find-User text-3xl"></i>
                            <p className='mt-2 text-sm'>Patients</p>
                        </NavLink>
                    </li>
                    <li className="nav-item" data-item="components">
                        <NavLink to='/report'>
                            <i className="i-File-Excel text-3xl"></i>
                            <p className='mt-2 text-sm'>Report</p>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Sidebar