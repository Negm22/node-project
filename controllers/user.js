const User = require("../models/user");
const ApiFeature = require("../utils/ApiFeatures");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");

exports.getAllUser = catchAsync(async (req, res, next) => {
  const features = new ApiFeature(User.find({ isDeleted: false }), req.query)
    .filter()
    .fields()
    .sort()
    .search()
    .pagination();
  const users = await features.query;
  const userCount = await User.countDocuments({ isDeleted: false });
  // console.log(req.query);

  res.status(200).json({
    success: true,
    results: users.length,
    userCount,
    limit: +features.limit,
    pages: Math.ceil(userCount / features.limit),
    data: users,
  });
});

exports.getOneUsers = catchAsync(async (req, res, next) => {
  const user = await User.findOne({
    _id: req.params.id,
    isDeleted: false,
  });
  if (!user)
    return next(
      new AppError(404, `User not found with this id ${req.params.id}`),
    );
  res.status(200).json({
    success: true,
    data: user,
  });
});

exports.createUser = catchAsync(async (req, res, next) => {
  const user = await User.create(req.body);
  res.status(201).json({
    success: true,
    message: "User created Successfully",
    data: user,
  });
});

exports.updateUser = catchAsync(async (req, res, next) => {
  const user = await User.findOneAndUpdate(
    { _id: req.params.id, isDeleted: false },
    { ...req.body, updatedAt: new Date() },
    { runValidators: true, returnDocument: "after" },
  );
  if (!user)
    return next(
      new AppError(404, `User not found with this id ${req.params.id}`),
    );
  res.status(200).json({
    success: true,
    message: "User updated successfully",
    data: user,
  });
});

exports.softDeleteUser = catchAsync(async (req, res, next) => {
  const user = await User.findOneAndUpdate(
    { _id: req.params.id, isDeleted: false },
    { isDeleted: true, updatedAt: new Date() },
  );
  if (!user)
    return next(
      new AppError(404, `User not found with this id ${req.params.id}`),
    );
  res.status(204).send();
});

exports.deleteUser = catchAsync(async (req, res, next) => {
  const user = await User.findOneAndDelete({
    _id: req.params.id,
    isDeleted: false,
  });
  if (!user)
    return next(
      new AppError(404, `User not found with this id ${req.params.id}`),
    );
  res.status(200).json({
    success: true,
    message: "User deleted successfully",
    data: user,
  });
});
