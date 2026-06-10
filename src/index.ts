import http, { IncomingMessage, ServerResponse } from 'node:http';

const PORT = 3000;

// Create the server instance
const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
  // Set the response header to return JSON data
  res.writeHead(200, { 'Content-Type': 'application/json' });
  
  // Send the JSON response back to the client
  res.end(JSON.stringify({ 
    message: "Hello from a 100% vanilla Node.js + TypeScript server!" 
  }));
});

// Start the server and listen on the specified port
server.listen(PORT, () => {
  console.log(`🚀 Vanilla server is running at http://localhost:${PORT}`);
});