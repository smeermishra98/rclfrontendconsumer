import React from 'react';

const WebsiteSchema = () => {
  const websiteSchemaJson = `{
    "@type": "WebSite",
    "name": "Redcliffe labs",
    "url": "https://redcliffelabs.com/"
  }`
  return (
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: websiteSchemaJson}}
      >
      </script>
  )
}

export default WebsiteSchema