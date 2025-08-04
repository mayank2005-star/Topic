import React from 'react'
import Partone from './Partone'

const Parttwo = () => {
  return (
    <div>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Partone liked={true} data ="Space Suit"></Partone>
        <Partone data ="Helmet with golden heart"></Partone>
        <Partone liked={true} data ="Photo of Tam"></Partone>
        <Partone data ="Example 1"></Partone>
        <Partone liked={true} data ="Example 2"></Partone>
      </ul>
    </div>
  )
}

export default Parttwo
