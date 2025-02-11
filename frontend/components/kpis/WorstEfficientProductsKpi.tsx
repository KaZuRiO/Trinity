"use client";

import React, { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { CallKpi, MostEfficientItem } from "@/services/kpiServices";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
  },
};

let defaultData = {
  labels: [],
  datasets: [
    {
      label: "Dataset 1",
      data: [65, 59, 80, 81, 56, 55, 40],
      backgroundColor: "rgba(255, 99, 132, 0.5)",
    },
    {
      label: "Dataset 2",
      data: [28, 48, 40, 19, 86, 27, 90],
      backgroundColor: "rgba(53, 162, 235, 0.5)",
    },
  ],
};

export const WorstEfficientProductsKpi = () => {
  const [data, setData] = useState<MostEfficientItem[] | null>(null);

  useEffect(() => {
    async function fetchData() {
      const result = await CallKpi<MostEfficientItem[]>(
        "worst_efficient_products"
      );
      setData(result);
    }
    fetchData();
  }, []);

  return (
    <Bar
      options={options}
      data={(() => {
        defaultData.labels = [];
        defaultData.datasets = [];
        if (data) {
          let elements: number[] = [];
          data.forEach((item) => {
            defaultData.labels.push(item.name);
            elements.push(item.quantity);
          });
          defaultData.datasets.push({ data: elements });
        }
        return defaultData;
      })()}
    />
  );
};
