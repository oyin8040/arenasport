export const getMatches = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "Matches endpoint is ready",
      data: []
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
