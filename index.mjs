import express from 'express';
import cors from 'cors';
import CIDR from 'ip-cidr';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/calculate', (req, res) => {
  const cidrInput = req.query.cidr;
  if (!cidrInput || !CIDR.isValidCIDR(cidrInput)) {
    return res.status(400).json({ error: 'Invalid CIDR' });
  }

  const cidr = new CIDR(cidrInput);
  const { start, end } = cidr.toRange();

  res.json({
    cidr: cidrInput,
    networkAddress: cidr.networkAddress,
    broadcastAddress: cidr.broadcastAddress,
    ipRange: `${start} - ${end}`,
    hosts: cidr.addressCount
  });
});

app.listen(3000, () => console.log('CIDR API running on port 3000'));

