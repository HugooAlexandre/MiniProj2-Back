const express = require('express');
const { body, param } = require('express-validator');
const ExpertController = require('../controllers/expert.controller');
const AuthController = require("../controllers/auth.controller");

const router = express.Router();


const validateId = [
    param("id").isMongoId()
];

const validateCreate = [
    body('name').isString(),
    body('telefone').isString(),
    body('apresentacao').isString(),
    body('codpostal').isString(),
    body('creation_date').isISO8601(),
    body('morada').isString(),
    body('nif').isString(),
    body('especializacao').isString(),
];


router.use(AuthController.checkAuth);



router.route('/')
    .get(ExpertController.get)
    .post(validateCreate, ExpertController.create);


router.put("/deactivate/:id", validateId, ExpertController.deactivate);
router.put("/activate/:id", validateId, ExpertController.activate);


router.route('/:id')
    .get(validateId, ExpertController.getOne)
    .put(validateId, ExpertController.update)
    .delete(validateId, ExpertController.delete);

module.exports = router;