const express = require('express');
const router = express.Router();
const meta = require('../controllers/metaController');

router.get('/customer-statuses', meta.getCustomerStatuses);
router.get('/services', meta.getServices);
router.get('/followup-types', meta.getFollowupTypes);
router.get('/followup-priorities', meta.getFollowupPriorities);
router.get('/followup-statuses', meta.getFollowupStatuses);
router.get('/communication-types', meta.getCommunicationTypes);
router.get('/communication-directions', meta.getCommunicationDirections);
router.get('/template-types', meta.getTemplateTypes);

module.exports = router;
