
import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

export default function App(){
  const [role,setRole]=useState("viewer");
  const [transactions,setTransactions]=useState(()=>JSON.parse(localStorage.getItem("tx"))||[
    {id:1,date:"2026-04-01",amount:5000,category:"Salary",type:"income"},
    {id:2,date:"2026-04-02",amount:1500,category:"Food",type:"expense"},
    {id:3,date:"2026-04-03",amount:1000,category:"Travel",type:"expense"}
  ]);

  useEffect(()=>localStorage.setItem("tx",JSON.stringify(transactions)),[transactions]);

  return(
    <div className="p-4 space-y-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Finance Dashboard</h1>
        <select value={role} onChange={(e)=>setRole(e.target.value)} className="border p-2">
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <Dashboard transactions={transactions}/>
      <Transactions transactions={transactions} setTransactions={setTransactions} role={role}/>
      <Insights transactions={transactions}/>
    </div>
  )
}
