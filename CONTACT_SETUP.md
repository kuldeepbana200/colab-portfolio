# Contact form setup

The contact form submits directly from the browser to Web3Forms. The access key is intended for public frontend use and will be included in the built site; do not put unrelated credentials in `VITE_` environment variables.

## Local development

1. Create a form and obtain its access key from [Web3Forms](https://web3forms.com/).
2. Copy `.env.example` to `.env` and replace the example value:

   ```text
   VITE_WEB3FORMS_ACCESS_KEY=your_access_key
   ```

3. Restart the Vite development server after changing `.env`.

The form sends the visitor's email in Web3Forms' supported `email` field, which is used as the reply-to address. It includes a FORM / STUDIO subject and the supported hidden `botcheck` honeypot. Web3Forms also performs server-side spam checks. Enquiry details are processed by Web3Forms to deliver the message.

## Netlify deployment

1. Import the repository into Netlify.
2. Use the included `netlify.toml`: build command `npm run build`, publish directory `dist`.
3. In the Netlify site settings, add the environment variable `VITE_WEB3FORMS_ACCESS_KEY` with your Web3Forms access key.
4. Trigger a new deploy so Vite includes the configured value in the build.

Netlify provides a free `netlify.app` subdomain; a custom domain is not required. Do not hardcode a production URL before Netlify assigns one.

## Verification

The project can be built with `npm run build`. Without a configured access key, the contact form reports that delivery is not configured and does not send. A successful delivery should only be confirmed after submitting the deployed form with a valid key and receiving Web3Forms' successful response.
