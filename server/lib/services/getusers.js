const mongoose = require("mongoose");
const { UserSchema } = require("../schema/user");

const GetUsers = async (req, res) => {
    try{
        const user = mongoose.model("user", UserSchema);
        const find_user = await user.aggregate([
            {$unset: ["password"]}
        ])
        res.send(find_user)
    }
    catch(err){
        console.log(err)
    }
}

exports.GetUsers = GetUsers