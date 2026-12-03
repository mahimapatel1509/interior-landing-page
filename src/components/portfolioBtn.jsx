import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function PortfolioBtn({className}) {
  const navigate = useNavigate()
  return (
    <>
      <button onClick={()=>navigate('/blog')} className={`bg-[#d8c89a] text-black font-semibold p-3 rounded-2xl ${className}`}>VIEW BLOG</button>
    </>
  )
}
