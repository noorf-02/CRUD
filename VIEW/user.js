const express = require('express');
const Router = express.Router;

Router.get('/users', GetUser);
Router.get('/singleUser', GetSingleUser);
Router.post('/registerUser', PostUser);
Router.patch('/updateUser', UpdateUser);
Router.delete('deleteUser', DeleteUser);

module.exports = Router;