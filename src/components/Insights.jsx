
export default function Insights({transactions}){
  const exp=transactions.filter(t=>t.type==="expense");

  const cat={};
  exp.forEach(t=>cat[t.category]=(cat[t.category]||0)+t.amount);

  const top=Object.entries(cat).sort((a,b)=>b[1]-a[1])[0];

  return(
    <div className="bg-white p-4 shadow">
      <h2 className="text-xl">Insights</h2>
      <p>Top Category: {top?.[0]}</p>
      <p>Amount: ₹{top?.[1]}</p>
    </div>
  )
}
