'use client';
import { getAvgValueCurrency } from '@/app/Servicios/api';
import { Bar } from 'react-chartjs-2';
import React, { useEffect, useState } from 'react'

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
  } from 'chart.js';

  
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
)

export default function page() {

  const [chartData,setChartData] = useState({
    labels: [],
    datasets: [

        {
            label: 'Promedio de Valor',
            data: [],
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1,
        }
    ]
  });


  useEffect(() => {

    getAvgValueCurrency()
      .then((data) => {

        const labels = data.map((item: any) => item.valueCurrency);
        const promedios = data.map((item: any) => item.promedio);

        setChartData({
            labels: labels,
            datasets: [
                {
                    label: 'Promedio de Valor',
                    data: promedios,
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1,
                }
            ]
        })
     
    });

    
  }, []);


  return (
    <div>
        <Bar data={chartData} />
    </div>
  )
}
