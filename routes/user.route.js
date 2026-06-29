const express = require("express");
const {
    register,
    login,
    getform,
    getdeleteform,
    deleteone,
} = require("../controller/user.controller");
const router = express.Router();

router.get("/user", getform);
router.post("/register", register);
router.get("/deleteform", getdeleteform);
router.post("/delete", deleteone);

router.get("/getlogin", (req, res) => {
    res.render("loginform");
});
router.post('/login', login)


module.exports = router;

// assignment: create a new app registering student, login (find a user), dashboard to display all registered student, and a way to edit and delete a user (data)