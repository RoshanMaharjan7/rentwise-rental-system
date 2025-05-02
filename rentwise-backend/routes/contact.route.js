const express = require("express");
const router = express.Router();

const {
  createContact,
  getContacts,
  getContactById,
  deleteContactById,
} = require("../controllers/contact.controller");
const authenicate = require("../middlewares/auth.middleware");

router.post("/", createContact);
router.get("/", authenicate, getContacts);
router.get("/:id", authenicate, getContactById);
router.delete("/:id", authenicate, deleteContactById);

module.exports = router;