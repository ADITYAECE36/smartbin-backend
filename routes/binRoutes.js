const express = require("express");
const axios = require("axios");

const router = express.Router();

router.get("/live", async (req, res) => {
  try {

    // Fetch data from your AWS API
    const response = await axios.get(
      "http://13.202.7.165/bins/live"
    );

    // Send data to frontend
    res.json(response.data);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Failed to fetch live bin data"
    });

  }
});


// ADD THIS NEW ROUTE HERE
router.get("/stats", async (req, res) => {

  try {

    // Fetch live bins
    const binsResponse = await axios.get(
      "http://13.202.7.165/bins/live"
    );

    // Fetch drivers
    const driversResponse = await axios.get(
      "http://13.202.7.165/drivers"
    );

    // Fetch jobs
    const jobsResponse = await axios.get(
      "http://13.202.7.165/jobs/active"
    );

    // Bin count
    const totalBinsOnline =
      binsResponse.data.bins.length || 0;

    // Driver count
    const totalDriversActive =
      driversResponse.data.drivers.length || 0;

    // Active jobs count
    const totalActiveJobs =
      jobsResponse.data.jobs.length || 0;

    // Send to frontend
    res.json({
      totalBinsOnline,
      totalDriversActive,
      totalActiveJobs
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Failed to fetch stats"
    });

  }

});


module.exports = router;