import React from 'react'
import { FaRegEdit, FaRegTrashAlt } from 'react-icons/fa'

const ListItem = ({transaction,removeTransaction,editTransaction}) => {
  return (
    <li className='relative bg-gray-200 rounded-md m-4 p-1.5'>

        <p className='font-semibold text-gray-500'>ID : {transaction.id}</p>
        <h2 className='text-2xl font-bold text-black'>{transaction.text}</h2>
        <h1 className='text-3xl font-bold text-cyan-900'>{transaction.amount}</h1>
   
        <span>

          <button onClick={()=>editTransaction(transaction)} className='absolute top-5 right-16  bg-yellow-400 p-1.5 rounded-md hover:bg-yellow-300 cursor-pointer'><FaRegEdit/></button>
          <button onClick={()=>removeTransaction(transaction.id)} className=' absolute top-5 right-5 bg-red-600 p-1.5 mx-2 rounded-md hover:bg-red-500 cursor-pointer'><FaRegTrashAlt/></button>
        
        </span>
    </li>
  )
}

export default ListItem