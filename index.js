const express=require('express');
const app=express();
let port = 8000;
app.use(express.json());


const data=[
    {id:1,name:'Anchal',age:20},
    {id:2,name:'Aneka',age:21},
    {id:3,name:'Ananya',age:19}
];


app.get('/',(req,res)=>{
    res.send('Hello World');
});
app.get('/getdata',(req,res) =>{
    res.json(data);
})


app.post('/savedata',(req,res)=>{
    const newData=req.body;
    data.push(newData);
    res.json({messaga:'Data saved successfully',data:newData});
});
app.delete('/deletedata/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const index=data.findIndex(item=>item.id==id);
    if(index!==-1){
        data.splice(index,1);
        res.json({message:'Data deleted successfully'});
    }else{
        res.status(404).json({message:'Data not found'});
    }
})

app.put('/updatedata/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedData = req.body;

    const index = data.findIndex(item => item.id === id);

    if (index !== -1) {
        // old data ko update karo
        data[index] = { ...data[index], ...updatedData };

        res.json({
            message: 'Data updated successfully',
            data: data[index]
        });
    } else {
        res.status(404).json({
            message: 'Data not found'
        });
    }
});



app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});