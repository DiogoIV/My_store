import mysql from 'mysql2/promise'
import 'dotenv/config'
import fs from 'fs'

const conexao = mysql.createPool({
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,

    waitForConnections: true,
    connectionLimit: 10,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,

    ssl: {
        ca: fs.readFileSync('./certificado/isrgrootx1.pem')
    }
})

export default conexao