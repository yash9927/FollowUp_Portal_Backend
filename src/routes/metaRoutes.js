const express = require('express');
const router = express.Router();
const meta = require('../controllers/metaController');

router.get('/customer-statuses', meta.customerStatuses);
router.get('/services', meta.services);
router.get('/followup-types', meta.followupTypes);
router.get('/followup-priorities', meta.followupPriorities);
router.get('/followup-statuses', meta.followupStatuses);
router.get('/communication-types', meta.communicationTypes);
router.get('/communication-directions', meta.communicationDirections);
router.get('/template-types', meta.templateTypes);

module.exports = router;
