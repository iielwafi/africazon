export const config = {
  path: "/api/quote",
  rateLimit: { windowLimit: 6, windowSize: 60, aggregateBy: ["ip", "domain"] }
};
const labels = {
  service:"Transport service", origin:"Origin", destination:"Destination",
  equipment:"Equipment", date:"Loading date", weight:"Gross weight (kg)",
  pallets:"Number of pallets", company:"Company name", email:"Business email",
  extra:"Additional requirements"
};
const reply = (status) => new Response(null,{status,headers:{"Cache-Control":"no-store"}});
export default async function quote(request) {
  if (request.method !== "POST") return reply(405);
  if (request.headers.get("origin") !== new URL(request.url).origin) return reply(403);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type")||"")) return reply(415);
  if (Number(request.headers.get("content-length")) > 12000) return reply(413);
  const text = await request.text();
  if (text.length > 12000) return reply(413);
  let data;
  try { data=JSON.parse(text); } catch { return reply(400); }
  if (!data || data.website !== "" || !["email","whatsapp"].includes(data.channel)) return reply(400);
  const body={subject:"Demande de devis — AFRICAZON LOGISTICS"};
  for (const [name,label] of Object.entries(labels)) {
    const value=data[name] ?? "";
    if (typeof value !== "string" || value.length > (name==="extra"?2000:200)) return reply(400);
    if (name!=="extra" && /[\r\n\0]/.test(value)) return reply(400);
    if (value.trim()) body[label]=value.trim();
  }
  if (!body.Origin || !body.Destination || !body["Transport service"] ||
      !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(data.email||"")) return reply(400);
  if ((data.weight && !/^\d{1,9}(?:\.\d+)?$/.test(data.weight)) ||
      (data.pallets && !/^\d{1,7}$/.test(data.pallets))) return reply(400);
  body.replyto=data.email;
  if(data.channel==="whatsapp")body.channel="whatsapp";
  const endpoint = process.env.QUOTE_ENDPOINT || "https://script.google.com/a/macros/africazonlogistics.com/s/AKfycbx-lRiFrA5BXFKofHTgnce7zxFv9e47bmMIY9KVDSzv2dY2Tmh_7vunWka923tzTDJz1w/exec";
  try {
    const result=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},
      body:JSON.stringify(body),signal:AbortSignal.timeout(12000)});
    if (!result.ok || /text\/html/i.test(result.headers.get("content-type")||"")) return reply(502);
    const response=await result.text();
    if (/^\s*\{/.test(response)) {
      const parsed=JSON.parse(response);
      if (parsed.error || parsed.success===false || parsed.ok===false) return reply(502);
    }
    return reply(202);
  } catch { return reply(502); }
}
