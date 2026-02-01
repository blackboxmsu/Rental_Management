import jwt from 'jsonwebtoken';

export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};
    
export const sendTokenResponse = (user, statusCode, res) => {
 
  const token = generateToken(user._id);

  const options = {
    expires: new Date(
      Date.now() + process.env.JWT_COOKIE_EXPIRE * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', 
    sameSite: 'strict'
  };

  const userObject = user.toObject();
  delete userObject.password;

  res
    .status(statusCode)
    .cookie('token', token, options)
    .json({
      success: true,
      token,
      user: userObject
    });
};

export const clearTokenCookie = (res) => {
  res.cookie('token', "", {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });
};

export default { sendTokenResponse, clearTokenCookie };
