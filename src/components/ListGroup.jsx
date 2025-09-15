import React from 'react'
import ListItem from './ListItem'

const ListGroup = ({transaction,removeTransaction,editTransaction}) => {
  return (
    <ul className='border border-gray-100 m-7 rounded-md'>
      {
       transaction.map(transaction=> <ListItem key={transaction.id} transaction={transaction} removeTransaction={removeTransaction} editTransaction={editTransaction}/>)
       }
     </ul>
  )
}

export default ListGroup