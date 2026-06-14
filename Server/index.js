import 'dotenv/config';
import connectDb from './utils/db.js';
import app from './api/index.js';

const PORT = process.env.PORT || 5000;

await connectDb();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
