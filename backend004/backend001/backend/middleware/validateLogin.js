module.exports = (req, res, next) => {
  const { e_mail, password } = req.body;
  if (!e_mail || !password)
    return res
      .status(400)
      .json({ message: "Le mot de passe et l'addresse e_mail son requis !" });
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(e_mail))
    return res.status(400).json({ message: "L'email est invalid !" });
  if (password.length < 6)
    return res.status(400).json({
      message: "Le mot de passe doit avoir au moins 6 charactères !",
    });
  next();
};
