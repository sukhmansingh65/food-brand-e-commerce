import React, { useEffect, useState } from 'react'
import { dummyOrders } from '../assets/assets'

const MyOrders = () => {
  const [myOrders, setmyOrders] = useState([])
  const fetchOrders = async () => {
    setmyOrders(dummyOrders)
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  return (
    <div className='mt-10 pb-16 px-4'>
      <div className='mb-6'>
        <p className='text-2xl font-medium md:text-3xl'>My Orders</p>
      </div>
      {myOrders.map((order, index) => (
        <div key={index} className='my-6 border border-gray-300 rounded-lg p-4 py-5 max-w-4xl mx-auto'>
          <p className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-sm sm:text-base'>
            <span>Order Id: {order._id}</span>
            <span>Payment: {order.paymentType}</span>
            <span>Total Amount: ${order.amount}</span>
          </p>

          {order.items.map((item, idx) => (
            <div key={idx} className={`relative bg-white text-gray-800/70 ${
              order.items.length !== idx + 1 && "border-b"
            } border-gray-300 flex flex-col md:flex-row md:items-center justify-between p-4 py-5 w-full max-w-full`}>
              <div className='flex items-center mb-4 md:mb-0'>
                <div className='p-2 rounded-lg flex-shrink-0'>
                  <img src={item.product.image[0]} alt={item.product.name} className='w-16 h-16 object-cover rounded-md' />
                </div>
                <div className='ml-4'>
                  <h2 className='text-lg sm:text-xl font-medium'>{item.product.name}</h2>
                  <p className='text-sm sm:text-base'>{item.product.category}</p>
                </div>
              </div>

              <div className='text-sm sm:text-base font-medium flex flex-col gap-1 mb-4 md:mb-0 md:text-right'>
                <p>Quantity: {item.quantity || "1"}</p>
                <p>Status: {order.status}</p>
                <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
              </div>

              <p className='text-sm sm:text-base font-semibold'>Amount: ${item.product.offerPrice * item.quantity}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default MyOrders
