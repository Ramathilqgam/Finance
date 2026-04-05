
import { BarChart,Bar,XAxis,YAxis,Tooltip,PieChart,Pie } from "recharts";

export default function Dashboard({transactions}){
  const income=transactions.filter(t=>t.type==="income").reduce((a,b)=>a+b.amount,0);
  const expense=transactions.filter(t=>t.type==="expense").reduce((a,b)=>a+b.amount,0);
  const balance=income-expense;

  const categoryData=Object.values(
    transactions.reduce((acc,t)=>{
      if(!acc[t.category]) acc[t.category]={name:t.category,value:0};
      acc[t.category].value+=t.amount;
      return acc;
    },{})
  );

  return(
    <div className="grid md:grid-cols-3 gap-4">
      <div className="p-4 bg-white shadow">Balance ₹{balance}</div>
      <div className="p-4 bg-white shadow">Income ₹{income}</div>
      <div className="p-4 bg-white shadow">Expense ₹{expense}</div>

      <div className="col-span-2 bg-white p-4 shadow">
        <BarChart width={400} height={200} data={transactions}>
          <XAxis dataKey="date"/><YAxis/><Tooltip/>
          <Bar dataKey="amount"/>
        </BarChart>
      </div>

      <div className="bg-white p-4 shadow">
        <PieChart width={200} height={200}>
          <Pie data={categoryData} dataKey="value" nameKey="name"/>
        </PieChart>
      </div>
    </div>
  )
}
