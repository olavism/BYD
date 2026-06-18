# BYD Secret Key Generator

A modern, dark-themed web app that generates BYD device access keys from the
last 6 digits of an IMEI.

**Live site:** https://olavism.github.io/BYD/

## How it works

The page is fully static. The browser calls the BYD key API directly
(`https://api.goodview-moving.com/api/gen-secret/<6-digits>`), which returns the
candidate access codes. No backend is required to host it.

## Run locally

Just open `index.html` in a browser.

### Optional: run your own backend (proxy / custom algorithm)

The `server/` folder contains a zero-dependency Node server that can proxy the
API under your own domain, or run your own key algorithm. To use it, set
`API_BASE = ""` in `index.html` and run:

```bash
node server/server.js
```

Then open http://localhost:3000

---

Developed by [@olavism](https://www.instagram.com/olavism)
