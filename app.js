

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

const cors = require('cors');
app.use(cors());  // add this right after app.use(express.json())

app.use(express.static('public')); // connecting frontend and backend

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error:', err));

const notesRouter = require('./src/routes/notes');
app.use('/notes', notesRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Notes API is running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});







// const express = require('express');
// const app = express();

// app.use(express.json()); // lets you read req.body

// // Import and mount the notes router
// const notesRouter = require('./src/routes/notes');
// app.use('/notes', notesRouter);



// app.get('/', (req, res) => {
//   res.json({ message: 'Notes API is running' });
// });

// // app.get('/health', (req, res) => {
// //     res.json({ status: 'ok', uptime: process.uptime() });
// //   });
  
// //   app.post('/echo', (req, res) => {
// //     res.json({ youSent: req.body });
// //   });





// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
