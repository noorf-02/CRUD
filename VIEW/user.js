const express = require('express');
const Router = express.Router();
const { GetUser,PostUser } = require('../CONTROLLER/user');

Router.get('/users', GetUser);
Router.post('/registerUser', PostUser);
// Router.get('/singleUser', GetSingleUser);
// Router.patch('/updateUser', UpdateUser);
// Router.delete('deleteUser', DeleteUser);

module.exports = Router;