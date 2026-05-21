const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const binRoutes = require("./routes/binRoutes");

app.use("/bins", binRoutes);

app.get("/", (req, res) => {
  res.send("SmartBin Backend Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});