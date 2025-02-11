"use client";

import React, { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { CallKpi, TrendInterface } from "@/services/kpiServices";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
  },
};

let defaultData = {
  labels: ["me", "me"] as string[],
  datasets: [
    {
      data: [65, 59, 80, 81, 56, 55, 40],
    },
  ],
};

const day: string[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const TrendKpi = () => {
  const [data, setData] = useState<TrendInterface | null>(null);

  useEffect(() => {
    async function fetchData() {
      const result = await CallKpi<TrendInterface>("trend");
      setData(result);
    }
    fetchData();
  }, []);

  return (
    <Line
      options={options}
      data={(() => {
        console.log(data);
        if (data) {
          defaultData.labels = [] as string[];
          defaultData.datasets = [];

          let elements: number[] = [];
          for (let i = 0; i < 7; i++) {
            let date = new Date();
            date.setDate(date.getDate() - i);
            defaultData.labels.push(day[date.getDay()]);
            elements.push(data[`day${i}`]);
          }
          defaultData.datasets.push({ data: elements });
        }
        return defaultData;
      })()}
    />
  );
};
