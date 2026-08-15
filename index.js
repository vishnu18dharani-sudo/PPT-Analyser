const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/submissions', (req, res) => {
  const { teamName, leaderName, contactNum, email, track, pptLink, timestamp } = req.body;

  console.log('New submission received:');
  console.log({ teamName, leaderName, contactNum, email, track, pptLink, timestamp });

  res.status(200).json({ status: 'received', teamName });
});

app.get('/', (req, res) => {
  res.send('PPT selection backend is running');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));