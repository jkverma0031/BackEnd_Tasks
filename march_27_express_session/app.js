const express = require('express');
const session = require('express-session');
const FileStore = require('session-file-store')(session);

const app = express();
app.use(express.urlencoded({ extended: true }));

app.use(session({
    store: new FileStore({}),
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: false,
    // cookie:{
    //     maxAge: 60*60*1000 
    // }
}))

app.set('view engine', 'ejs');

app.get('/login', (req, res) => {
    if(req.session.uname){
        return res.redirect('/home');
    }
    res.render('login');
});

app.post("/login", (req, res) => {
    const {username} = req.body;
    req.session.uname =  {username};
    res.redirect('/home');
});

app.get('/home', (req, res) => {
    if(!req.session.uname){
        return res.redirect('/login');
    }
    res.render('home', { "uname": req.session.uname.username });
});

app.get('/profile', (req, res) => {
    if(!req.session.uname){
        return res.redirect('/login');
    }  
    res.render('profile', { "uname": req.session.uname.username });
});

app.get('/logout', (req, res) => {  
    req.session.destroy(() => {
        res.render('logout');
    });
});

app.listen(7000, () => {
    console.log('Server is running on port http://localhost:7000');
});

