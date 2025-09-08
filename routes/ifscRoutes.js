const express = require('express');
const router = express.Router();
const { getIfsc } = require('../services/ifscService');

router.get('/:code', async (req, res) => {
  const code = req.params.code;
  if (!code) return res.status(400).json({ error: 'IFSC code required' });

  try {
    const result = await getIfsc(code);
    return res.json({
      ok: true,
      source: result.source,
      data: result.data
    });
  } catch (err) {
   
    console.error('Error fetching IFSC', err.message || err);
  
    return res.status(502).json({ ok: false, error: 'Failed to fetch IFSC details', message: err.message });
  }
});

module.exports = router;
