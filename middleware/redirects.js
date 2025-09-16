// export default function ({ req, redirect }) {
//     // Check if the request URL starts with www
//     if (req.headers.host.startsWith('www.')) {
//       // Redirect to the same URL without www
//       return redirect(301, `https://${req.headers.host.replace('www.', '')}${req.url}`);
//     }
//   }

export default function ({ route, redirect }) {
    if (!route.path.endsWith('/')) {
      return redirect(301, `${route.path}/`)
    }
  }
  