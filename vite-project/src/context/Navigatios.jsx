import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const NavBar = () => {
    let navigate = useNavigate()

    const toInput = () => {
        navigate("/input")
    }

    const toText = () => {
        navigate("/text")
    }

    return (
        <nav>
            <Link to="/todo">Todo</Link>
            <button onClick={toInput}>To input</button>
            <button onClick={toText}>To text</button>
        </nav>
    )
}

export default NavBar
