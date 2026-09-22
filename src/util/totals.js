import bills from "./bills"

const monthlyPrices = []
const activeMonthlyPrices = []
const inactiveMonthlyPrices = []
const myMonthlyPrices = []
const myActiveMonthlyPrices = []
const myInactiveMonthlyPrices = []
const yearlyPrices = []
const yearlyPricesPerM = []
const activeYearlyPrices = []
const activeYearlyPricesPerM = []
const inactiveYearlyPrices = []
const inactiveYearlyPricesPerM = []

function groupPrices(obj) {
    if(obj.occurence === 'Monthly') {
        monthlyPrices.push(obj.monthlyPrice)
        if(obj.status === 'Active') {
            activeMonthlyPrices.push(obj.monthlyPrice)
            if(obj.myPrice) {
                myActiveMonthlyPrices.push(obj.myPrice)
            } else {
                myActiveMonthlyPrices.push(obj.monthlyPrice)
            }
        } else {
            inactiveMonthlyPrices.push(obj.monthlyPrice)
            if(obj.myPrice) {
                myInactiveMonthlyPrices.push(obj.myPrice)
            } else {
                myInactiveMonthlyPrices.push(obj.monthlyPrice)
            }
        }
        if(obj.myPrice) {
            myMonthlyPrices.push(obj.myPrice)
        } else {
            myMonthlyPrices.push(obj.monthlyPrice)
        }
    } else {
        yearlyPrices.push(obj.yearlyPrice)
        yearlyPricesPerM.push(obj.monthlyPrice)
        if(obj.status === 'Active') {
            activeYearlyPrices.push(obj.yearlyPrice)
            activeYearlyPricesPerM.push(obj.monthlyPrice)
        } else {
            inactiveYearlyPrices.push(obj.yearlyPrice)
            inactiveYearlyPricesPerM.push(obj.monthlyPrice)
        }
    }
}

bills.map(bill=>
    groupPrices(bill)
)

const sum = (arr, initialValue) => {
    if(initialValue) {
        return arr.reduce((accumulator, currentValue) => {
        return accumulator + currentValue
        }, initialValue)
    } else {
        return arr.reduce((accumulator, currentValue) => {
        return accumulator + currentValue
        })
    }
}

const monthlyPricesTotal = sum(monthlyPrices).toFixed(2)
const activeMonthlyPricesTotal = sum(activeMonthlyPrices).toFixed(2)
const inactiveMonthlyPricesTotal = sum(inactiveMonthlyPrices).toFixed(2)
const myActiveMonthlyPricesTotal = sum(myActiveMonthlyPrices).toFixed(2)
const myInactiveMonthlyPricesTotal = sum(myInactiveMonthlyPrices).toFixed(2)
const yearlyPricesTotal = sum(yearlyPrices).toFixed(2)
const yearlyPricesPerMTotal = sum(yearlyPricesPerM).toFixed(2)
const activeYearlyPricesTotal = sum(activeYearlyPrices).toFixed(2)
const activeYearlyPricesPerMTotal = sum(activeYearlyPricesPerM).toFixed(2)
const inactiveYearlyPricesTotal = sum(inactiveYearlyPrices).toFixed(2)
const inactiveYearlyPricesPerMTotal = sum(inactiveYearlyPricesPerM).toFixed(2)
const myPricesTotal = sum(myMonthlyPrices).toFixed(2)

const totals = [
    {
        id: 1,
        title: "Monthly",
        description: "Sum of total monthly bills",
        activePrice: activeMonthlyPricesTotal,
        myActivePrice: myActiveMonthlyPricesTotal,
        inactivePrice: inactiveMonthlyPricesTotal,
        myInactivePrice: myInactiveMonthlyPricesTotal,
        totalPrice: monthlyPricesTotal,
        myTotalPrice: 18,
    },/*
    {
        id: 2,
        title: "My Monthly",
        description: "My amount of total monthly bills",
        activePrice: myActiveMonthlyPricesTotal,
        inactivePrice: myInactiveMonthlyPricesTotal,
        totalPrice: myPricesTotal,
    },*/
    {
        id: 3,
        title: "Yearly",
        description: "Sum of total yearly bills",
        activePrice: activeYearlyPricesTotal,
        //activePricePerM: activeYearlyPricesPerMTotal,
        inactivePrice: inactiveYearlyPricesTotal,
        //inactivePricePerM: inactiveYearlyPricesPerMTotal,
        totalPrice: yearlyPricesTotal,
        //totalPricePerM: yearlyPricesPerMTotal,
    },/*
    {
        id: 4,
        title: "My Yearly",
        description: "My amount of total yearly bills",
        activePrice: 'idk',
        inactivePrice: 'idk',
        totalPrice: 'idk',
    },*/
    {
        id: 5,
        title: "Total",
        description: "Monthly total + yearly total per month",
        activePrice: 'idk',
        myActivePrice: 4,
        inactivePrice: 'idk',
        myInactivePrice: 5,
        totalPrice: 'idk',
        myTotalPrice: 9,
    },
]

export default totals