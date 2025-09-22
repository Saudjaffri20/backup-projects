import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useNavigate } from "react-router-dom";
 
const Dashboard = () => {
    let navigate = useNavigate();

    const [apiResData, setApiResData] = useState('');

    useEffect(() => {
        getAppi();
    }, []);

    const getAppi = async ()=> {
        try {
            const response = await axios({
                method : 'GET',
                headers: {
                    'Authorization': localStorage.getItem('token'),
                },
                url : 'https://emrtest.genensys.com/therapy/therapyExpected'
            });
            setApiResData(response.data);
        } catch (error) {
            console.log(error);
        }
    }
    
    const handleClick = (data, index) => {
        let monthName;
        switch (data.name.toLowerCase()) {
            case 'january':
              monthName = "01"
              break;
            case 'febuary':
              monthName = "02"
              break;
            case 'march':
              monthName = "03"
              break;
            case 'april':
              monthName = "04"
              break;
            case 'may':
              monthName = "05"
              break;
            case 'june':
              monthName = "06"
              break;
            case 'july':
              monthName = "07"
              break;
            case 'august':
              monthName = "08"
              break;
            case 'september':
              monthName = "09"
              break;
            case 'october':
              monthName = "10"
              break;
            case 'november':
              monthName = "11"
              break;
            case 'december':
              monthName = "12"
              break;
          }
          navigate("/claims", { state : monthName });
    };
 
  return (
    <div className="container">
        <div className="grid grid-cols-12 gap-4 dashboards-cards">
            <div className="
                    col-span-12
                    xl:col-span-3
                    lg:col-span-6
                    md:col-span-6
                    sm:col-span-6
            ">
                <div className="card flex flex-col bg-white dark:bg-gray-800 dark:text-white p-5">
                    <div className="card-body">
                        <div className="flex align-center">
                            <i className="i-Add-User text-6xl text-purple-200"></i>
                            <div className="m-auto">
                                <p className="text-gray-400">New Patients</p>
                                <p className="text-xl text-primary">{apiResData?.newpatients}</p>
                            </div>  
                        </div>
                    </div>
                </div>
            </div>
            <div className="
                    col-span-12
                    xl:col-span-3
                    lg:col-span-6
                    md:col-span-6
                    sm:col-span-6
            ">
                <div className="card flex flex-col bg-white dark:bg-gray-800 dark:text-white p-5">
                    <div className="card-body">
                        <div className="flex align-center">
                            <i className="i-Financial text-6xl text-purple-200"></i>
                            <div className="m-auto">
                                <p className="text-gray-400">Claims</p>
                                <p className="text-xl text-primary">{apiResData?.claimsamt}</p>
                            </div>  
                        </div>
                    </div>
                </div>
            </div>
            <div className="
                    col-span-12
                    xl:col-span-3
                    lg:col-span-6
                    md:col-span-6
                    sm:col-span-6
            ">
                <div className="card flex flex-col bg-white dark:bg-gray-800 dark:text-white p-5">
                    <div className="card-body">
                        <div className="flex align-center">
                            <i className="i-Checkout-Basket text-6xl text-purple-200"></i>
                            <div className="m-auto">
                                <p className="text-gray-400">Days to Bill</p>
                                <p className="text-xl text-primary">{apiResData?.daystoBill}</p>
                            </div>  
                        </div>
                    </div>
                </div>
            </div>
            <div className="
                    col-span-12
                    xl:col-span-3
                    lg:col-span-6
                    md:col-span-6
                    sm:col-span-6
            ">
                <div className="card flex flex-col bg-white dark:bg-gray-800 dark:text-white p-5">
                    <div className="card-body">
                        <div className="flex align-center">
                            <i className="i-Money-2 text-6xl text-purple-200"></i>
                            <div className="m-auto">
                                <p className="text-gray-400">Days in AR</p>
                                <p className="text-xl text-primary">{apiResData?.daystoPay}</p>
                            </div>  
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-span-12">
                <div className="card flex flex-col bg-white dark:bg-gray-800 dark:text-white p-5">
                    <div className="card-body">
                        <div className="flex align-center">
                            <div style={{ width: '100%' }} className='pt-5'>
                                <ResponsiveContainer width="100%" height={400}>
                                    <BarChart width={150} data={apiResData?.chart}>
                                    <CartesianGrid vertical={false} />
                                        <XAxis tickLine={false}  dataKey='name' />
                                        <YAxis />
                                        <Tooltip cursor={false} />
                                        <Legend />
                                        <Bar dataKey="Charges" fill='#db4437' onClick={handleClick} />
                                        <Bar dataKey="Expected" fill='#4285f4' onClick={handleClick} />
                                        <Bar dataKey="Payment" fill='#f4b400' onClick={handleClick} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-span-12 xl:col-span-12 lg:col-span-12">
                <div className="card flex flex-col bg-white dark:bg-gray-800 dark:text-white px-5 py-8">
                    <div className="card-body">
                        <div className="card-title mb-2">Top 5 CPTS</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Dashboard;