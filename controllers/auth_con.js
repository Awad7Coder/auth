const express = require("express");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/Users");
const asyncFn = require("../Middelware/asyncweapper");
const appError = require("../utilites/appError");
const generatetoken = require("../Middelware/generateToken");
const statusText = require("../utilites/statusText");
const mongoose = require("mongoose");


const getAllUsers = asyncFn(async (req,res) => {

    const query = req.query;

    const limit = query.limit || 10;
    const page = query.page || 1;
    const skip = (page - 1) * limit;

    // get all courses) from DB using Course Model
    const users = await User.find({}, {"__v": false, 'password': false}).limit(limit).skip(skip);

    res.json({ status: statusText.SUCCESS, data: {users}});
})

const register = asyncFn(async (req, res, next) => {
  const { name, email, password, role } = req.body;

  const oldUser = await User.findOne({ email: email });

  if (oldUser) {
    const error = appError.create("user already exist", 401, statusText.FAIL);
    return next(error);
  }

  const hashpassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    name,
    email,
    password: hashpassword,
    role,
    avatar:req.file.filename
  });

  const token = generatetoken({
    email: newUser.email,
    id: newUser.id,
    role: newUser.role,
  });
  newUser.token = token;

  await newUser.save();
  res.status(201).json({ status: statusText.SUCCESS, data: { user: newUser } });
});

const login = asyncFn(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email && !password) {
    const error = appError.create(
      "Email and Password are require",
      400,
      statusText.FAIL
    );
    return next(error);
  }

  const user = await User.findOne({ email: email });

  if (!user) {
    const error = appError.create("user not found", 400, statusText.FAIL);
    return next(error);
  }

  const matchpassword = await bcrypt.compare(password, user.password);

  if (user && matchpassword) {
    const token = generatetoken({
      email: user.email,
      id: user.id,
      role: user.role,
    });
    return res.json({ status: statusText.SUCCESS, data: { token } });
  } else {
    const error = appError.create("something wrong", 500, httpStatusText.ERROR);
    return next(error);
  }
});


module.exports = {
    register,
    login,
    getAllUsers
}