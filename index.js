let express = require('express');
let app = express();
let path = require('path');
let fs = require('fs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");


app.get('/',(req,res)=>{
    fs.readdir('./files',(err,files)=>{
        res.render("index",{files:files});
    })
})

app.post('/create',(req,res)=>{
   fs.writeFile(`./files/${req.body.task}.txt`,`${req.body.detail}`,(err)=>{
    //console.log(err);
   })
   res.redirect("/");
})

app.get('/file/:filename',(req,res)=>{
    fs.readFile(`./files/${req.params.filename}`,"utf-8",(err,data)=>{
        res.send(data);
    })
})

app.get('/delete/:filename',(req,res)=>{
    fs.unlink(`./files/${req.params.filename}`,(err)=>{
        //console.log(err);
    })
    res.redirect('/');
})

app.listen('3000');

