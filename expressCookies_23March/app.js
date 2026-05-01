const express = require('express');
const app = express();

const cookieparser = require('cookie-parser');

app.use(cookieparser());

app.get('/setcookie', (req, res) => {
    res.cookie('Uname', 'SectionFC'),
    {max_Age: 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: false,
    }
    res.send('Cookie has been set');
});

app.get('/getcookie', (req, res) => {
    const data = req.cookies.Uname; 



    
    if(data){
        res.send(data);
    }
    else{
        res.send('No cookie found');
    }
});

app.get('/deletecookie', (req, res) => {
    const data = req.cookies.Uname;
    if(data){
        res.clearCookie('Uname');
        res.send('Cookie has been deleted');
    }
    else{
        res.send('No cookie found');
    }
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});