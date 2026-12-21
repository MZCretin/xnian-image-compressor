# Image Compressor

Compress JPEG, PNG, and WebP images to a target size in your browser, with batch ZIP downloads and before/after comparison.

**[Try the live online demo](https://xnian.app/files/compress-image/?utm_source=github&utm_medium=referral&utm_campaign=compress_image)**

Built by [XNian Studio](https://xnian.app/). Try the hosted tool immediately or download the source to run it yourself.

## Features

- Target 50 KB, 100 KB, 200 KB, or a custom limit.
- Manual quality and longest-side controls.
- JPEG, PNG, and WebP output with transparency handling.
- Before/after comparison with zoom and batch ZIP download.

## Run locally

Download this repository as a ZIP, extract it, and open `index.html` in a current browser. Keep `app.js` and `styles.css` beside it. The complete application runs without a build step or CDN.

For a stable browser origin, serve the directory with Python 3.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). The same three application files can be hosted on any static web server.

## Source files

- `index.html` contains the English interface and accessible controls.
- `app.js` contains the readable browser logic, utility functions, and bundled dependencies.
- `styles.css` contains the responsive layout and tool styling.
- `LICENSE` covers the application under MIT.
- `THIRD_PARTY_NOTICES.md` contains the licenses for every bundled package.

## Privacy

All processing runs in your browser. This standalone application includes no analytics, remote scripts, or file-upload endpoint. Files, subtitle contents, keyboard events, and test results remain on your device. Clicking the demo link visits xnian.app with GitHub referral parameters. The hosted site has its own privacy behavior.

## Browser support and limitations

Use a current Chrome, Edge, Firefox, or Safari browser. Browser image decoders determine input support. Animated images are flattened to one frame. Target-size compression can reduce image dimensions and may fail when the limit is too small. PNG ignores the lossy quality slider. HEIC needs native browser support. Outputs are re-encoded and can lose metadata.

## How to compress a photo to 100 KB

1. **Add your images.** Drop them on the page or click to choose them. JPG, PNG, and WebP files all work, alone or in a batch.
2. **Set the quality and the size.** Keep the default 100 KB limit or choose your own. The tool adjusts quality or dimensions and checks each result against the byte limit. Choose Manual to set quality and dimensions yourself.
3. **Download the smaller files.** Check the file size before downloading. A single image downloads on its own. A batch arrives as a ZIP, with the limit applied to each image. Compare the result with the original if the form requires clear text or a readable signature.

## Frequently asked questions

### Can I make a JPG small enough for a 100 KB upload limit?

Yes. Choose JPEG if your form requires it. The tool checks the output against the selected maximum in bytes. Check the dimensions and any minimum file size separately if your form specifies them.

### Does image compression lower the quality?

For JPG and WebP, yes, by a small amount that grows as you lower the slider. The preview shows the exact file you will download, so the decision stays with you. PNG is different: it is saved without any loss, so only the size setting makes a PNG smaller.

### Is there a limit on the number or size of files?

No upload limit exists, because nothing is uploaded. The limit is the memory of your device. Images are processed two at a time so that large photo batches stay smooth.

### Can I resize images as well?

Yes. The size setting caps the longest side of each image at a value from 400 to 4000 pixels. Smaller images are never enlarged. A photo that is 6000 pixels wide and capped at 2000 pixels becomes many times smaller, with little visible change on a screen.

### What is the best quality setting for the web?

For photos, a quality of 75 to 85 gives files that look good on screen at a fraction of the original size. For images with sharp text or see-through areas, PNG or WebP at 1920 pixels or less is the safer choice.

### Why is my WebP saved as a PNG?

A few browsers cannot write WebP files. When that happens the image is saved as PNG instead and the file list says so.

### Are my images uploaded?

No. The compression runs in your browser. You can turn off your internet connection after the page has loaded and it still works.

## License

MIT © 2026 MZCretin. See [LICENSE](LICENSE). Bundled dependencies retain their licenses in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
