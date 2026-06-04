'use client';
import { getCountByValueCurrency } from '@/app/Servicios/api'
import React, { useState,useEffect } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
ChartJS.register(ArcElement, Tooltip, Legend);

export default function page() {

  const [chartData,setChartData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: 'Cantidad de Productos',
        data: [] as number[],
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      }
    ]
  })


  useEffect(() => {
    getCountByValueCurrency()
    .then((data) => {

       const labels = data.map((item: any) => item.valueCurrency);
       const cantidad = data.map((item: any) => item.cantidad);


      setChartData({
        labels: labels,



        datasets: [
          {
            label: 'Cantidad de Productos',
            data: cantidad,
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1,
          }
        ]
      })
    })
  }, [])

  return (
    <div>
        <Pie data={chartData} />
    </div>
  )
}
