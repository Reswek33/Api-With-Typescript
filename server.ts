import http, { IncomingMessage, ServerResponse } from "http";

const port = 3000;

interface Quote {
  quote: string;
  author: string;
}

const quotes: Quote[] = [
  {
    quote: "The only limit to our realization of tomorrow is our doubts of today.",
    author: "Franklin D. Roosevelt",
  },
  {
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    quote: "Do not wait to strike till the iron is hot, but make it hot by striking.",
    author: "William Butler Yeats",
  },
];

const server = http.createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(
      JSON.stringify({
        success: true,
        count: quotes.length,
        data: quotes,
      })
    );
  }
);

server.listen(port, (error?: Error) => {
  if (error) {
    console.error("Error starting server:", error);
  } else {
    console.log(`✅ Server is running on port ${port}`);
  }
});
