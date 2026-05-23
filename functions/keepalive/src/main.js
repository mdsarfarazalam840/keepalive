module.exports = async ({ req, res, log }) => {
  log("Keepalive ping received");

  return res.json({
    success: true,
    timestamp: new Date().toISOString()
  });
};