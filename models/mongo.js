const mongoose=require('mongoose');
mongoose.connect(`mongodb://127.0.0.1:27017/manju`);
const mschema=mongoose.Schema({
    imgurl:String,
    name:String,
    rollno:Number,
    email:String
});
module.exports=mongoose.model("student",mschema);