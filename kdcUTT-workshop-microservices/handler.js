exports.hello = async (event) => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Bienvenido al taller de AWS :D!",
    }),
  };
};
