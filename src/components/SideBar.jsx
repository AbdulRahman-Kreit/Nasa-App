/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react'

export default function SideBar(props) {
    const { handleToggleModel, data } = props

    return (
        <div className="sidebar">
            <div className="bg-overlay"></div>
            <div className='content'>
            <h2>{data?.title}</h2>
            <div className='text-box'>
                <p>Description</p>
                <p>
                    {data?.explanation}
                </p>
            </div>
            <button onClick={handleToggleModel} className='btn'>
                <i className="fa-solid fa-arrow-right"></i>
            </button>
        </div>
        </div>
        
    )
}
