const Paste = require("../models/Paste");
const { nanoid } = require("nanoid");

exports.createPaste = async function (req, res) {
  const paste = new Paste({
    content: req.body.content,
    pasteId: nanoid(8)
  });

  await paste.save();
  res.json(paste);
};

exports.getPaste = async function (req, res) {
  const paste = await Paste.findOne({ pasteId: req.params.id });
  res.json(paste);
};
