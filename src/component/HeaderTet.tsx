import { useState } from 'react'

function HeaderText() {
    const [count, setCount] = useState(0)
    const [name, setName] = useState('CSMJU')
    const status = false; // true = เขียว, false = แดง

    return (
        <>
            <h1 style={{ fontSize: `${count + 20}px` }} className={status ? "green-txt" : "red-txt"}>{name}</h1>
        </>
    )
}

export default HeaderText
