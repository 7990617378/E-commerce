import React, { useContext, useState } from 'react'
import ITEMS from './Context'
import { Link } from 'react-router-dom'

function Buynow() {
    let { demos, count, setCount } = useContext(ITEMS)
    let [submit, setSubmit] = useState(false)
    let [show, setShow] = useState(false)

    let totalprice = demos.reduce((tot, item) => tot + item.price * (count[item.id] || 1), 0).toFixed(2)
    let totalqty = demos.reduce((tot, item) => {
        return tot + (count[item.id] || 1);
    }, 0)

    let SUBMIT = (e) => {
        e.preventDefault()
        setSubmit(true)
    }
    let check = () => {
        if (!submit) {
            return (
                <form className='buyform' onSubmit={SUBMIT}>
                    <input type="text" placeholder='Name' required />
                    <input type="number" placeholder='Contact Number' required />
                    <input type="text" placeholder='Delivery Address' required />
                    <input type="number" placeholder='Pin Code' required />
                    <button className='sub'>SUBMIT</button>
                </form>
            )
        }
        else {
            return (
                <>
                    <table className='buytbl'>
                        <thead>
                            <td>NAME</td>
                            <td>IMAGE</td>
                            <td>PRICE</td>
                            <td>QTY</td>
                            <td>TOTAL</td>
                        </thead>
                        <tbody>
                            {demos.map((item) => (
                                <tr>
                                    <td>{item.title.slice(0, 25)}</td>
                                    <td>
                                        <img src={item.image} alt={item.title} height={100} width={100} />
                                    </td>
                                    <td>₹{item.price}</td>
                                    <td>{(count[item.id] || 1)}</td>
                                    <td>₹{item.price * (count[item.id] || 1)}</td>
                                </tr>
                            ))}
                            <td colSpan={3}>Total :</td>
                            <td >{totalqty}</td>
                            <td>{totalprice}</td>
                        </tbody>
                    </table>
                    <button className='back' onClick={() => setShow(true)}>Payment</button>
                    {
                        show && (
                            <div className='pay'>
                                <Link to={`/payment?method=gpay&amount=${totalprice}`}>
                                    Google Pay
                                </Link>

                                <Link to={`/payment?method=phonepay&amount=${totalprice}`}>
                                    Phone Pay
                                </Link>

                                <Link to={`/payment?method=cod&amount=${totalprice}`}>
                                    COD
                                </Link>

                            </div>
                        )
                    }

                </>
            )
        }
    }
    return (
        <div>
            {check()}
            <Link to="/cart"><button className='back'>Back to Cart</button></Link>
        </div>
    )
}

export default Buynow
