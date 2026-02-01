import User from '../models/User.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import ErrorResponse from '../utils/errorResponse.js';
import { sendTokenResponse, clearTokenCookie } from '../utils/sendToken.js';
import bcrypt from 'bcryptjs';

export const register = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      role,
      companyName,
      gstin,
      couponCode,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });
    }
    if (!['customer', 'vendor'].includes(role)) {
      return next(new ErrorResponse('Invalid role selected', 400));
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered. Try a different one!",
      });
    }

    if (role === 'vendor') {
      if (!companyName || !gstin) {
        return next(
          new ErrorResponse(
            'Company name and GSTIN are required for vendor accounts',
            400
          )
        );
      }
    }
    const existingUsername = await User.findOne({ name });
    if (existingUsername) {
      return res.status(409).json({
        success: false,
        message: "Username already taken. Please choose another one!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userData = {
      name,
      email,
      password: hashedPassword,
      role,
      couponCode: couponCode || undefined,
    };

    if (role === 'vendor') {
      userData.companyName = companyName;
      userData.gstin = gstin;
    }

    const user = await User.create(userData);

    sendTokenResponse(user, 201, res);
  } catch (error) {
    console.error("Error during registration:", error);
    res.status(500).json({
      success: false,
      message: `Server error, please try again later. ${error.message}`,
    });
  }
};


export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorResponse('Please provide an email and password', 400));
  }

  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return next(new ErrorResponse('Invalid credentials', 401));
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return next(new ErrorResponse('Invalid credentials', 401));
  }

  if (!user.isActive) {
    return next(new ErrorResponse('Account is deactivated. Please contact support', 403));
  }

  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  sendTokenResponse(user, 200, res);
});

export const logout = asyncHandler(async (req, res, next) => {
  clearTokenCookie(res);

  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
});

export const getMe = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);

  res.status(200).json({
    success: true,
    data: user
  });
});

export const updateDetails = asyncHandler(async (req, res, next) => {
  const fieldsToUpdate = {
    name: req.body.name,
    email: req.body.email,
    companyName: req.body.companyName,
    phone: req.body.phone,
    address: req.body.address
  };

  Object.keys(fieldsToUpdate).forEach(
    key => fieldsToUpdate[key] === undefined && delete fieldsToUpdate[key]
  );

  const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    data: user
  });
});


export const updatePassword = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id).select('+password');

  if (!(await bcrypt.compare(req.body.currentPassword, user.password))) {
    return next(new ErrorResponse('Password is incorrect', 401));
  }

  user.password = req.body.newPassword;
  await user.save();

  sendTokenResponse(user, 200, res);
});




export default {
  register,
  login,
  logout,
  getMe,
  updateDetails,
  updatePassword
};
