import mysql from 'mysql2'

const HOST = 'localhost'
const PORT = 5000

const pool = mysql.createPool({
    host            : "localhost",
    user            : "root",
    password        : "",
    database        : "ecommerce",
    connectionLimit : 10
})

function getConnection(){
    return new Promise((resolve, reject)=>{
        pool.getConnection((err, connection)=>{
            if (err) {
                reject(err)
                return
            }
            resolve(connection)
        })
    })
}


const PerformQuery = async(sql, params = []) => {
    const connection = await getConnection()
    try {
        return new Promise ((reslove , reject) => {
            connection.query(sql, params, (err, results) => {
                if (err){
                    reject(err)
                    return
                }
                reslove(results)
            })
        })
    } 
    catch (error) {
        console.log(error || "Connection Error")
    }
    finally {
        connection.release()
    }
}
export {HOST , PORT , PerformQuery , getConnection}