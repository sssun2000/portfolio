export default function handler(req, res) {
  // Set your password here
  const CORRECT_PASSWORD = "password";
  const { pwd } = req.query;
  
  if (pwd === CORRECT_PASSWORD) {
    // Password correct - set secure cookie
    const expiryDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toUTCString();
    
    res.setHeader(
      'Set-Cookie',
      `caseStudyAuth=verified; Path=/; Expires=${expiryDate}; HttpOnly; Secure; SameSite=Strict`
    );
    
    res.status(200).json({ authenticated: true });
  } else {
    res.status(401).json({ authenticated: false });
  }
}