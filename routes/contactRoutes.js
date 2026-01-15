

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log(req.body); 

  res.send("Form received successfully");
});

