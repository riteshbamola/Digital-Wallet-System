import app from "./app";
const PORT = process.env.PORT || 5001;

const startUserService = async () => {
  app.listen(PORT, () => {
    console.log(`Wallet Service running on port ${PORT}`);
  });
};
startUserService();
