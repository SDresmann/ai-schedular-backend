// routes/microsoftRoutes.js
import express from 'express';

const router = express.Router();

router.get('/api/ms-health', (req, res) => {
  res.json({
    ok: true,
    route: '/api/ms-health',
    message: 'Microsoft Graph integration is active (no OAuth routes needed).',
  });
});

export default router;
