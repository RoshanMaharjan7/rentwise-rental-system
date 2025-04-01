const contactModel = require("../models/contact.model");
const { StatusCodes } = require("http-status-codes");

const createContact = async (req, res) => {
  try {
    const { firstName, lastName, email, message } = req.body;

  if (!firstName || !lastName || !email || !message) {
    return res.status(StatusCodes.BAD_REQUEST).json({ error: "Please fill in all fields" });
  }

  const contact = await contactModel.create({ firstName, lastName, email, message });

    res.status(StatusCodes.CREATED).json({
    success: true,
    message: "Contact created successfully",
    contact,
  });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error creating contact",
      error,
    });
  }
};

const getContacts = async (req, res) => {       
  try {

    const contacts = await contactModel.find();

    if (contacts.length === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({ error: "No contacts found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Contacts fetched successfully",
      contacts,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error fetching contacts",
      error,
    });
  }
};

const getContactById = async (req, res) => {
  try {
    const { id } = req.params;
    const contact = await contactModel.findById(id);

    if (!contact) {
      return res.status(StatusCodes.NOT_FOUND).json({ error: "Contact not found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Contact fetched successfully",
      contact,
    });
    
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error fetching contact",
      error,
    });
  }
};          

const deleteContactById = async (req, res) => {             
  try {
    const { id } = req.params;
    const contact = await contactModel.findByIdAndDelete(id);

    if (!contact) {
      return res.status(StatusCodes.NOT_FOUND).json({ error: "Contact not found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Contact deleted successfully",
      contact,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error deleting contact",
      error,
    });
  }
};

module.exports = { createContact, getContacts, getContactById, deleteContactById };