const express = require('express');
const User = require('../MODEL/user');

const PostUser = async (req,res)=>{
    const { firstName, lastName } = req.body;
    const postedUser = await User.create({firstName:firstName,lastName:lastName});
    res.send(postedUser);
}

const GetUser = async (req, res)=>{
    const data = await User.find([]); 
    res.send(data);
}

module.exports = { GetUser, PostUser };