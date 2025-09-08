const axios = require('axios');

const RAZORPAY_BASE = 'https://ifsc.razorpay.com';

async function fetchFromRazorpay(ifsc) {
  const url = `${RAZORPAY_BASE}/${encodeURIComponent(ifsc)}`;
  const res = await axios.get(url, { timeout: 5000 });

  const data = res.data;

  return {
    ifsc: data.IFSC,
    bank: data.BANK,
    branch: data.BRANCH,
    address: data.ADDRESS,
    contact: data.CONTACT,
    city: data.CITY,
    district: data.DISTRICT,
    state: data.STATE,
    raw: data
  };
}

module.exports = {
  name: 'razorpay',
  fetch: fetchFromRazorpay
};
