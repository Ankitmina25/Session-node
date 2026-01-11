const {Pool}= require('pg');

const pool= new Pool({
    user:"postgres",
    host:"localhost",
    database:"Mydb",
    password:"251200",
    port:5432
})

module.exports=pool;