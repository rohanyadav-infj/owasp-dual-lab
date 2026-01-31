const axios = require("axios");

exports.page = (req, res) => {
  res.send(`
    <h3>SSRF Lab</h3>
    <form action="/ssrf/fetch">
      <input name="url" placeholder="Enter URL"/>
      <button>Fetch</button>
    </form>
  `);
};

exports.fetch = async (req, res) => {

  const url = req.query.url;

  try {
    const response = await axios.get(url);
    res.send(response.data);
  } catch(e){
    res.send(e.toString());
  }
};
