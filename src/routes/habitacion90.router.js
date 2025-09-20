const express = require('express');
const router = express.Router();
const habitacion90Controller = require('../controllers/habitacion90.controller');

router.get('/', habitacion90Controller.index);
router.get('/create', habitacion90Controller.create);
router.post('/', habitacion90Controller.store);
router.get('/:id', habitacion90Controller.show);

module.exports = router;