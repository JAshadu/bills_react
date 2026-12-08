import './Total.css'

function Total(props) {
    function showPrice(value) {
        if(!value) {
            return 0
        } else {
            return value
        }
    }
    return(
        <div className='total'>
            <div className='title-and-active'>
                <div className='title'>
                    <h3>{showPrice(props.title)}</h3>
                    <p>{showPrice(props.description)}</p>
                </div>
                <div className='active'>
                    <p className='active-tag'>Active</p>
                    <p className='active-price'>£{showPrice(props.activePrice)}</p>
                    <p className='myPrice'>I pay £{showPrice(props.myActivePrice)}</p>
                </div>
            </div>
            <div className='total-and-inactive'>
                <div className='full-total'>
                    <div className='main-full-total'>
                        <div className='grey-circle'></div>
                        <p>Total: £{showPrice(props.totalPrice)}</p>
                    </div>
                    <p className='myPrice'>I pay £{showPrice(props.myTotalPrice)}</p>
                </div>
                <div className='inactive'>
                    <div className='main-inactive'>
                        <div className='red-circle'></div>
                        <p>Total: £{showPrice(props.inactivePrice)}</p>
                    </div>
                    <p className='myPrice'>I pay £{showPrice(props.myInactivePrice)}</p>
                </div>
            </div>

        </div>
    )
}

export default Total;