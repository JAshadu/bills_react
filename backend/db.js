require('dotenv/config');
const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

const getBills = async (req, res) => {
    try {
        const results = await pool.query('SELECT * FROM bills ORDER BY id');
        res.status(200).json(results.rows);
    } catch (error) {
        throw error
    }
};

const getAllTotals = async (req, res) => {
    try {
        const results = [];
        const results0 = await pool.query(`SELECT SUM(monthly_price) FROM bills WHERE occurrence = 'm'`);
        results.push(results0.rows[0]);
        const results1 = await pool.query(`SELECT SUM(monthly_price) FROM bills WHERE occurrence = 'm' AND status = 'Active'`);
        results.push(results1.rows[0]);
        const results2 = await pool.query(`SELECT SUM(monthly_price) FROM bills WHERE occurrence = 'm' AND status = 'Inactive'`);
        results.push(results2.rows[0]);
        const results3 = await pool.query(`SELECT SUM(COALESCE(my_price, monthly_price)) FROM bills WHERE occurrence = 'm'`);
        results.push(results3.rows[0]);
        const results4 = await pool.query(`SELECT SUM(COALESCE(my_price, monthly_price)) FROM bills WHERE occurrence = 'm' AND status = 'Active'`);
        results.push(results4.rows[0]);
        const results5 = await pool.query(`SELECT SUM(COALESCE(my_price, monthly_price)) FROM bills WHERE occurrence = 'm' AND status = 'Inactive'`);
        results.push(results5.rows[0]);
        const results6 = await pool.query(`SELECT SUM(yearly_price) FROM bills WHERE occurrence = 'y'`);
        results.push(results6.rows[0]);
        const results7 = await pool.query(`SELECT SUM(yearly_price) FROM bills WHERE occurrence = 'y' AND status = 'Active'`);
        results.push(results7.rows[0]);
        const results8 = await pool.query(`SELECT SUM(yearly_price) FROM bills WHERE occurrence = 'y' AND status = 'Inactive'`);
        results.push(results8.rows[0]);
        const results9 = await pool.query(`SELECT SUM(monthly_price) FROM bills WHERE occurrence = 'y'`);
        results.push(results9.rows[0]);
        const results10 = await pool.query(`SELECT SUM(monthly_price) FROM bills WHERE occurrence = 'y' AND status = 'Active'`);
        results.push(results10.rows[0]);
        const results11 = await pool.query(`SELECT SUM(monthly_price) FROM bills WHERE occurrence = 'y' AND status = 'Inactive'`);
        results.push(results11.rows[0]);
        const results12 = await pool.query(`SELECT SUM(monthly_price) FROM bills`);
        results.push(results12.rows[0]);
        const results13 = await pool.query(`SELECT SUM(monthly_price) FROM bills WHERE status = 'Active'`);
        results.push(results13.rows[0]);
        const results14 = await pool.query(`SELECT SUM(monthly_price) FROM bills WHERE status = 'Inactive'`);
        results.push(results14.rows[0]);
        const results15 = await pool.query(`SELECT SUM(COALESCE(my_price, monthly_price)) FROM bills`);
        results.push(results15.rows[0]);
        const results16 = await pool.query(`SELECT SUM(COALESCE(my_price, monthly_price)) FROM bills WHERE status = 'Active'`);
        results.push(results16.rows[0]);
        const results17 = await pool.query(`SELECT SUM(COALESCE(my_price, monthly_price)) FROM bills WHERE status = 'Inactive'`);
        results.push(results17.rows[0]);

        res.status(200).json(results);
    } catch (error) {
        throw error
    }
};

const createNewBill = async (req, res) => {
    const { title, payee, occurrence, monthlyPrice, yearlyPrice, numOfPayers, myPrice, status, notes } = req.body;

    if(req.body.occurrence === 'm') {
        if(req.body.myPrice) {
            try {
                await pool.query(`INSERT INTO bills (title, payee, occurrence, monthly_price, num_of_payers, my_price, status, notes) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`, [title, payee, occurrence, monthlyPrice, numOfPayers, myPrice, status, notes]);
                
                res.status(201).send('New bill created');
            } catch(error) {
                throw error
            }
        } else {
            try {
                await pool.query(`INSERT INTO bills (title, payee, occurrence, monthly_price, num_of_payers, status, notes) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`, [title, payee, occurrence, monthlyPrice, numOfPayers, status, notes]);
                
                res.status(201).send('New bill created');
            } catch(error) {
                throw error
            }
        }
    } else {
        if(req.body.myPrice) {
            try {
                await pool.query(`INSERT INTO bills (title, payee, occurrence, monthly_price, yearly_price, num_of_payers, my_price, status, notes) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`, [title, payee, occurrence, monthlyPrice, yearlyPrice, numOfPayers, myPrice, status, notes]);
                
                res.status(201).send('New bill created');
            } catch(error) {
                throw error
            }
        } else {
            try {
                await pool.query(`INSERT INTO bills (title, payee, occurrence, monthly_price, yearly_price, num_of_payers, status, notes) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`, [title, payee, occurrence, monthlyPrice, yearlyPrice, numOfPayers, status, notes]);
                
                res.status(201).send('New bill created');
            } catch(error) {
                throw error
            }
        }
    }
};

const getBillPayees = async (req, res) => {
    try {
        const results = await pool.query('SELECT DISTINCT payee AS name FROM bills ORDER BY 1');
        res.status(200).json(results.rows);
    } catch (error) {
        throw error
    }
};

module.exports = {
    getBills,
    getAllTotals,
    createNewBill,
    getBillPayees
};
