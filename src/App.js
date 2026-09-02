import './App.css';
import Bill from './components/Bill';
import bills from './util/bills';

function App() {
  const monthlyPrices = []
  const yearlyPrices = []
  const yearlyPricesPerM = []
  const myPrices = []
  const activeMonthlyPrices = []
  const inactiveMonthlyPrices = []
  const activeYearlyPrices = []
  const inactiveYearlyPrices = []

  function getPrices(obj) {
    if(obj.occurence === 'monthly') {
      monthlyPrices.push(obj.monthlyPrice)
    }
    else{
      yearlyPrices.push(obj.yearlyPrice)
      yearlyPricesPerM.push(obj.monthlyPrice)
    }
  }

  function getMyPrices(obj) {
    if(obj.myPrice) {
      myPrices.push(obj.myPrice)
    }
    else{
      myPrices.push(obj.monthlyPrice)
    }
  }

  function getActivePrices(obj) {
    if(obj.status === 'active') {
      if(obj.occurence === 'monthly') {
        activeMonthlyPrices.push(obj.monthlyPrice)
      } else{
        activeYearlyPrices.push(obj.yearlyPrice)
      }
    } else{
      if(obj.occurence === 'monthly') {
        inactiveMonthlyPrices.push(obj.monthlyPrice)
      } else{
        inactiveYearlyPrices.push(obj.yearlyPrice)
      }
    }
  }

  bills.map(bill=>
    getPrices(bill)
  )

  bills.map(bill=>
    getMyPrices(bill)
  )

  bills.map(bill=>
    getActivePrices(bill)
  )

  const sum = (arr, initialValue) => {
    if(initialValue) {
      return arr.reduce((accumulator, currentValue) => {
        return accumulator + currentValue
      }, initialValue)
    } else{
      return arr.reduce((accumulator, currentValue) => {
        return accumulator + currentValue
      })
    }
  }

  const monthlyPricesTotal = sum(monthlyPrices)
  const yearlyPricesTotal = sum(yearlyPrices)
  const yearlyPricesPerMTotal = sum(yearlyPricesPerM)
  const myPricesTotal = sum(myPrices, 0)
  const activeMonthlyPricesTotal = sum(activeMonthlyPrices)
  const inactiveMonthlyPricesTotal = sum(inactiveMonthlyPrices)

  return (
    <div className="App">
      <h1>Bills, Subscriptions & Recurring Payments</h1>
      <div className='table-and-form'>
        <div>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Total</th>
                <th>(p/m)</th>
                <th>I pay (p/m)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Monthly</th>
                <td>{`£${monthlyPricesTotal}`}</td>
                <td>£</td>
                <td>{`£${myPricesTotal}`}</td>
              </tr>
              <tr className='active-total'>
                <th>Monthly Active</th>
                <td>{`£${activeMonthlyPricesTotal}`}</td>
                <td>£</td>
                <td>£3</td>
              </tr>
              <tr className='inactive-total'>
                <th>Monthly Inactive</th>
                <td>{`£${inactiveMonthlyPricesTotal}`}</td>
                <td>£</td>
                <td>£3</td>
              </tr>
              <br></br>
              <tr>
                <th>Yearly</th>
                <td>{`£${yearlyPricesTotal}`}</td>
                <td>{`£${yearlyPricesPerMTotal}`}</td>
                <td>£</td>
              </tr>
              <tr className='active-total'>
                <th>Yearly Active</th>
                <td>£1</td>
                <td>£2</td>
                <td>£</td>
              </tr>
              <tr className='inactive-total'>
                <th>Yearly Inactive</th>
                <td>£1</td>
                <td>£2</td>
                <td>£</td>
              </tr>
              <br></br>
              <tr>
                <th>Total (p/m)</th>
                <td>£1</td>
                <td>£</td>
                <td>£3</td>
              </tr>
              <tr className='active-total'>
                <th>Active Total (p/m)</th>
                <td>£1</td>
                <td>£</td>
                <td>£3</td>
              </tr>
              <tr className='inactive-total'>
                <th>Inactive Total (p/m)</th>
                <td>£1</td>
                <td>£</td>
                <td>£3</td>
              </tr>
            </tbody>
          </table>
        </div>
        <form>
          <div>
            <label for='title'>Title:</label>
            <input type='text' name='title' id='title'></input>
          </div>
          <div>
            <label for='payee'>Payee:</label>
            <input type='text' name='payee' id='payee'></input>
          </div>
          <div>
            <label for='occurence'>Occurence:</label>
            <input type='radio' name='occurence' id='occurenceMonthly' value='monthly'></input>
            <label for='occurenceMonthly'>Monthly</label>
            <input type='radio' name='occurence' id='occurenceYearly' value='yearly'></input>
            <label for='occurenceYearly'>Yearly</label>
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
            <input type='radio' name='status' id='statusActive' value='active'></input>
            <label for='statusActive'>Active</label>
            <input type='radio' name='status' id='statusInactive' value='inactive'></input>
            <label for='statusInactive'>Inactive</label>
          </div>
          <input type='submit' value='Add card'></input>
        </form>
      </div>
      <div className='bill-cards'>
        {bills.map(bill=>
          <Bill
          key={bill.id}
          {...bill} />
        )}
      </div>
    </div>
  );
}

export default App;
