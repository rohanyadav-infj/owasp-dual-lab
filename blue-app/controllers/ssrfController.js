const axios = require("axios");

exports.page = (req,res)=>{
  res.send(`
    <form action="/ssrf/fetch">
      <input name="url"/>
      <button>Fetch</button>
    </form>
  `);
};

exports.fetch = async (req,res)=>{

  const url = req.query.url;

  if(url.includes("127.0.0.1") || url.includes("localhost")){
    return res.send("Blocked internal access");
  }

  const response = await axios.get(url);
  res.send(response.data);
};
