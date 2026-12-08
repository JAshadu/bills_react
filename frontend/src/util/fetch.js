const endpoint = 'http://localhost:3000';

export const getBills = async () => {
    const response = await fetch(`${endpoint}/bills`, {
        method: 'GET'
    });

    const allBills = await response.json();

    return allBills;
};

export const getAllTotals = async () => {
    const response = await fetch(`${endpoint}/totals`, {
        method: 'GET'
    });

    const allTotals = await response.json();

    return allTotals;
};

export const createNewBill = async (body) => {
    const response = await fetch(`${endpoint}/form`, {
        method: 'POST',
        body: JSON.stringify(body),
        headers: {
            "Content-Type": "application/json"
        }
    });

    const newBill = await response.json();
    return newBill;
};

export const getBillPayees = async () => {
    const response = await fetch(`${endpoint}/payee`, {
        method: 'GET'
    });

    const allPayees = await response.json();

    return allPayees;
};