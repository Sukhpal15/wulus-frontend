// api/sitemap/index.js
const app = require("express")();
const axios = require("axios");

app.all("/", async (req, res) => {
  try {

    const data = await fetchDataFromAPI()

    //const hostUrl = `${req.protocol}://${req.get('host')}`;

    const hostUrl = data?.data?.client_base;

    let sitemap = `<?xml version='1.0' encoding='UTF-8'?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">`

   
    data?.data?.pages?.forEach(i => {
      sitemap += `<url>
      ${i.slug !== '/' ? `<loc>${hostUrl}/page/${i.slug}/</loc>` :`<loc>${hostUrl}/</loc>`}
          <lastmod>${i.updated_at}</lastmod>
        </url>`
    })
    // Find the latest updated time among all pages
    const latestPageUpdatedAt = data?.data?.pages?.reduce((maxTime, page) => {
      const pageUpdatedAt = new Date(page.updated_at);
      return maxTime > pageUpdatedAt ? maxTime : pageUpdatedAt;
    }, new Date(0)); // Initialize with earliest possible date

      sitemap += `<url>
      <loc>${hostUrl}/categories/</loc>
      <lastmod>${latestPageUpdatedAt.toISOString()}</lastmod>
    </url>`;
      sitemap += `<url>
      <loc>${hostUrl}/discover/products/</loc>
      <lastmod>${latestPageUpdatedAt.toISOString()}</lastmod>
    </url>`;
      sitemap += `<url>
      <loc>${hostUrl}/products-list/sitemap.xml/</loc>
      <lastmod>${latestPageUpdatedAt.toISOString()}</lastmod>
    </url>`;
    data?.data?.categories?.forEach(i => {
      sitemap += `<url>
           <loc>${hostUrl}/all/${i.slug}/</loc>
          <lastmod>${i.updated_at}</lastmod>
        </url>`
    })

    data?.data?.products?.forEach(i => {
      sitemap += `<url>
          <loc>${hostUrl}/${i.slug}/product/${i.id}/</loc>
          <lastmod>${i.updated_at}</lastmod>
        </url>`
    })

    sitemap += `</urlset>`

    res.set('Content-Type', 'application/xml');
    res.status(200).send(Buffer.from(sitemap));
  } catch (error) {
    res.status(500).send(error.message)
  }
})

async function fetchDataFromAPI() {
  try {
    const response = await axios.get(process.env.API_BASE + 'api/v1/page/sitemap');
    // console.log('sitemap:'+response.data);
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch data from the API");
  }
}

module.exports = app;
