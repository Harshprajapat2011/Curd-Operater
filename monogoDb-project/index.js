let express = require("express")
let cors=require("cors")
const { dbConnection } = require("./dbConnection")
const { ObjectId } = require("mongodb")
let app = express()
app.use(cors())

app.use(express.json())

let token="12345"

let checktoken=(req,res,next)=>{
    if(req.query.token==undefined){
        let obj={
           status:0,
           msg:"please fill token"
        }
        return res.send(obj)
}
if(req.query.token!=token){
    let obj={
       status:0,
       msg:"please fill valid token"
    }
    return res.send(obj)
}
  next()
}

app.post("/student/insert", async (req, res) => {

  let {studentname,studentnum,studentmail}=req.body
    let dataBaseconnection = await dbConnection();
    let studenttable = await dataBaseconnection.createCollection('student')

    let checkemailid=await studenttable.findOne({studentmail})
    if(checkemailid){
        let obj={
            "status":0,
            "msg":"email id alerdy in use",
            
        }
        return res.send(obj)
    }
      

    // let resObj = await studenttable.insertOne({
    //     "name": "ummed prajapat",                                  ///ye static entry
    //     "age": 23
    // })
    let resObj = await studenttable.insertOne({                     ///ye body se lene ke liye 
        studentname,
        studentnum,
        studentmail
    })

    let obj = {
        "status": 1,
        "msg": 'ok done',
        resObj
    }
    res.send(obj)
})

app.get("/student/view",checktoken,async (req,res)=>{
      let viewdata=await dbConnection();
      let viewtable=await viewdata.createCollection('student');
       let data=await viewtable.find().toArray();

       let obj={
        "status":1,
        "msg":'ok seen',
        data
       }
       res.send(obj)

    })

    app.delete("/student/delete/:id",async(req,res)=>{
        let {id}=req.params;
        let deletedata=await dbConnection();
        let deletetable=await deletedata.createCollection('student');
        let result=await deletetable.deleteOne({_id:new ObjectId(id)})
        let obj ={
            "status":1,
            "msg":"delete done",
            result
        }
        res.send(obj)

    })
    app.get("/student/view/:id",async (req,res)=>{
        let {id}=req.params
        let updatedata=await dbConnection();
        let updatetable=await updatedata.createCollection('student');
         let data=await updatetable.findOne({_id:new ObjectId(id)});
  
         let obj={
          "status":1,
          "msg":'ok seen',
          data
         }
         res.send(obj)
  
      })

      app.put("/student/view/update/:id",async (req,res)=>{
        let {id}=req.params
        let {studentname,studentmail,studentnum}=req.body
        let updatedata=await dbConnection();
        let updatetable=await updatedata.createCollection('student');
         let data=await updatetable.updateOne({_id:new ObjectId(id)},{
            $set:{
                studentname,
                studentmail,
                studentnum
            }
        }
         )

        
         let obj={
          "status":1,
          "msg":'ok update',
          data
         }
         res.send(obj)
  
      })




app.listen(9000, () => {
    console.log("Server is running on port 9000")             ////http://localhost:9000/student/
                                                                 //// https nahi chale to http

})