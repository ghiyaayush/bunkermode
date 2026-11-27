import { type Project } from "@/data/projects";

const DATABASE_ID = "42188bc02a4c819583ae000b9e133246";
const NOTION_VERSION = "2022-06-28";

interface NotionPage {
  id: string;
  properties: Record<string, NotionProperty>;
}

type NotionProperty =
  | { type: "title"; title: Array<{ plain_text: string }> }
  | { type: "select"; select: { name: string } | null }
  | { type: "url"; url: string | null }
  | { type: "rich_text"; rich_text: Array<{ plain_text: string }> }
  | { type: "number"; number: number | null };

function getText(prop: NotionProperty | undefined): string {
  if (!prop) return "";
  if (prop.type === "title") return prop.title.map((t) => t.plain_text).join("");
  if (prop.type === "rich_text") return prop.rich_text.map((t) => t.plain_text).join("");
  return "";
}

function getUrl(prop: NotionProperty | undefined): string | undefined {
  if (!prop || prop.type !== "url") return undefined;
  return prop.url ?? undefined;
}

function getSelect(prop: NotionProperty | undefined): string {
  if (!prop || prop.type !== "select") return "";
  return prop.select?.name ?? "";
}

function getNumber(prop: NotionProperty | undefined): number | undefined {
  if (!prop || prop.type !== "number") return undefined;
  return prop.number ?? undefined;
}

function extractXHandle(urlOrHandle: string | undefined): string | undefined {
  if (!urlOrHandle) return undefined;
  const match = urlOrHandle.match(/(?:x\.com|twitter\.com)\/(@?[\w]+)/i);
  if (match) return match[1].replace(/^@/, "");
  if (!urlOrHandle.includes("/")) return urlOrHandle.replace(/^@/, "");
  return undefined;
}

function extractWebsite(otherSocials: string | undefined): string | undefined {
  if (!otherSocials) return undefined;
  const urlMatch = otherSocials.match(/https?:\/\/[^\s,]+/);
  return urlMatch?.[0];
}

export async function fetchProjects(): Promise<Project[]> {
  const token = process.env.NOTION_TOKEN;
  if (!token) throw new Error("NOTION_TOKEN is not set");

  const res = await fetch(
    `https://api.notion.com/v1/databases/${DATABASE_ID}/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ page_size: 100 }),
    }
  );

  if (!res.ok) {
    throw new Error(`Notion API error: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  const pages: NotionPage[] = data.results ?? [];

  const result: Project[] = [];

  for (const page of pages) {
    const p = page.properties;
    const name = getText(p["Project Name"]);
    if (!name) continue;

    const rawCategory = getSelect(p["Category"]);
    if (!rawCategory) continue;

    const xHandleRaw = getUrl(p["X Handle"]);
    const otherSocials = getText(p["Other Socials"]);
    const contractAddressesRaw = getText(p["Contract Addresses"]);
    const tvl = getText(p["TVL (On-chain)"]);
    const numUsers = getNumber(p["Number of Users"]);

    const proj: Project = { name, category: rawCategory as Project["category"] };
    const xHandle = extractXHandle(xHandleRaw);
    if (xHandle) proj.xHandle = xHandle;
    const website = extractWebsite(otherSocials);
    if (website) proj.website = website;
    const addrs = contractAddressesRaw
      ? contractAddressesRaw.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean)
      : [];
    if (addrs.length) proj.contractAddresses = addrs;
    if (tvl) proj.tvl = tvl;
    if (numUsers != null) proj.numUsers = numUsers;

    result.push(proj);
  }

  return result;
}
