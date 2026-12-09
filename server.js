const express = require("express")
const app = express()
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));
app.use(express.json());
const users = [
    {
        "id": 1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "id": 2,
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
]
//get or read
app.get("/api/users", function (req, res) {
    res.status(200).json(users);
});
//post or create 
var newid = 3;
app.post("/api/users", function (req, res) {
    const newUser = {
        "id": newid++,
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    };
    users.push(newUser);
    res.status(201).json({
        "message": "user added successfully",
        newUser
    });
}

);

//get random user
app.get("/api/users/randomuser", function (req, res) {
    if (users.length === 0) {
        return res.status(404).json({ "message": "no users found" });
    }
    const randomIndex = Math.floor(Math.random() * users.length);
    return res.status(200).json(users[randomIndex]);
});

//get user from id

app.get("/api/users/:id", function (req, res) {
    const id = Number(req.params.id);
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return res.status(404).json({ "message": "user not found" });
    }
    const user = users[index];
    return res.status(200).json(user);
});
//delete user
app.delete("/api/users/:id", function (req, res) {
    const id = Number(req.params.id);
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return res.status(404).json({ "message": "user not found" });
    }
    const user = users[index];
    users.splice(index, 1);
    users.forEach((u, i) => { u.id = i + 1; });
    newid = users.length + 1;
    return res.status(200).json({ "message": "user deleted successfully", user });
});
// update user
app.patch("/api/users/:id", function (req, res) {
    const id = Number(req.params.id);
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return res.status(404).json({ "message": "user not found" });
    }
    const user = users[index];
    user.name = req.body.name || user.name;
    user.gender = req.body.gender || user.gender;
    user.image = req.body.image || user.image;
    return res.status(200).json({ "message": "user updated successfully", user });
});
//random user api 
app.get("/api/randomuser", function (req, res) {
    res.status(200).json(users);
});

app.listen(port, function () {
    console.log("server is running on http://localhost:" + port)

})


