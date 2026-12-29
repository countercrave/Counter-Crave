export function GET(request: Request) {
  return Response.redirect(new URL("/rss.xml", request.url), 308);
}
