// netlify/edge-functions/proxy.js (minimal version)
export default async (request, context) => {
  const url = new URL(request.url);
  const targetUrl = `http://165.232.32.186${url.pathname}${url.search}`;
  
  console.log(`Proxying to: ${targetUrl}`);
  
  try {
    const response = await fetch(targetUrl, {
      headers: request.headers,
      method: request.method,
      body: request.body,
    });
    
    return response;
    
  } catch (error) {
    return new Response(`Error proxying request: ${error.message}`, {
      status: 502,
      headers: { 'Content-Type': 'text/plain' }
    });
  }
};
