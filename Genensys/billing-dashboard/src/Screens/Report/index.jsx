import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react'
import { DownloadTableExcel } from 'react-export-table-to-excel';

import ExcelIcon from '../../Assets/svg/excel.svg'

const Report = () => {

    const [lastYearData, setLastYearData] = useState([]);
    const [currentYearData, setCurrentYearData] = useState([]);
    const lastYearTableRef = useRef(null);
    const currentYearTableRef = useRef(null);

    useEffect(() => {
        const year = new Date().getFullYear();
        getDataByApi(year - 1, 'last-year');
        getDataByApi(year, 'current-year');
    }, [])

    const getDataByApi = async (year, status) => {
        try {
            const response = await axios({
                method: 'GET',
                headers: {
                    'Authorization': localStorage.getItem('token'),
                },
                url: `https://emrtest.genensys.com/therapy/testingReport?startDate=${year}`
            });
            if (response?.status === 200 && response?.data?.monthlyData.length > 0) {
                // Sort the data by the "month" field
                const data = response?.data?.monthlyData?.[0].sort((a, b) => new Date(a.month) - new Date(b.month));
                if (status === 'last-year') {
                    setLastYearData(data);
                } else {
                    setCurrentYearData(data);
                }
            }
        } catch (error) {
            console.log(error);
        }
    }


    return (
        <div className="">
            <div className="grid grid-cols-12 gap-4 dashboards-cards">
                <div className="col-span-12">
                    <div className="card mb-4 p-6 bg-white">
                        <div className="card-body">
                            <div className='flex items-center justify-between mb-4'>
                                <div className="card-title"><b>Report {new Date().getFullYear() - 1}</b></div>
                                <DownloadTableExcel
                                    filename={`Report ${new Date().getFullYear()}`}
                                    sheet="Report"
                                    currentTableRef={lastYearTableRef.current}
                                >

                                    <button className='flex items-center'>
                                        <img src={ExcelIcon} width={30} />
                                        Export excel
                                    </button>

                                </DownloadTableExcel>
                            </div>
                            <div style={{ height: '350px' }} className='overflow-auto'>
                                <table className="min-w-full basic-table" ref={lastYearTableRef}>
                                    <thead>
                                        <tr>
                                            <th>Month</th>
                                            <th>OT Eval</th>
                                            <th>OT Therapy</th>
                                            <th>PT Eval</th>
                                            <th>PT Therapy</th>
                                            <th>Speech Eval</th>
                                            <th>Speech Therapy</th>
                                            <th>Cancelation Percentage</th>
                                            <th>Cancelation</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white">
                                        <>
                                            {lastYearData.length > 0 && lastYearData?.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item['month']}</td>
                                                    <td>{item['OTEval']}</td>
                                                    <td>{item['OTTherapy']}</td>
                                                    <td>{item['PTEval']}</td>
                                                    <td>{item['PTTherapy']}</td>
                                                    <td>{item['SpeechEval']}</td>
                                                    <td>{item['SpeechTherapy']}</td>
                                                    <td>{item['cancelationPercentage']}</td>
                                                    <td>{item['cancelations']}</td>
                                                    <td>{item['Total']}</td>
                                                </tr>
                                            ))
                                            }
                                        </>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div className="card mb-4 p-6 bg-white">
                        <div className="card-body">
                            <div className='flex items-center justify-between mb-4'>
                                <div className="card-title"><b>Report {new Date().getFullYear()}</b></div>
                                <DownloadTableExcel
                                    filename={`Report ${new Date().getFullYear()}`}
                                    sheet="Report"
                                    currentTableRef={currentYearTableRef.current}
                                >

                                    <button className='flex items-center'>
                                        <img src={ExcelIcon} width={30} />
                                        Export excel
                                    </button>

                                </DownloadTableExcel>
                            </div>
                            <div style={{ height: '350px' }} className='overflow-auto'>
                                <table className="min-w-full basic-table" ref={currentYearTableRef}>
                                    <thead>
                                        <tr>
                                            <th>Month</th>
                                            <th>OT Eval</th>
                                            <th>OT Therapy</th>
                                            <th>PT Eval</th>
                                            <th>PT Therapy</th>
                                            <th>Speech Eval</th>
                                            <th>Speech Therapy</th>
                                            <th>Cancelation Percentage</th>
                                            <th>Cancelation</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white">
                                        <>
                                            {currentYearData.length > 0 && currentYearData?.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item['month']}</td>
                                                    <td>{item['OTEval']}</td>
                                                    <td>{item['OTTherapy']}</td>
                                                    <td>{item['PTEval']}</td>
                                                    <td>{item['PTTherapy']}</td>
                                                    <td>{item['SpeechEval']}</td>
                                                    <td>{item['SpeechTherapy']}</td>
                                                    <td>{item['cancelationPercentage']}</td>
                                                    <td>{item['cancelations']}</td>
                                                    <td>{item['Total']}</td>
                                                </tr>
                                            ))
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
    )
}

export default Report