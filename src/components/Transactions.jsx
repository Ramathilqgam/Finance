
import { useState } from "react";

export default function Transactions({transactions,setTransactions,role}){
  const [search,setSearch]=useState("");

  const filtered=transactions.filter(t=>t.category.toLowerCase().includes(search.toLowerCase()));

  const add=()=>{
    const newTx={id:Date.now(),date:"2026-04-05",amount:1000,category:"Misc",type:"expense"};
    setTransactions([...transactions,newTx]);
  };

  const remove=(id)=>setTransactions(transactions.filter(t=>t.id!==id));

  return(
    <div className="bg-white p-4 shadow">
      <h2 className="text-xl mb-2">Transactions</h2>

      <input placeholder="search" value={search} onChange={(e)=>setSearch(e.target.value)} className="border p-2 mb-2 w-full"/>

      {role==="admin" && <button onClick={add} className="bg-blue-500 text-white px-3 py-1 mb-2">Add</button>}

      <table className="w-full">
        <thead><tr><th>Date</th><th>Amount</th><th>Category</th><th>Type</th><th></th></tr></thead>
        <tbody>
          {filtered.map(t=>(
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
              {role==="admin" && <td><button onClick={()=>remove(t.id)}>Delete</button></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
