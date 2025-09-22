import React from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import '../App.css'
import Header from "../Components/Header";
import Sidebar from "../Components/Sidebar";
import Dashboard from '../Screens/Dashboard/index';
import Claims from '../Screens/Claims/index';
import Patients from '../Screens/Patients/index';
import Report from '../Screens/Report';

const HomeScreens = () => {
  return (
    <>
    <BrowserRouter>
      <div className='main-configration-wrapper'>
        <Header />
        <Sidebar /> 
        <div className='main-content-wrapper'>
          <Routes>
              <Route index path="/dashboard" element={<Dashboard />} />
              <Route path="/claims" element={<Claims />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/report" element={<Report />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
    </>
  )
}

export default HomeScreens