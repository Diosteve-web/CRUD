import express from "express";
import path from "path";
import url from "url";

const postserver = express();// to create the server with express

const PORT = process.env.PORT || 3000;// to set the port for the server

const pathname = url.fileURLToPath(import.meta.url);
const _dirname = path.dirname(pathname);
const filename = path.join(_dirname, "fronted", "home.html");
console.log(filename);

const  users =[{
    id:1,
    name:"diost",
    email:"john2empilo@gmail.com",
    password:"123456",
    jwt:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibmFtZSI6ImRpbyIsImVtYWlsIjoiam9objJlbXBpbG9AZ21haWwuY29tIiwicGFzc3dvcmQiOiIxMjM0NTYiLCJpYXQiOjE2ODg4ODQyMDAsImV4cCI6MTY4ODg5MDgwMH0.7s8nqkKz8lHh2u7vN8sLh3eXo1a2z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z5z",
}]

const middleware = ((req, res, next) => {
if(req.url=== "api/post"){
    res.setHeader("Content-Type", "application/json");
    res.status(200);

}
next();
});

postserver.get("/api/post", middleware, (req, res) => {
    //this to link to get the /api/post with ternary operation
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ message: "success" });
    res.send(users);
}
);

// create a post request to create a new user
postserver.post("/api/post", middleware, (req, res) => {
    const { name, email, password } = req.body;
    const id = users.length +
1;


postserver.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
}
)});