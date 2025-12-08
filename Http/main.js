const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const filePath = path.resolve("./data.json");
let port = 3000;
let users = require("./users.json");

function listen() {
  return server.listen(port, "localhost", 511, () => {
    console.log(`Server is running on ${port}`);
  });
}
const server = http.createServer((req, res) => {
  console.log({ req });

  const { url, method } = req;

  if (method === "POST" && url === "/user") {
    let data = "";

    //----------- Generate unique id for user-----------------
    let id = 0;
    if (users.length == 0) {
      id = 1;
    } else {
      id = users[users.length - 1].id + 1;
    }
    //---------------------------------------------------------

    req.on("data", (chunk) => {
      console.log("================================");
      console.log(chunk);
      data += chunk;
      console.log("================================");
    });

    req.on("end", () => {
      console.log({ data });

      const { name, age, email } = JSON.parse(data);
      console.log({ name, age, email });

      // ✖️✖️✖️✖️
      // const { id, name, age, email } = JSON.parse(data);
      // console.log({ id, name, age, email });
      // Because id will be generated on server side , so client should not send id in request body
      // id is unique for every user

      const findUser = users.find((ele) => {
        return ele.email == email;
      });
      console.log({ findUser });

      if (findUser) {
        res.writeHead(409, { "content-type": "application/json" });
        res.write(JSON.stringify({ message: "Email already Exists" }));
        res.end();
      } else {
        users.push({ id, name, age, email });
        res.writeHead(201, { "content-type": "application/json" });
        res.write(JSON.stringify({ message: "User added successfully" }));
        res.end();
      }
    });
  } else if (method == "PATCH" && url.startsWith("/user/")) {
    const parts = url.split("/");
    const id = parts[2];

    let data = "";
    req.on("data", (chunk) => {
      console.log("================================");
      console.log(chunk);
      data += chunk;
      console.log("================================");
    });

    req.on("end", () => {
      console.log({ data });
      const { name, age, email } = JSON.parse(data);
      console.log({ id, name, age, email });

      const findUser = users.find((ele) => {
        return ele.id == id;
      });

      console.log({ findUser });

      if (findUser) {
        findUser.name = name;
        findUser.age = age;
        // findUser.email = email;

        //--------------------------------------------------

        // Email should not be updated, it's unique identity of user

        if (findUser.email != email) {
          res.writeHead(200, { "content-type": "application/json" });
          res.write(JSON.stringify({ message: "User can't update email" }));
          res.end();
        }

        //-----------------------------------------------

        res.writeHead(200, { "content-type": "application/json" });
        res.write(JSON.stringify({ message: "User updated successfully" }));
        res.end();
      } else {
        res.writeHead(404, { "content-type": "application/json" });
        res.write(JSON.stringify({ message: "User not found" }));
        res.end();
        return;
      }
    });

    // ---------------------------------------------

    // Another way to handle PATCH request for '/user' endpoint:

    //   else if (method === 'PATCH' && url === '/user') {
    // let data = ''
    // req.on('data', (chunk) => {
    //   data += chunk
    // })
    // req.on('end', () => {
    //   console.log({ data })
    //   const { id, password } = JSON.parse(data)
    //   console.log({ id, password })

    //   const matchedAccount = users.find(user => {
    //     if (user.id == id) {
    //       user.password = password
    //       return user
    //     }
    //   })

    // console.log({ matchedAccount });
    // if (matchedAccount) {
    //   res.writeHead(200, { "content-type": "application/json" });
    //   res.write(JSON.stringify({ message: "Done", matchedAccount }));
    //   res.end();
    // } else {
    //   res.writeHead(404, { "content-type": "application/json" });
    //   res.write(JSON.stringify({ message: "Invalid resource" }));
    //   res.end();
    // }
    // })
    // }

    // ---------------------------------------------


  } else if (method == "DELETE" && url.startsWith("/user/")) {
    const parts = url.split("/");
    const id = parts[2];

    let data = "";
    req.on("data", (chunk) => {
      console.log("================================");
      console.log(chunk);
      data += chunk;
      console.log("================================");
    });

    const findUser = users.find((ele) => {
      return ele.id == id;
    });

    console.log({ findUser });

    if (findUser) {
      users.splice(users.indexOf(findUser), 1);
      res.writeHead(200, { "content-type": "application/json" });
      res.write(JSON.stringify({ message: "User deleted successfully" }));
      res.end();
    } else {
      res.writeHead(404, { "content-type": "application/json" });
      res.write(JSON.stringify({ message: "User Id not found" }));
      res.end();
      return;
    }
  } else if (method == "GET" && url === "/user") {
    res.writeHead(200, { "content-type": "application/json" });
    res.write(JSON.stringify({ users }));
    res.end();
  } else if (method == "GET" && url.startsWith("/user/")) {
    const parts = url.split("/");
    const id = parts[2];

    const findUser = users.find((ele) => {
      return ele.id == id;
    });
    console.log({ findUser });

    if (findUser) {
      res.writeHead(409, { "content-type": "application/json" });
      res.write(JSON.stringify({ findUser }));
      res.end();
    } else {
      res.writeHead(404, { "content-type": "application/json" });
      res.write(JSON.stringify({ message: "User not found" }));
      res.end();
    }
  } else {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("404 Not Found");
  }
});
listen();

server.on("error", (error) => {
  // console.log({ error });

  if (error.code === "EADDRINUSE") {
    ++port;
    listen();
  } else {
    server.close();
  }
});

server.on("close", () => {
  console.log("Server is offline");
});
