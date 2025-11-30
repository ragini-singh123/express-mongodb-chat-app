const express = require("express");
const app = express();
const path = require("path");
const Chat = require("./models/chats.js");
const methodoverride = require("method-override");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodoverride("_method"));

const mongoose = require("mongoose");

main()
  .then(console.log("your database is connected"))
  .catch((err) => console.log(err));

async function main() {
  mongoose.connect("mongodb://127.0.0.1:27017/watsapp");
}

app.get("/", (req, res) => {
  res.send("this is home page");
});

//chat route
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  console.log(chats);
  res.render("index.ejs", { chats: chats });
});

//new chat route
app.get("/chats/New", (req, res) => {
  res.render("new.ejs");
});

//add new chat route
app.post("/chats", (req, res) => {
  let { from, to, message } = req.body;
  let newChat = new Chat({
    from: from,
    to: to,
    message: message,
  });

  newChat.save();
  console.log(newChat);
  res.redirect("/chats");
});

//edit chat route
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chatfind = await Chat.findById(id);

  res.render("edit.ejs", { chat: chatfind });
});

//update chat route
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { message: newMsg } = req.body;
  let updatedChat = await Chat.findByIdAndUpdate(
    id,
    { message: newMsg },
    { runValidators: true, new: true }
  );
  console.log(updatedChat);
  res.redirect("/chats");
});

//delete chat route
app.delete("/chats/:id", async(req, res) => {
  let { id } = req.params;
  let deletedChat = await Chat.findByIdAndDelete(id);
  console.log(deletedChat);
  res.redirect("/chats");
});

app.listen(8080, (req, res) => {
  console.log("server is working");
});
