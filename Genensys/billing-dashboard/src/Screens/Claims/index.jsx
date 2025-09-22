import axios from 'axios';
import React, { useEffect, useState, useRef } from 'react'
import { useLocation } from 'react-router-dom';
import ReactMonthPicker from "react-month-picker";
import "react-month-picker/css/month-picker.css";
import './index.css'

const Index = () => {

    const params = useLocation();
    const [apiResData, setApiResData] = useState('');
    const [monthGet, setMonthGet] = useState('');
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();
    const [value, setValue] = useState({ year: currentYear, month: currentMonth });
    const monthPickerRef = useRef(null);
    
    useEffect(() => {
    
        if(params.state == null){
            getAppi(currentMonth, currentYear);
        }else if (params.state != null) {
            getAppi(params.state, currentYear);
        }

    }, []);

    const getAppi = async (month, year) => {
        console.log(month, year);
        try {
            const response = await axios({
                method : 'POST',
                headers: {
                    'Authorization': localStorage.getItem('token'),
                },
                data : {
                    "month": month,
                    "year": new Date().getFullYear()
                },
                url : 'https://emrtest.genensys.com/therapy/getClaimDetails'
            });
            params.state = null
            setApiResData(response?.data?.data);
        } catch (error) {
            console.log(error);
        }
    }

    const handleSubmit = (e)=>{
        const splitArray = monthGet.split("-");
        console.log(splitArray);
        // getAppi(splitArray[1], splitArray[0]);
    }

    const showPicker = () => {
        if (monthPickerRef && monthPickerRef.current) {
            // console.log(monthPickerRef.current);
            monthPickerRef.current.show();
        }
    };
  
    const hidePicker = () => {
        if (monthPickerRef && monthPickerRef.current) {
            monthPickerRef.current.dismiss();
        }
    };
  
    const handlePickerChange = (...args) => {
        setValue({ year: args[0], month: args[1] });
        getAppi(args[1], args[0]);
        if (args[1] < 13) {
            hidePicker()
        }
    };

    const lang = {
        months: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec"
        ],
        from: "From",
        to: "To"
    };
 
    return (
    <div className="container">
    <div className="grid grid-cols-12 gap-4 dashboards-cards">
        <div className="col-span-12">
            <div className="card mb-4 p-6 bg-white">
                    <div className="card-body">
                        <div className="MonthYearPicker mb-10">
                            <button 
                                type="button" 
                                className="btn bg-primary-100 px-5 py-2 rounded-md text-white" 
                                onClick={showPicker}
                            >
                                Select Date
                            </button>

                            <ReactMonthPicker
                                lang={lang.months}
                                years={20}
                                ref={monthPickerRef}
                                onChange={handlePickerChange}
                                value={value}
                                onDismiss={hidePicker}
                            />
                        </div>
                        {/* <div className='flex justify-between mb-10'>
                            <div>
                            <input 
                                className="bg-purple-50 bg-gray-100 h-10 px-5 pr-10 rounded-md text-sm focus:outline-none" 
                                type="date" 
                                name="month"  
                                placeholder='yyyy-mm'
                                onChange={(e)=> setMonthGet(e.target.value)}
                                value={monthGet}
                            />
                            </div>
                            <div>
                                <button 
                                    className="btn bg-primary-100 px-5 py-2 rounded-md text-white" 
                                    type="button"
                                    onClick={handleSubmit}
                                >
                                    Submit
                                </button>
                            </div>
                        </div> */}
                        <div className="-my-2 py-2 overflow-x-auto pr-10 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
                            <div className="align-middle inline-block min-w-full shadow overflow-hidden bg-white shadow-dashboard px-8 pt-3 rounded-bl-lg rounded-br-lg">
                                <table className="min-w-full basic-table">
                                    <thead>
                                        <tr>
                                            {/* <th>ID</th> */}
                                            <th>Date of birth</th>
                                            <th>First Name</th>
                                            <th>Last Name</th>
                                            <th>Encounter Date</th>
                                            <th>Charged</th>
                                            <th>Expected</th>
                                            <th>Paid</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white">
                                        <>
                                        { apiResData && apiResData?.map((item, index)=> { 
                                                return(
                                                    <tr key={index}>
                                                        <td>{item?.dateOfBirth}</td>
                                                        <td>{item?.firstname}</td>
                                                        <td>{item?.lastname}</td>
                                                        <td>{item?.encounterDate}</td>
                                                        <td>{item?.charged}</td>
                                                        <td>{item?.expected}</td>
                                                        <td>{item?.paid}</td>
                                                    </tr>
                                                )
                                            })
                                        }
                                    </>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
            </div>
        </div>
    </div>
    </div>
    )
}

export default React.memo(Index)