const express=require('express');
const man=express();
const smodel=require('./models/mongo.js');
man.use(express.json());
man.use(express.urlencoded({extended:true}));
const path=require('path');
const { name } = require('ejs');
man.set('view engine','ejs');
man.use(express.static(path.join(__dirname,'public')));

man.get('/',(req,res)=>{
    res.render("ind");
})
man.get('/create',async(req,res)=>{
    let createdstdent=await smodel.create({
        name:"manjunath",
        rollno:12,
        email:"manju@gmail.com"
    })
    let createdstdent1=await smodel.create({
        name:"manjunathtyarsi",
        rollno:123,
        email:"manju1@gmail.com"
    })
    res.send({createdstdent,createdstdent1});
});
man.post('/login', async(req,res)=>{
    // man.get('/create',async(req,res)=>{
    let createdstdent=await smodel.create({
        imgurl:req.body.img,
        name:req.body.un,
        rollno:req.body.no,
        email:req.body.mail
     })
    
    // res.send(createdstdent);
    res.redirect('/read');
    
});
man.post('/search', async(req,res)=>{
    // man.get('/create',async(req,res)=>{
    let searchedstdent=await smodel.find({rollno:req.body.sno});

  
    
    // res.send(createdstdent);
    res.render('search1',{searchst:searchedstdent,typedno:req.body.sno});

});
// })


man.get('/read',async(req,res)=>{
    let readdstdent=await smodel.find();
    res.render("read",{dataArray:readdstdent});
});
// man.get('/dele',(req,res)=>{
//     man.post('/delete',async(req,res)=>{
//     let dstdent=await smodel.findOneAndDelete({rollno:req.body.dno});
//     res.send(dstdent);
// });

// })
man.post('/delete',async(req,res)=>{
    let dstdent=await smodel.findOneAndDelete({rollno:req.body.dno});
    res.send(dstdent);
});
man.post('/dele',async(req,res)=>{
    let dstdent1=await smodel.findOneAndDelete({rollno:req.body.m});
    res.redirect("/read")
});
// man.post('/submit_image',async(req,res)=>{
//     let img=req.body.image-upload;
//     console.log(img);
//     res.render("read",{ui:img});
// })
man.post('/updatepage',async(req,res)=>{
    res.render("update",{id1:req.body.userid,name1:req.body.mn,rollno1:req.body.pn,email1:req.body.nn});

})
man.post('/update',async(req,res)=>{
    // console.log(req.body);
    try{
    const userid1=req.body.userid;

    await smodel.findByIdAndUpdate(userid1,{name:req.body.m1,rollno:req.body.p1,email:req.body.n1});
    
  res.redirect('/read');}
  catch (err) {
        console.error(err);
        res.status(500).send("An error occurred during update.");
    }
});

man.listen(3000);
// console.log(http://)