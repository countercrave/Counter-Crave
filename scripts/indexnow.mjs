// IndexNow ping for Bing/Copilot and other participating engines (not Google).
// Usage after a publish/deploy is live:
//   node scripts/indexnow.mjs https://countercrave.com/guides/<slug> [more urls...]
// The key file must stay reachable at https://countercrave.com/74eac980dbbfff4d1a996cdee28a62b4.txt
const KEY = "74eac980dbbfff4d1a996cdee28a62b4";
const HOST = "countercrave.com";
const urls = process.argv.slice(2).filter((u) => u.startsWith(`https://${HOST}/`));
if (!urls.length) {
  console.error("Pass at least one https://countercrave.com/ URL that was added or updated.");
  process.exit(1);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log("IndexNow", res.status, urls.join(", "));
if (![200, 202].includes(res.status)) process.exit(1);
