const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main().then(() => {
    console.log("connection sucessful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
    {
        from: "rohit",
        to: "rohan",
        msg: "you are very intelligent",
        created_at: new Date()
    },
    {
        from: "neha",
        to: "preeti",
        msg: "send me notes for the exam",
        created_at: new Date()
    },
    {
        from: "raj",
        to: "aman",
        msg: "what are doing bro",
        created_at: new Date()
    },
    {
        from: "roshan",
        to: "irfan",
        msg: "you are very beautiful",
        created_at: new Date()
    },
    {
        from: "riya",
        to: "ragini",
        msg: "today you are going to collage",
        created_at: new Date()
    },
];

Chat.insertMany(allChats);
