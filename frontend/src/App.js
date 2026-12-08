/* TO DO LIST:
- Finalise submission logic // try set'Element'(...prev), then onSubmit(formBody), remove formBody useState
- Organise code and folders (including moving fetch data to fetch.js)
- Add notes/edit/delete buttons to more
- Add put request in backend for edit button
- Media query
*/

import { useState, useEffect } from 'react';
import './App.css';
import Bill from './components/Bill';
import Total from './components/Total';
import totals from './util/totals';
//import { createNewBill } from './util/fetch';

function App() {
  const [bills, setBills] = useState([]);
  const [payees, setPayees] = useState([])
  const [occurrence, setOccurrence] = useState('m');
  const [monthlyPrice, setMonthlyPrice] = useState('');
  const [yearlyPrice, setYearlyPrice] = useState('');
  const [numOfPayers, setNumOfPayers] = useState(1);
  const [myPrice, setMyPrice] = useState('')
  const [status, setStatus] = useState('Active');
  const [formBody, setFormBody] = useState({
    title: '',
    payee: '',
    occurrence: occurrence,
    monthlyPrice: monthlyPrice,
    yearlyPrice: null,
    numOfPayers: numOfPayers,
    myPrice: null,
    status: status,
    notes: null
  })

  const getBills = async () => {
    const response = await fetch('http://localhost:3000/bills', {
        method: 'GET'
    });
  
    setBills(await response.json());
    return bills;
  };

  const getPayees = async () => {
    const response = await fetch('http://localhost:3000/payee', {
        method: 'GET'
    });

    const allPayees = await response.json();
  
    setPayees(allPayees);
  };
  
  useEffect(() => {
    getBills();
    getPayees();
  },
  []);

  const handleSelect = (select, e) => {
    if(select === 'occurrence') {
      setOccurrence(e.target.value);
      setMonthlyPrice('');
      setYearlyPrice('');
      setFormBody(prev => ({...prev, occurrence: e.target.value, monthlyPrice: '', yearlyPrice: ''}))
    }
    if(select === 'status') {
      setStatus(e.target.value);
      setFormBody(prev => ({...prev, status: e.target.value}))
    }
  };

  const handledisable = (e) => {
    setMyPrice('');
    setNumOfPayers(e.target.value);
    setFormBody(prev => ({...prev, numOfPayers: e.target.value}));
  }

  const handleSubmitForm = async (e) => {
    e.preventDefault(); // uncomment when testing
    try {
      console.log(formBody) // uncomment when testing
      //await createNewBill(formBody);
    } catch (err) {
      e.preventDefault();
      alert('Unable to sumbit form, check console for more')
      console.log(err)
    }
  };

  const calcMonthlyPrice = (price) => {
    const priceDivided = price / 12;
    const priceRoundedUp = Math.ceil(priceDivided * 100) / 100;
    return priceRoundedUp
  };

  const changeMonthlyPrice = (e) => {
    setFormBody(prev => ({...prev, yearlyPrice: e.target.value}));
    const currentYearlyPrice = e.target.value
    setYearlyPrice(currentYearlyPrice);
    const newMonthlyPrice = calcMonthlyPrice(currentYearlyPrice);
    setFormBody(prev => ({...prev, monthlyPrice: newMonthlyPrice}));
    setMonthlyPrice(newMonthlyPrice);
  }

  return (
    <div className="App">
      <h1>Bills, Subscriptions & Recurring Payments</h1>
      <div className='summary'>
        <h2>Summary</h2>
        <div className='totals'>
        {totals.map(total=>
          <Total
          key={total.id}
          {...total} />
        )}
        </div>
      </div>
      <div className='new-bill'>
        <h2>Add New Bill</h2>
        <form id='new-bill-form' onSubmit={(e) => handleSubmitForm(e)}>
          <div className='form-outer-div'>
            <div>
              <label for='title'>Title:</label>
              <input type='text' name='title' id='title' placeholder='e.g. iCloud' onChange={(e) => setFormBody({...formBody, title: e.target.value })}></input>
            </div>
            <div>
              <label for='payee'>Payee:</label>
              <input type='text' list='payees' name='payee' id='payee' placeholder='e.g. Apple' onChange={(e) => setFormBody({...formBody, payee: e.target.value })}></input>
              <datalist id='payees'>
                {payees.map(payee => <option value={payee.name}>{payee.name}</option>)}
              </datalist>
            </div>
            <div>
              <label for='occurrence'>Occurrence:</label>
              <select id='occurrence' value={occurrence} onChange={(e) => handleSelect('occurrence', e)}>
                <option value="m">Monthly</option>
                <option value="y">Yearly</option>
              </select>
            </div>
            <div>
              <label for='monthlyPrice'>Monthly Price:</label>
              <input type="number" placeholder="0.00" step="0.01" min="0" name='monthlyPrice' id='monthlyPrice' value={monthlyPrice} disabled={occurrence === 'y'} onChange={(e) => {setMonthlyPrice(e.target.value); setFormBody(prev => ({...prev, monthlyPrice: e.target.value}))}}/>
            </div>
            <div>
              <label for='yearlyPrice'>Yearly Price:</label>
              <input type="number" placeholder="0.00" step="0.01" min="0" name='yearlyPrice' id='yearlyPrice' value={yearlyPrice} disabled={occurrence === 'm'} onChange={(e) => changeMonthlyPrice(e)}/>
            </div>
            <div>
              <label for='numOfPayers'>Number of Payers:</label>
              <input type="number" placeholder="1" min="1" name='numOfPayers' id='numOfPayers' value={numOfPayers} onChange={(e) => setFormBody(handledisable(e))}/>
            </div>
            <div>
              <label for='myPrice'>My Price (p/m):</label>
              <input type="number" placeholder="0.00" step="0.01" min="0" name='myPrice' id='myPrice' value={myPrice} disabled={numOfPayers <= 1} onChange={(e) => {setMyPrice(e.target.value); setFormBody({...formBody, myPrice: e.target.value })}}/>
            </div>
            <div>
              <label for='status'>Status:</label>
              <select id='status' value={status} onChange={(e) => handleSelect('status', e)}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className='form-outer-div'>
            <div>
            <label for='notes'>Notes:</label>
            <textarea id='notes' placeholder='Add notes here...' onChange={(e) => setFormBody({...formBody, notes: e.target.value })}></textarea>
            </div>
          </div>
        </form>
        <input type='submit' value='Add card' id='submit' form='new-bill-form'></input>
      </div>
      <div className='all-bills'>
        <h2>All Bills</h2>
        <div className='bill-table'>
          <div className='table-head'>
            <div><h4>Title</h4></div>
            <div><h4>Payee</h4></div>
            <div><h4>Occurrence</h4></div>
            <div><h4>Monthly Price</h4></div>
            <div><h4>Yearly Price</h4></div>
            <div><h4>Num of Payers</h4></div>
            <div><h4>My Price</h4></div>
            <div><h4>Status</h4></div>
            <div><h4>More</h4></div>
          </div>
          <div className='table-body'>
            {bills.map(bill=>
              <Bill
              key={bill.id}
              {...bill} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
