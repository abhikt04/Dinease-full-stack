import jwt from 'jsonwebtoken';

export const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1]; // Extract the token

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log(decoded); // Check the decoded token

    // Check if the decoded token contains an admin property
    if (decoded.admin) {
      next(); // Continue to the next middleware or route handler
    } else {
      return res.status(403).json({ message: 'Not an admin token' });
    }
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
