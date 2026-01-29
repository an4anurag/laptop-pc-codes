const asyncHandler = require('express-async-handler')
//@desc get all Contact
//@route GET /api/contacts
//@access public
const getAllContacts = async (req, res) => {
    res.status(200).json({ message: "getAllContacts called" })
}

//@desc Create a Contact
//@route POST /api/contacts
//@access public
const createNewContact = asyncHandler(async (req, res) => {
    const {name, email, phone} = req.body;
    if(!name || !email || !phone){
        res.status(403)
        throw new Error("All fields mendetory.")
    }
    res.status(200).json({ message: "createNewContact called" })
})

//@desc get a Contact
//@route GET /api/contacts/id
//@access public
const getContact = async (req, res) => {
    res.status(200).json({ message: "getContact called" })
}

//@desc update a Contact
//@route PUT /api/contacts/id
//@access public
const updateContact = async (req, res) => {
    res.status(200).json({ message: "updateContact called" })
}

//@desc delete a Contact
//@route DELETE /api/contacts/id
//@access public
const deleteContact = async (req, res) => {
    res.status(200).json({ message: "deleteContact called" })
}


module.exports = { getAllContacts, createNewContact, getContact, updateContact, deleteContact }