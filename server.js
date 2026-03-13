console.log("Hi im working now !!!");

//part config
const part = 3001;
//express config
const exp = require('express');
//config the server application
const app = exp();



app.listen(part,()=>{
    console.log("server started at part: $(part}. \n enter ctrl+c to the server");
    
});