const express = require('express');
const { body, param } = require('express-validator');
const SponsorController = require('../controllers/sponsor.controller');
const AuthController = require("../controllers/auth.controller");

const router = express.Router();


const validateId = [
    param("id").isMongoId()
];

const validateCreate = [
    body('name').isString(),
    body('animal').isString(),
    body('valor').isInt(),
    body('creation_date').isISO8601(),
    body('nif').isString(),
    body('cidade').isString(),
    body('codpostal').isString(),
    body('morada').isString(),
    body('telefone').isString(),
];


router.use(AuthController.checkAuth);


router.route('/')
    .get(SponsorController.get)
    .post(validateCreate, SponsorController.create);

router.put("/deactivate/:id", validateId, SponsorController.deactivate);
router.put("/activate/:id", validateId, SponsorController.activate);


router.route('/:id')
    .get(validateId, SponsorController.getOne)
    .put(validateId, SponsorController.update)
    .delete(validateId, SponsorController.delete);

module.exports = router;