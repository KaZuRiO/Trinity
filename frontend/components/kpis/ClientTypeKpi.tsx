"use client";
import React, { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Colors,
} from "chart.js";
import { Pie } from "react-chartjs-2";
import { CallKpi, ClientTypeInterface } from "@/services/kpiServices";

ChartJS.register(ArcElement, Tooltip, Legend, Colors);

let defaultValue: {
  labels: string[];
  datasets: {
    data: number[];
  }[];
} = {
  labels: ["Prospects", "New Clients", "Old Clients", "Regular Clients"],
  datasets: [{ data: [1, 1] }],
};
export const ClientTypeKpi = (attr: { className: string }) => {
  const [data, setData] = useState<ClientTypeInterface | null>(null);
  useEffect(() => {
    async function fetchData() {
      const result = await CallKpi<ClientTypeInterface>("client_type");
      setData(result);
    }
    fetchData();
  }, []);

  return (
    <Pie
      data={(() => {
        defaultValue.datasets = [];
        if (data) {
          defaultValue.datasets.push({
            data: [
              data.clientsWithoutOrders,
              data.clientsWithOneOrder,
              data.oldClients,
              data.regularClients,
            ],
          });
        }
        return defaultValue;
      })()}
    />
  );
};
