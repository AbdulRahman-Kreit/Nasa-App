/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react'

export default function Main(props) {
    const { data } = props

    return (
        <div className='img-box'>
            <img className='bg-image' src={data.hdurl} alt={data.title || "bg-image"} />
        </div>
    )
}
