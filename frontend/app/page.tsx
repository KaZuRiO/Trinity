"use client";

import React from 'react';
import  { ClientTypeKpi } from '@/components/kpis/ClientTypeKpi'
import { MostEfficientCategoriesKpi } from '@/components/kpis/MostEfficientCategoriesKpi'
import { MostEfficientProductsKpi } from '@/components/kpis/MostEfficientProductsKpi'
import { WorstEfficientProductsKpi } from '@/components/kpis/WorstEfficientProductsKpi'
import { TrendKpi } from '@/components/kpis/TrendKpi';

export default function Home() {
  return (
    <section className='h-full'>
      <div className='flex flex-col h-full justify-evenly'>
        <div className='flex gap-4 justify-evenly grow-1 gap-4 flex-wrap'>
          <div className="place-content-center"><MostEfficientCategoriesKpi /></div>
          <div className="place-content-center"><TrendKpi /></div>
          <div className="place-content-center"><MostEfficientProductsKpi  /></div>

        </div>
        <div className='flex gap-4 justify-evenly grow-1 gap-4 flex-wrap'>
          <div className="place-content-center"><WorstEfficientProductsKpi /></div>
          <div className="place-content-center"><ClientTypeKpi /></div>
        </div>

      </div>
    </section>
  );
}
