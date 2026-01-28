import app from "./app.js";

const PORT = process.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});
