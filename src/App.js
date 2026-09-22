import './App.css';
import Bill from './components/Bill';
import Total from './components/Total';
import bills from './util/bills';
import totals from './util/totals';

function App() {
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
        <form id='new-bill-form'>
          <div className='form-outer-div'>
            <div>
              <label for='title'>Title:</label>
              <input type='text' name='title' id='title' placeholder='e.g. iCloud'></input>
            </div>
            <div>
              <label for='payee'>Payee:</label>
              <input type='text' name='payee' id='payee' placeholder='e.g. Apple'></input>
            </div>
            <div>
              <label for='occurence'>Occurence:</label>
              <select id='occurence'>
                <option value="Monthly">Monthly</option>
                <option value="Yearly">Yearly</option>
              </select>
            </div>
            <div>
              <label for='monthlyPrice'>Monthly Price:</label>
              <input type="number" placeholder="0.00" step="0.01" min="0" name='monthlyPrice' id='monthlyPrice'/>
            </div>
            <div>
              <label for='yearlyPrice'>Yearly Price:</label>
              <input type="number" placeholder="0.00" step="0.01" min="0" name='yearlyPrice' id='yearlyPrice'/>
            </div>
            <div>
              <label for='numOfPayers'>Number of Payers:</label>
              <input type="number" placeholder="1" min="1" name='yearlyPrice' id='yearlyPrice'/>
            </div>
            <div>
              <label for='myPrice'>My Price:</label>
              <input type="number" placeholder="0.00" step="0.01" min="0" name='myPrice' id='myPrice'/>
            </div>
            <div>
              <label for='status'>Status:</label>
              <select id='status'>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className='form-outer-div'>
            <div>
            <label for='notes'>Notes:</label>
            <textarea id='notes' placeholder='e.g. Elijah pays £5'></textarea>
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
            <div><h4>Occurence</h4></div>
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
