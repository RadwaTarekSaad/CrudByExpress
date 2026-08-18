const express=require("express");
const app=express();
const fs=require("node:fs");
const path=require("node:path")
const port=3000;
const data=fs.readFileSync(path.resolve("./index.json"),{encoding:"utf-8"});
const dataParse=JSON.parse(data);


app.use(express.json())
//part2 Q1.
app.post("/user",(req,res,next)=>{
    const {name,age,email}=req.body;
    const userExist=dataParse.find((user)=>{
        return user.email===email
    })
    if(userExist){
       return res.status(409).json({message:"Email already exists"});
    }

    dataParse.push({name,age,email});
     fs.writeFileSync(path.resolve("./index.json"),JSON.stringify(dataParse));
     res.status(201).json({message:"user added successfully"})

   
})

//Q2.
app.patch("/user/:id",(req,res,next)=>{
   const{id}= req.params;
    const{name,age,email} =req.body;
   let updatedField;
   const findUser=dataParse.find((user)=>{
    return user.id ==id
   })
 if(findUser){
   if(name!==undefined){
   findUser.name=name;
    updatedField="name"
   
}
if(age!==undefined){
    findUser.age=age;
     updatedField="age"
     
}
if(email!==undefined){
    findUser.email=email;
     updatedField="email"
      
}
fs.writeFileSync(path.resolve("./index.json"),JSON.stringify(dataParse));
  return res.status(200).json({message:`user ${updatedField} updated successfully`})

}
return res.status(404).json({message:"user ID not found"})


})



//Q3.
app.delete("/user/:id",(req,res,next)=>{
   const{id}= req.params;
  
   const userExist=dataParse.findIndex((user)=>{
    return user.id ==id
     })

     if( userExist !==-1){
        dataParse.splice(userExist,1);
         fs.writeFileSync(path.resolve("./index.json"),JSON.stringify(dataParse));
        return res.status(200).json({message:"user deleted successfully"})

     }
     return res.status(404).json({message:"user ID not found"})


    
    })



 //Q4.
 app.get("/user/getByName",(req,res,next)=>{
 const{name}=req.query;

 const getUser=dataParse.find((user)=>{
    return user.name==name;
 })

 if(getUser){
    return res.status(200).json(getUser);
 }
return res.status(404).json({message:"username not found"})

 })   
 

 //Q5.
 app.get("/user",(req,res,next)=>{

return res.status(200).json(dataParse)

 }) 



 //Q6.

 app.get("/user/filter", (req, res,next) => {
  const { minAge } = req.query;
  const filteredUsers = dataParse.filter((user) => {
    return user.age >= Number(minAge);
  })
if(filteredUsers.length > 0 ){
  return res.status(200).json(filteredUsers);
}
return res.status(404).json({message:"no user found"});
});


//Q7.
app.get("/user/:id",(req,res,next)=>{
 const{id}=req.params;

 const getUser=dataParse.find((user)=>{
    return user.id==id;
 })

 if(getUser){
    return res.status(200).json(getUser);
 }
return res.status(404).json({message:"user not found"})

 }) 













app.listen(port,()=>{
    console.log(`server is running on port ${port}`)

})