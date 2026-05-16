export type SheetRow = {
  rowId: string;
  front: string;
  back: string;
  tag?: string;
  difficulty?: string;
  topic?: string;
  image?: string;
  hint?: string;
};

function extractSheetId(sheetUrl: string) {
  const match = sheetUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match?.[1] ?? null;
}

function extractGid(sheetUrl: string) {
  const match = sheetUrl.match(/[?&#]gid=(\d+)/);
  return match?.[1] ?? "0";
}

function parseCsvLine(line: string) {
  const values: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      current += '"';
      index += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  values.push(current);
  return values.map((value) => value.trim());
}

export async function readSheetRows(sheetUrl: string): Promise<SheetRow[]> {
  const sheetId = extractSheetId(sheetUrl);

  if (!sheetId) {
    throw new Error("Invalid Google Sheet URL.");
  }

  const gid = extractGid(sheetUrl);
  const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
  const response = await fetch(csvUrl, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Unable to read sheet: ${response.status}`);
  }

  const text = await response.text();
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]).map((header) => header.toLowerCase());
  const rows: SheetRow[] = [];

  for (let index = 1; index < lines.length; index += 1) {
    const values = parseCsvLine(lines[index]);
    const record = Object.fromEntries(headers.map((header, headerIndex) => [header, values[headerIndex] ?? ""]));

    const front = String(record.front ?? "").trim();
    const back = String(record.back ?? "").trim();

    if (!front && !back) {
      continue;
    }

    rows.push({
      rowId: String(index),
      front,
      back,
      tag: String(record.tag ?? "").trim() || undefined,
      difficulty: String(record.difficulty ?? "").trim() || undefined,
      topic: String(record.topic ?? "").trim() || undefined,
      image: String(record.image ?? "").trim() || undefined,
      hint: String(record.hint ?? "").trim() || undefined,
    });
  }

  return rows;
}
