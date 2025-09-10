const mongoose = require("mongoose");
const { UserSchema } = require("../schema/user");
var uniqid = require('uniqid'); 

const CreateUser = async (req, res) => {
    const {name, password, email} = req.body
    const user = mongoose.model("user", UserSchema);

    if(name, password, email){

        const find_user = await user.findOne({email:email})

        // if user found
        if(find_user){

            //check password
            if(find_user.password == password && find_user.name == name){
                res.header("Access-Control-Expose-Headers", "*")
                res.set("user_id", find_user.user_id)
                res.send({msg: "logged", success: true})
            }
            else{
            res.send({msg: "password or username is wrong", success: false})
            }
            
        }
        else{
            const join_date = Date.now()

            await user.create({ 
                name: name, 
                password: password,
                email: email,
                date: join_date,
                date1: Date(),
                user_id: uniqid("xo")
            });

            const get_user = await user.findOne({email:email})
            res.header("Access-Control-Expose-Headers", "*")
            res.set("user_id", get_user.user_id)
            res.send({msg: "user added", success: true})
        }

    }
    else{
        res.send({msg: "please enter your information", success: false})
    }
}

exports.CreateUser = CreateUser