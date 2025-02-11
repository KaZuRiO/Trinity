"use client";

import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";
import {
  CallKpi,
  MostEfficientInterface,
  MostEfficientItem,
} from "@/services/kpiServices";

ChartJS.register(RadialLinearScale, Filler, Tooltip);

const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
  },
};

let defaultValue = {
  labels: [],
  datasets: [
    {
      data: [],
    },
  ],
};

export const MostEfficientCategoriesKpi = () => {
  const [data, setData] = useState<MostEfficientItem[] | null>(null);

  useEffect(() => {
    async function fetchData() {
      const result = await CallKpi<MostEfficientItem[]>(
        "most_efficient_categories"
      );
      setData(result);
    }
    fetchData();
  }, []);
  return (
    <div>
      <Radar
        options={options}
        data={(() => {
          defaultValue.labels = [];
          defaultValue.datasets = [];
          if (data) {
            console.log(data);

            let elements: number[] = [];

            data.forEach((item: MostEffiCientItem) => {
              defaultValue.labels.push(item.name);
              elements.push(item.quantity);
            });
            defaultValue.datasets.push({
              data: elements,
            });
          }
          return defaultValue;
        })()}
      />
    </div>
  );
};
