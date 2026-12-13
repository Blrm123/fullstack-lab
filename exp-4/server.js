const http = require("http");
const products = [
    { id: 1, name: "laptop", price: 1200 },
    { id: 2, name: "keyboard", price: 200 }
];

const requestLisner = function (req, res) {
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/api/products") {
        res.writeHead(200);
        res.end(JSON.stringify(products));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "resources not found" }));
    }
};
const server = http.createServer(requestLisner);
const host = "localhost";
const port = 3000;

server.listen(port, host, () => {
    console.log(`server is running on host:${host} and port:${port}`);
});