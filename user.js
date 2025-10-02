const fs = require("fs");

const userReqHandler = (req, res) => {
  console.log(req.url, req.method);

  if (req.url === "/") {
    res.setHeader("Content-type", "text/html");
    res.write("<html");
    res.write("<head><title></title></head>");
    res.write("<body><h1>Enter your details</h1>");
    res.write('<form action = "/submit-details" method="POST">');
    res.write(
      '<input type = "text" name = "username" placeholder="Enter your name"/><br>'
    );
    res.write('<label for="male">Male</label>');
    res.write(
      '<input type = "radio" name = "gender" id="male" value="male"/><br>'
    );
    res.write('<label for="female">female</label>');
    res.write(
      '<input type = "radio" name = "gender" id="female" value="female"/><br>'
    );
    res.write('<input type="submit" value = "Submit"/>');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (
    req.url.toLowerCase() === "/submit-details" &&
    req.method == "POST"
  ) {
    const body = [];

    req.on("data", (chunk) => {
      console.log(chunk);
      body.push(chunk);
    });

    req.on("end", () => {
      const fullBody = Buffer.concat(body).toString();
      console.log(fullBody);
      const params = new URLSearchParams(fullBody);
      /*const bodyobj = {};
        for (const [key, val] of params.entries()) {
          bodyobj[key] = val;
        }*/
      const bodyobj = Object.fromEntries(params);
      console.log(bodyobj);
      fs.writeFile("user-text", JSON.stringify(bodyobj), (error) => {
        console.log("Data written successfully");
        res.statusCode = 302;
        res.setHeader("Location", "/");
        return res.end();
      });
    });
  }else{
  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head><title>Form submission</title></head>");
  res.write("<body><h1>form is submitted!</h1></body>");
  res.write("</html>");
  res.end();
  }
};

module.exports = userReqHandler;
