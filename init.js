const mongoose = require('mongoose');
const Chat = require('./models/chats.js');

main().then(
  console.log("your database is connected")
).catch(err => console.log(err))
  

async function main() {
mongoose.connect("mongodb://127.0.0.1:27017/watsapp");
}

let allChats = [
{
  from: "user1",
  to: "user2",
  message: "Hello, how are you?"
},
{  from: "user2",
  to: "user1",
  message: "I'm good, thanks! How about you?"
},

];

Chat.insertMany(allChats);



