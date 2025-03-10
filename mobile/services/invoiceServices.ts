import { base_url, bearer } from '@/constants/index';
import { InvoiceType } from  '@/types/index';



//GET ALL INVOICE
export async function getAllInvoices(): Promise<InvoiceType[]>{
  try {
    const res = await fetch(`${base_url}/invoices`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        "Content-Type": "application/json",
      },
      }
    )
    return await 
    res.json()
  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}

//GET ONE INVOICE
export async function getInvoice(invoice_id:number):Promise<InvoiceType>{
  try {
    const res = await fetch(`${base_url}/invoices/${invoice_id}`,{
      method: 'GET',
      credentials: 'include',
      headers: {
        "Content-Type": "application/json",
      },
      }
    )
    return await 
    res.json()

  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}

//ADD INVOICE
export async function addInvoice(data:object): Promise<InvoiceType>{
  try {
    const res = await fetch(`${base_url}/invoices/`,{
        method: 'POST',
        credentials: 'include',
      headers: {
        "Content-Type": "application/json",
      },
        body: JSON.stringify(data)
      }
    )
    return await 
    res.json();

  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}

//UPDATE INVOICE
export async function updateInvoice(invoice_id:number, data:object): Promise<InvoiceType>{
  try {
    const res = await fetch(`${base_url}/invoices/${invoice_id}`,{
        method: 'PUT',
        credentials: 'include',
      headers: {
        "Content-Type": "application/json",
      },
        body: JSON.stringify(data)
      }
    )
    return await 
    res.json();
      
  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}

//DELETE INVOICE    
export async function deleteInvoice(invoice_id:number): Promise<InvoiceType>{
  try {
    const res = await fetch(`${base_url}/invoices/${invoice_id}`,{
        method: 'DELETE',
        credentials: 'include',
      headers: {
        "Content-Type": "application/json",
      },
      }
    )
    return await 
    res.json()

  } catch (error) {
      console.error("Error :", error);
      return Promise.reject(error); ;
  }
}
