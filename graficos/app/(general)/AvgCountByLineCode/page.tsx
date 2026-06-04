'use client';
import { getAvgCountByLineCode } from '@/app/Servicios/api'
import React, { useState ,useEffect} from 'react'
import { Line } from 'react-chartjs-2'

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
  } from 'chart.js';

  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
  );
  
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
    },
    {
      label: 'Cantidad de Productos',
      data: [],
      backgroundColor: 'rgba(255, 99, 132, 0.2)',
      borderColor: 'rgba(255, 99, 132, 1)',
      borderWidth: 1,
    }
    ]
  })


  useEffect(() => {

    getAvgCountByLineCode()
    .then((data) => {


        const labels = data.map((item: any) => item.lineCode);
        const promedioValor = data.map((item: any) => item.promedio_valor);
        const cantidadProductos = data.map((item: any) => item.cantidad_productos);

      setChartData({
        labels:labels,
        datasets: [
          {
            label: 'Promedio de Valor',
            data: promedioValor,
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1,
          },
          {
            label: 'Cantidad de Productos',
            data: cantidadProductos,
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1,
          }
        ]
      })
    })
  }, [])

  return (
    <div>
     <Line data={chartData} />
    </div>
  )
}
