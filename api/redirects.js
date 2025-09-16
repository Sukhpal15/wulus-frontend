export default function (req, res, next) {
    // Check if the request URL starts with www
    if (req.headers.host.startsWith('www.')) {
      // Redirect to the same URL without www
      const newHost = req.headers.host.replace('www.', '');
      return res.writeHead(301, { Location: `https://${newHost}${req.url}` }).end();
    }
    next();
  }