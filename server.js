const express = require('express');
const cors = require('cors');
const path = require('path');
const { scrapeJobs, dailyScrapeJobs } = require('./scraper');

const app = express();
app.use(cors());
app.use(express.json());

// Main scrape endpoint
app.post('/api/scrape', async (req, res) => {
  try {
    const { time, skills, location } = req.body;
    console.log(`Scraping request received: time=${time}, skills=${skills}, location=${location}`);
    
    // Call our scraper logic
    const jobs = await scrapeJobs({ time, skills, location });
    
    res.json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    console.error('Error during scraping:', error);
    res.status(500).json({ success: false, error: 'Failed to scrape jobs' });
  }
});

// Daily scrape endpoint
app.post('/api/scraper/daily', async (req, res) => {
  try {
    console.log('Daily fresh scrape request received');
    
    // Call our daily scraper logic
    const jobs = await dailyScrapeJobs();
    
    res.json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    console.error('Error during daily scrape:', error);
    res.status(500).json({ success: false, error: 'Failed to perform daily scrape' });
  }
});

// Serve frontend in production
app.use(express.static(path.join(__dirname, '../frontend/dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Job Scraper Backend running on port ${PORT}`);
});
