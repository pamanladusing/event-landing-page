# Admin Guide: How to Edit This Website

This website is designed to be easily editable without coding knowledge. All content is stored in a single configuration file.

## How to Edit Content

1. Open the file `data/config.ts`.
2. Update the values inside the `eventConfig` object.

### Example:
To change the event title:
```typescript
export const eventConfig = {
  title: "New Event Title Here", // Change this text
  // ...
}
```

## How to Update Images
Replace the `flyerImage` URL with a direct link to your new image (e.g., from Unsplash, Imgur, or your own hosting).

## How to Deploy
(If you are using Vercel)
1. Push your changes to GitHub.
2. Vercel will automatically redeploy the site with the new content.
