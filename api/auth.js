export default function handler(req, res) {
  // Set your password here
  const CORRECT_PASSWORD = "password";
  
  // Check if password is provided in query
  const { pwd } = req.query;
  
  if (pwd === CORRECT_PASSWORD) {
    // Password correct - serve the case study
    res.status(200).json({ authenticated: true });
  } else {
    // Password incorrect
    res.status(401).json({ authenticated: false, message: "Invalid password" });
  }
}