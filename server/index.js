import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const jobSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  status: { type: String, enum: ['Applied', 'Interview', 'Offer', 'Rejected'], default: 'Applied' }
}, { timestamps: true });
const Job = mongoose.model('Job', jobSchema);

const handle = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const fields = body => ({ company: body.company, role: body.role, status: body.status });

app.get('/api/jobs', handle(async (req, res) => {
  res.json(await Job.find().sort({ createdAt: -1 }));
}));
app.post('/api/jobs', handle(async (req, res) => {
  res.status(201).json(await Job.create(fields(req.body)));
}));
app.put('/api/jobs/:id', handle(async (req, res) => {
  const job = await Job.findByIdAndUpdate(req.params.id, fields(req.body), { new: true, runValidators: true });
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.json(job);
}));
app.delete('/api/jobs/:id', handle(async (req, res) => {
  const job = await Job.findByIdAndDelete(req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.status(204).end();
}));
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError' || err.status === 400) {
    return res.status(400).json({ message: 'Please provide a valid company, role, status and job ID.' });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/job_tracker');
  app.listen(process.env.PORT || 5000, () => console.log('Job Tracker API is running'));
} catch (err) {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
}
