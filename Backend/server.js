const express=require("express");
const cors=require("cors");

const moodRoutes=require("./routes/mood");
const app=express();

app.use(cors());
app.use(express.json());

app.use("/mood",moodRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>
console.log(`Server in ${PORT}`))