export default ({ app }) => {
  if (process.client) {
    const script = document.createElement("script");
    script.async = true;
    // script.src = "https://embed.tawk.to/65af6bfe8d261e1b5f56ac7f/1hkqjrmuu";
    script.src = "https://embed.tawk.to/6388bd23b0d6371309d223c9/1gj725l8b";
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    document.head.appendChild(script);
  }
};
