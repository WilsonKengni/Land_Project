module.exports = (req, res, next) => {
    const { name, surname, e_mail, password } = req.body;
    if (!name || !surname || !e_mail || !password)
      return res
        .status(400)
        .json({ message: "Tout les champs du formulaire doivent être remplis...!" });
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(e_mail))
      return res.status(400).json({ message: "L'email est invalid !" });
    if (password.length < 6)
      return res.status(400).json({
        message: "Le mot de passe doit avoir au moins 6 charactères !",
      });
    next();
  };
  