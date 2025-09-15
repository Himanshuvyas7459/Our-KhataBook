import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'
import DashBoard from './components/DashBoard'
import ListGroup from './components/ListGroup'
import Modal from './components/Modal'
import { BiPlus } from 'react-icons/bi'

const App=() =>{

  const [isModalOpen,setIsModalOpen]=useState(false)
  
  const handleModal =()=>{
    setIsModalOpen(isModalOpen ? false : true)
  }

  const [transaction,setTransaction]=useState([
    // {id: 1, text: "Salary", amount: 125000},
    // {id: 2, text: "Rent", amount: -25000},
    // {id: 3, text: "Fuel", amount: -5000},
  ])

  const [edit,setEdit]=useState({
    transaction:{},
    isEdit: false
  })

  const addTransaction = (transactions)=>{
    setTransaction([transactions, ...transaction])
  }

  const removeTransaction=(id)=>{
    setTransaction(transaction.filter(transactions=>transactions.id !==id))
  }

  const editTransaction=(transaction)=>{
    setEdit({
      transaction: transaction,isEdit:true
    })
    handleModal()
  }

  const updateTransaction=(updatedTransaction)=>{
    setTransaction(transaction.map(transactions=>transactions.id === updatedTransaction.id ? updatedTransaction : transactions))
    setEdit({transaction:{},isEdit: false})
  }

  return (
    <>
    <NavBar />
    <div className={isModalOpen ? "min-h-screen p-12 blur-sm": "min-h-screen p-12 "}>
      <div className="w-full">
    <DashBoard transaction={transaction}/>
    <ListGroup transaction={transaction} removeTransaction={removeTransaction} editTransaction={editTransaction} />
    </div>
    </div>
    <Modal isModalOpen={isModalOpen} handleModal={handleModal} addTransaction={addTransaction} edit={edit} updateTransaction={updateTransaction}/>
    <button onClick={handleModal} className='fixed right-5 bottom-5 cursor-pointer bg-emerald-500 hover:bg-emerald-600 h-12 w-12 rounded-full flex items-center justify-center text-white'><BiPlus/></button>
    </>
  )
}

export default App
