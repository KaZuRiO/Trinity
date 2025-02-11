import { base_url } from '@/constants';

export interface ClientTypeInterface {
    totalUsers : number;
    clientsWithoutOrders : number;
    clientsWithOneOrder : number;
    oldClients : number;
    regularClients : number;
}



export interface MostEfficientItem {
    name: string;
    quantity: number;
}

export interface TrendInterface {
    day0: number;
    day1: number;
    day2: number;
    day3: number;
    day4: number;
    day5: number;
    day6: number;
}

export async function CallKpi<T>(kpi: string) : Promise<T> {
    const res = await fetch(`${base_url}/reports?kpi=${kpi}`, {
        method: 'GET',
        credentials: 'include'
    });
    if (!res.ok) {
        throw new Error('Error');
    }
    return await res.json();
}