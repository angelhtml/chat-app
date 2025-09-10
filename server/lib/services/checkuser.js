const mongoose = require("mongoose");
const { UserSchema } = require("../schema/user");

const CheckUser = async (req, res) => {
    try{
        const user_id = req.headers.user_id

        if(user_id){
            const user = mongoose.model("user", UserSchema);
            const find_user = await user.aggregate([
                {$match:{user_id:user_id}},
                {$unset: ["password"]}
            ])
            if(find_user){
                res.send({
                    msg: "user verified!", 
                    success: true,
                    username: find_user[0].name,
                    email: find_user[0].email
                })
            }
            else{
                res.send({msg: "user dose not exist", success: false})
            }
            
        }
        else{
            res.send({msg: "request failed", success: false})
        }
    }
    catch(err){
        console.log(err)
    }
}

exports.CheckUser = CheckUser