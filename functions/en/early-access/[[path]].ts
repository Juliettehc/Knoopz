// /en/early-access/ staat niet meer op de site: doorsturen naar de Engelse homepage.
export const onRequestGet = ({ request }: { request: Request }) => Response.redirect(new URL('/en/', request.url).toString(), 302);
