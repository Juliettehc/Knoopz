// /early-access/ staat niet meer op de site: doorsturen naar de homepage.
// De aanmeldingen en inzichten blijven in het beheer (#/early-access).
export const onRequestGet = ({ request }: { request: Request }) => Response.redirect(new URL('/', request.url).toString(), 302);
