const mongoose = require("mongoose");
var uniqid = require('uniqid'); 
const { ContactSchema } = require("../schema/contact");
var uniqid = require('uniqid'); 
const { UserSchema } = require("../schema/user");

const CreateContact = async (req, res) => {
    try{
        const {creator, friend} = req.body

        if(creator,friend){

            const user = mongoose.model("user", UserSchema);
            const find_creator = await user.aggregate([
                {$match:{user_id:creator}},
                {$unset: ["password"]}
            ])
            const find_friend = await user.aggregate([
                {$match:{user_id:friend}},
                {$unset: ["password"]}
            ])

            if(find_friend[0] !== undefined && find_creator[0] !== undefined){

                const contact = mongoose.model("contact", ContactSchema);
                const find_contact = await contact.aggregate([
                    {$match:{creator:creator, friend: friend}},
                ])
                const find_contact_rev = await contact.aggregate([
                    {$match:{creator:friend, friend: creator}},
                ])

                if(find_contact[0] == undefined && find_contact_rev[0] == undefined){
                    await contact.create({ 
                        creator: creator,
                        room: uniqid("room_"),
                        friend: friend,
                        date: Date.now()
                    });
                    const all_user_contacts = await contact.aggregate([
                        {$match:{creator:creator}},
                    ])
                    res.send({data: all_user_contacts, msg:"success"})
                }
                else{
                    const all_user_contacts_creator = await contact.aggregate([
                        {$match:{$and: [{creator:creator},{friend:friend}]}},
                    ])
                    const all_user_contacts_friend = await contact.aggregate([
                        {$match:{$and: [{creator:friend},{friend:creator}]}},
                    ])


                    if(all_user_contacts_creator[0] !== undefined){
                        res.send({data: all_user_contacts_creator, msg:"contact is already exist"})
                    }
                    else if(all_user_contacts_friend[0] !== undefined){
                        res.send({data: all_user_contacts_friend, msg:"contact is already exist"})
                    }
                    
                }
               

            }
            else{
                res.send({data: false, msg:"user dose not exist"})
            }
        }
        else{
            res.send({data: false, msg:"please enter the info"})
        }
    }
    catch(err){
        console.log(err)
    }
}

exports.CreateContact = CreateContact