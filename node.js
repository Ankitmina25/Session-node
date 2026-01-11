const express= require('express');
const pool=require('./connection');
const app=express();
app.use(express.json());

app.post('/user', async(req,res)=>{

        const {name,age,email}= req.body;
        const result= await pool.query(
            "INSERT INTO users (name,age,email) VALUES ($1,$2,$3) RETURNING *",[name,age,email]
        );
        res.json(result.rows[0]);
   
});

app.get('/user/:id', async(req,res)=>{
        const {id}=req.params;
        const result= await pool.query(
            'SELECT * FROM users WHERE id =$1',[id]
        );

        res.json(result.rows[0]);
});
app.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;
  
  const result = await pool.query(
    "UPDATE users SET name=$1, email=$2, age=$3 WHERE id=$4 RETURNING *",
    [name, email, age, id]
  );

    res.json(result.rows[0]);
})

app.listen(3000);