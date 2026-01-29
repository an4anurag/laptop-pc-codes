const express = require('express');
const app = express();
const port = 3000;
const host = 'localhost';



app.use(express.json());
app.use("/health", async (req, res) =>{
    res.status(200).json({message: "OK----------hojohojojoj"});
})


app.listen(port, host, () => {
    console.log(`Server is running on http://${host}:${port}`);
})