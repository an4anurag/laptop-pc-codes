const express = require('express');
const { getAllContacts, createNewContact, getContact, updateContact, deleteContact } = require('../controllers/contacts.controller');
const router = express.Router();

router.route('/').get(getAllContacts).post(createNewContact)
router.get('/:id', getContact)
router.put('/:id', updateContact)
router.delete('/:id', deleteContact)

module.exports = router;