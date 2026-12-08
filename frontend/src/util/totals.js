import { getAllTotals } from "./fetch"

const allTotals = await getAllTotals();

const monthlyTotal = allTotals[0].sum;
const monthlyActiveTotal = allTotals[1].sum;
const monthlyInactiveTotal = allTotals[2].sum;
const myMonthlyTotal = allTotals[3].sum;
const myMonthlyActiveTotal = allTotals[4].sum;
const myMonthlyInactiveTotal = allTotals[5].sum;
const yearlyTotal = allTotals[6].sum;
const yearlyActiveTotal = allTotals[7].sum;
const yearlyInactiveTotal = allTotals[8].sum;
//const yearlyTotalPerMonth = allTotals[9].sum;
//const yearlyActiveTotalPerMonth = allTotals[10].sum;
//const yearlyInactiveTotalPerMonth = allTotals[11].sum;
const totalPerMonth = allTotals[12].sum;
const totalActivePerMonth = allTotals[13].sum;
const totalInactivePerMonth = allTotals[14].sum;
const myTotalPerMonth = allTotals[15].sum;
const myTotalActivePerMonth = allTotals[16].sum;
const myTotalInactivePerMonth = allTotals[17].sum;

function showPrice(value) {
    if(value === null || '') {
        return 0;
    } else {
        return value;
    }
};

const totals = [
    {
        id: 1,
        title: "Monthly",
        description: "Sum of total monthly bills",
        activePrice: showPrice(monthlyActiveTotal),
        myActivePrice: showPrice(myMonthlyActiveTotal),
        inactivePrice: showPrice(monthlyInactiveTotal),
        myInactivePrice: showPrice(myMonthlyInactiveTotal),
        totalPrice: showPrice(monthlyTotal),
        myTotalPrice: showPrice(myMonthlyTotal),
    },
    {
        id: 2,
        title: "Yearly",
        description: "Sum of total yearly bills",
        activePrice: showPrice(yearlyActiveTotal),
        //activePricePerM: showPrice(yearlyActiveTotalPerMonth),
        inactivePrice: showPrice(yearlyInactiveTotal),
        //inactivePricePerM: showPrice(yearlyInactiveTotalPerMonth),
        totalPrice: showPrice(yearlyTotal),
        //totalPricePerM: showPrice(yearlyTotalPerMonth),
    },
    {
        id: 3,
        title: "Total",
        description: "Monthly total + yearly total per month",
        activePrice: showPrice(totalActivePerMonth),
        myActivePrice: showPrice(myTotalActivePerMonth),
        inactivePrice: showPrice(totalInactivePerMonth),
        myInactivePrice: showPrice(myTotalInactivePerMonth),
        totalPrice: showPrice(totalPerMonth),
        myTotalPrice: showPrice(myTotalPerMonth),
    },
]

export default totals
