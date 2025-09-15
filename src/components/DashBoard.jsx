import React from 'react'

const DashBoard = ({transaction}) => {

  let income = transaction.filter(transaction => transaction.amount>0).reduce((a,c)=>a+c.amount,0)
  let expense = transaction.filter(transaction => transaction.amount<0).reduce((a,c)=>a+c.amount,0)
  let balance = transaction.reduce((a,c)=>a+c.amount,0)


  return (
    <div className=' grid grid-cols-1 md:grid-cols-3 gap-1'>

     <div className='bg-green-500 p-4 m-8 rounded-md'> 
     <h1 className='text-2xl font-bold text-white'> Total Income </h1> 
     <h2 className='py-1 text-3xl font-extrabold text-white rounded-md'>{income}</h2>
     </div>

    <div className='bg-red-500 p-4 m-8 rounded-md'>
    <h1 className='text-2xl font-bold text-white'> Total Expense </h1>
    <h2 className='py-1 text-3xl font-extrabold text-white rounded-md'>{expense} </h2>
    </div>

    <div className='bg-yellow-500 p-4 m-8 rounded-md'>
    <h1 className='text-2xl font-bold text-white'> Total Balance </h1>
    <h2 className='py-1 text-3xl font-extrabold text-white rounded-md'>{balance} </h2>
    </div>

     </div>
  )
}

export default DashBoard