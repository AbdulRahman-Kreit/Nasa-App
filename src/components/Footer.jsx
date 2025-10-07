/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react'

export default function Footer(props) {
    const { showModel, handleToggleModel, data } = props

    return (
        <footer>
            <div className="bg-gradient"></div>
            <div className='text-box'>
                <h1>Apod Project</h1>
                <h2>{data?.title}</h2>
            </div>
            <button onClick={handleToggleModel} className="info-btn">
                <i className="fa-solid fa-circle-info"></i>
            </button>
        </footer>
    )
}
