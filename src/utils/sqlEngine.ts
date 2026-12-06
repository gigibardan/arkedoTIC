export type SqlPrimitive = string | number | boolean | null;
export type SqlRow = Record<string, SqlPrimitive>;

export interface SqlColumnDef {
  name: string;
  type: 'INT' | 'TEXT' | 'REAL';
  isPrimaryKey?: boolean;
  foreignKey?: {
    table: string;
    column: string;
  };
  tooltipRo: string;
  tooltipEn: string;
}

export interface SqlTableDef {
  name: string;
  labelRo: string;
  labelEn: string;
  descriptionRo: string;
  descriptionEn: string;
  columns: SqlColumnDef[];
  rows: SqlRow[];
}

export interface SqlDatabaseSchema {
  id: 'school' | 'shop';
  nameRo: string;
  nameEn: string;
  descriptionRo: string;
  descriptionEn: string;
  tables: SqlTableDef[];
}

export interface SqlPipelineStage {
  step: number;
  clause: 'FROM' | 'JOIN' | 'WHERE' | 'GROUP BY' | 'HAVING' | 'SELECT' | 'ORDER BY / LIMIT';
  rowCount: number;
  summaryRo: string;
  summaryEn: string;
  sampleColumns: string[];
  sampleRows: SqlRow[];
}

export interface SqlExecutionResult {
  success: boolean;
  columns: string[];
  rows: SqlRow[];
  durationMs: number;
  pipelineStages: SqlPipelineStage[];
  errorRo?: string;
  errorEn?: string;
  diagnosticRo?: string;
  diagnosticEn?: string;
  sqliWarningRo?: string;
  sqliWarningEn?: string;
}

interface InternalRecord {
  sources: Record<string, SqlRow>;
}

const KEYWORDS = new Set([
  'SELECT',
  'DISTINCT',
  'FROM',
  'INNER',
  'LEFT',
  'RIGHT',
  'OUTER',
  'JOIN',
  'ON',
  'WHERE',
  'AND',
  'OR',
  'NOT',
  'IN',
  'LIKE',
  'BETWEEN',
  'IS',
  'NULL',
  'GROUP',
  'BY',
  'HAVING',
  'ORDER',
  'ASC',
  'DESC',
  'LIMIT',
  'AS',
]);

type TokenType = 'word' | 'number' | 'string' | 'op' | 'punct';
interface Token {
  type: TokenType;
  value: string;
  upper: string;
}

function tokenizeSql(raw: string): Token[] {
  const cleaned = raw.replace(/--[^\n]*/g, ' ').replace(/\/\*[\s\S]*?\*\//g, ' ');
  const tokens: Token[] = [];
  let i = 0;

  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (ch === "'" || ch === '"') {
      const quote = ch;
      i++;
      let str = '';
      while (i < cleaned.length) {
        if (cleaned[i] === quote && cleaned[i + 1] === quote) {
          str += quote;
          i += 2;
        } else if (cleaned[i] === quote) {
          i++;
          break;
        } else {
          str += cleaned[i];
          i++;
        }
      }
      tokens.push({ type: 'string', value: str, upper: str.toUpperCase() });
      continue;
    }

    if (/[0-9]/.test(ch)) {
      let num = '';
      while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
        num += cleaned[i++];
      }
      tokens.push({ type: 'number', value: num, upper: num });
      continue;
    }

    const two = cleaned.slice(i, i + 2);
    if (two === '<=' || two === '>=' || two === '!=' || two === '<>') {
      tokens.push({ type: 'op', value: two, upper: two });
      i += 2;
      continue;
    }

    if ('=<>+-*/'.includes(ch)) {
      tokens.push({ type: 'op', value: ch, upper: ch });
      i++;
      continue;
    }

    if ('(),.;'.includes(ch)) {
      tokens.push({ type: 'punct', value: ch, upper: ch });
      i++;
      continue;
    }

    if (/[A-Za-z_ăâîșțĂÂÎȘȚ*]/.test(ch)) {
      let word = '';
      while (i < cleaned.length && /[A-Za-z0-9_ăâîșțĂÂÎȘȚ]/.test(cleaned[i])) {
        word += cleaned[i++];
      }
      if (!word && ch === '*') {
        word = '*';
        i++;
      }
      tokens.push({ type: 'word', value: word, upper: word.toUpperCase() });
      continue;
    }

    i++;
  }

  return tokens;
}

function resolveIdentifier(ident: string, record: InternalRecord): SqlPrimitive {
  if (ident.includes('.')) {
    const [alias, col] = ident.split('.');
    const exactSource = record.sources[alias.toLowerCase()];
    if (exactSource) {
      const key = Object.keys(exactSource).find((k) => k.toLowerCase() === col.toLowerCase());
      return key ? exactSource[key] : null;
    }
    return null;
  }

  const colLower = ident.toLowerCase();
  for (const sourceRows of Object.values(record.sources)) {
    const matchKey = Object.keys(sourceRows).find((k) => k.toLowerCase() === colLower);
    if (matchKey !== undefined) return sourceRows[matchKey];
  }
  return null;
}

function flattenRecordForPreview(record: InternalRecord): { cols: string[]; row: SqlRow } {
  const row: SqlRow = {};
  const cols: string[] = [];
  const aliases = Object.keys(record.sources);
  const multi = aliases.length > 1;
  for (const alias of aliases) {
    const src = record.sources[alias];
    for (const [col, val] of Object.entries(src)) {
      const outKey = multi && Object.prototype.hasOwnProperty.call(row, col) ? `${alias}.${col}` : col;
      if (!cols.includes(outKey)) cols.push(outKey);
      row[outKey] = val;
    }
  }
  return { cols: cols.slice(0, 6), row };
}

function makePreviewRows(records: InternalRecord[], limit = 4): { sampleColumns: string[]; sampleRows: SqlRow[] } {
  const sampleRows: SqlRow[] = [];
  let sampleColumns: string[] = [];
  for (let i = 0; i < Math.min(limit, records.length); i++) {
    const flat = flattenRecordForPreview(records[i]);
    if (i === 0) sampleColumns = flat.cols;
    sampleRows.push(flat.row);
  }
  return { sampleColumns, sampleRows };
}

function likeMatch(val: SqlPrimitive, pattern: string): boolean {
  if (val === null || val === undefined) return false;
  const escaped = pattern
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/%/g, '.*')
    .replace(/_/g, '.');
  const regex = new RegExp(`^${escaped}$`, 'i');
  return regex.test(String(val));
}

function compareSqlValues(a: SqlPrimitive, b: SqlPrimitive): number {
  if (a === b) return 0;
  if (a === null || a === undefined) return -1;
  if (b === null || b === undefined) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  const numA = Number(a);
  const numB = Number(b);
  if (!Number.isNaN(numA) && !Number.isNaN(numB) && String(a).trim() !== '' && String(b).trim() !== '') {
    return numA - numB;
  }
  return String(a).localeCompare(String(b), 'ro', { sensitivity: 'base' });
}

interface ParsedAggregate {
  fn: 'COUNT' | 'SUM' | 'AVG' | 'MIN' | 'MAX';
  arg: string;
}

function parseAggregateCall(raw: string): ParsedAggregate | null {
  const m = raw.trim().match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*([^)]+)\s*\)$/i);
  if (!m) return null;
  return {
    fn: m[1].toUpperCase() as ParsedAggregate['fn'],
    arg: m[2].trim(),
  };
}

function computeAggregate(agg: ParsedAggregate, groupRecords: InternalRecord[]): SqlPrimitive {
  if (agg.fn === 'COUNT') {
    if (agg.arg === '*') return groupRecords.length;
    return groupRecords.filter((r) => {
      const v = resolveIdentifier(agg.arg, r);
      return v !== null && v !== undefined;
    }).length;
  }

  const vals = groupRecords
    .map((r) => resolveIdentifier(agg.arg, r))
    .filter((v): v is SqlPrimitive => v !== null && v !== undefined);

  if (vals.length === 0) return null;

  if (agg.fn === 'MIN') {
    return vals.reduce((acc, v) => (compareSqlValues(v, acc) < 0 ? v : acc), vals[0]);
  }
  if (agg.fn === 'MAX') {
    return vals.reduce((acc, v) => (compareSqlValues(v, acc) > 0 ? v : acc), vals[0]);
  }

  const nums = vals.map((v) => Number(v)).filter((n) => !Number.isNaN(n));
  if (nums.length === 0) return null;
  const sum = nums.reduce((acc, n) => acc + n, 0);
  if (agg.fn === 'SUM') return Math.round(sum * 100) / 100;
  return Math.round((sum / nums.length) * 100) / 100;
}

class ExprEvaluator {
  private tokens: Token[];
  private pos = 0;
  private record: InternalRecord;
  private groupRecords?: InternalRecord[];
  private computedAliases?: SqlRow;

  constructor(tokens: Token[], record: InternalRecord, groupRecords?: InternalRecord[], computedAliases?: SqlRow) {
    this.tokens = tokens;
    this.record = record;
    this.groupRecords = groupRecords;
    this.computedAliases = computedAliases;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }
  private consume(): Token {
    return this.tokens[this.pos++];
  }

  eval(): SqlPrimitive {
    return this.parseOr();
  }

  private parseOr(): SqlPrimitive {
    let left = this.parseAnd();
    while (this.peek()?.upper === 'OR') {
      this.consume();
      const right = this.parseAnd();
      left = Boolean(left) || Boolean(right);
    }
    return left;
  }

  private parseAnd(): SqlPrimitive {
    let left = this.parseNot();
    while (this.peek()?.upper === 'AND') {
      this.consume();
      const right = this.parseNot();
      left = Boolean(left) && Boolean(right);
    }
    return left;
  }

  private parseNot(): SqlPrimitive {
    if (this.peek()?.upper === 'NOT') {
      this.consume();
      return !this.parseNot();
    }
    return this.parseComparison();
  }

  private parseComparison(): SqlPrimitive {
    const left = this.parseAdditive();
    const t = this.peek();
    if (!t) return left;

    if (t.upper === 'IS') {
      this.consume();
      let negate = false;
      if (this.peek()?.upper === 'NOT') {
        this.consume();
        negate = true;
      }
      if (this.peek()?.upper === 'NULL') {
        this.consume();
        const isNull = left === null || left === undefined;
        return negate ? !isNull : isNull;
      }
    }

    if (t.upper === 'NOT' && this.tokens[this.pos + 1]?.upper === 'IN') {
      this.consume();
      this.consume();
      const list = this.parseInList();
      return !list.some((item) => compareSqlValues(left, item) === 0);
    }

    if (t.upper === 'IN') {
      this.consume();
      const list = this.parseInList();
      return list.some((item) => compareSqlValues(left, item) === 0);
    }

    if (t.upper === 'LIKE') {
      this.consume();
      const patternVal = this.parseAdditive();
      return likeMatch(left, String(patternVal ?? ''));
    }

    if (t.upper === 'BETWEEN') {
      this.consume();
      const low = this.parseAdditive();
      if (this.peek()?.upper === 'AND') this.consume();
      const high = this.parseAdditive();
      return compareSqlValues(left, low) >= 0 && compareSqlValues(left, high) <= 0;
    }

    if (t.type === 'op' && ['=', '!=', '<>', '<', '<=', '>', '>='].includes(t.value)) {
      this.consume();
      const right = this.parseAdditive();
      if (left === null || right === null) {
        return false;
      }
      const cmp = compareSqlValues(left, right);
      if (t.value === '=') return cmp === 0;
      if (t.value === '!=' || t.value === '<>') return cmp !== 0;
      if (t.value === '<') return cmp < 0;
      if (t.value === '<=') return cmp <= 0;
      if (t.value === '>') return cmp > 0;
      if (t.value === '>=') return cmp >= 0;
    }

    return left;
  }

  private parseInList(): SqlPrimitive[] {
    const items: SqlPrimitive[] = [];
    if (this.peek()?.value === '(') {
      this.consume();
      while (this.peek() && this.peek()?.value !== ')') {
        items.push(this.parseAdditive());
        if (this.peek()?.value === ',') this.consume();
      }
      if (this.peek()?.value === ')') this.consume();
    }
    return items;
  }

  private parseAdditive(): SqlPrimitive {
    let left = this.parseMultiplicative();
    while (this.peek()?.value === '+' || this.peek()?.value === '-') {
      const op = this.consume().value;
      const right = this.parseMultiplicative();
      const n1 = Number(left ?? 0);
      const n2 = Number(right ?? 0);
      left = op === '+' ? n1 + n2 : n1 - n2;
    }
    return left;
  }

  private parseMultiplicative(): SqlPrimitive {
    let left = this.parsePrimary();
    while (this.peek()?.value === '*' || this.peek()?.value === '/') {
      const op = this.consume().value;
      const right = this.parsePrimary();
      const n1 = Number(left ?? 0);
      const n2 = Number(right ?? 0);
      left = op === '*' ? n1 * n2 : n2 === 0 ? null : Math.round((n1 / n2) * 100) / 100;
    }
    return left;
  }

  private parsePrimary(): SqlPrimitive {
    const t = this.peek();
    if (!t) return null;

    if (t.value === '(') {
      this.consume();
      const val = this.parseOr();
      if (this.peek()?.value === ')') this.consume();
      return val;
    }

    if (t.value === '-') {
      this.consume();
      const val = this.parsePrimary();
      return typeof val === 'number' ? -val : -Number(val ?? 0);
    }

    if (t.type === 'number') {
      this.consume();
      return Number(t.value);
    }

    if (t.type === 'string') {
      this.consume();
      return t.value;
    }

    if (t.upper === 'NULL') {
      this.consume();
      return null;
    }

    // Aggregate call inside HAVING / expression
    if (
      t.type === 'word' &&
      ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'].includes(t.upper) &&
      this.tokens[this.pos + 1]?.value === '('
    ) {
      const fnName = this.consume().upper as ParsedAggregate['fn'];
      this.consume(); // (
      let arg = '';
      while (this.peek() && this.peek()?.value !== ')') {
        arg += this.consume().value;
      }
      if (this.peek()?.value === ')') this.consume();
      const grp = this.groupRecords ?? [this.record];
      return computeAggregate({ fn: fnName, arg: arg.trim() }, grp);
    }

    if (t.type === 'word') {
      let ident = this.consume().value;
      if (this.peek()?.value === '.' && this.tokens[this.pos + 1]?.type === 'word') {
        this.consume(); // .
        ident += '.' + this.consume().value;
      }
      if (this.computedAliases && Object.prototype.hasOwnProperty.call(this.computedAliases, ident)) {
        return this.computedAliases[ident];
      }
      return resolveIdentifier(ident, this.record);
    }

    this.consume();
    return null;
  }
}

function detectSqlInjectionAttempt(raw: string): { isSqli: boolean; ro: string; en: string } {
  const upper = raw.toUpperCase();
  if (/;\s*(DROP|DELETE|TRUNCATE|ALTER|UPDATE|INSERT)\b/i.test(raw)) {
    return {
      isSqli: true,
      ro: 'Atenție Securitate (SQL Injection): Ai simulat o comandă distructivă după punct și virgulă (; DROP / DELETE). Într-o aplicație reală, atacatorii încearcă acest truc dacă formularele nu folosesc Prepared Statements (interogări parametrizate)!',
      en: 'Security Alert (SQL Injection): You simulated a destructive stacked statement after a semicolon (; DROP / DELETE). Real apps block this attack vector by always using Prepared Statements (parameterized queries)!',
    };
  }
  if (/\bOR\s+1\s*=\s*1\b/i.test(raw) || /\bOR\s+'1'\s*=\s*'1'/i.test(raw) || /\bUNION\s+SELECT\b/i.test(upper)) {
    return {
      isSqli: true,
      ro: 'Simulare SQL Injection detectată (OR 1=1 / UNION SELECT): Această condiție este mereu adevărată și ocolește filtrele de autentificare dacă datele utilizatorului sunt concatenate direct în string-ul SQL. Soluția reală: parametri SQL (?).',
      en: 'SQL Injection Pattern Detected (OR 1=1 / UNION SELECT): Tautologies bypass login filters when user input is concatenated directly into SQL strings. Real defense: parameterized queries / prepared statements.',
    };
  }
  return { isSqli: false, ro: '', en: '' };
}

function tokensToString(tokens: Token[]): string {
  return tokens
    .map((t) => (t.type === 'string' ? `'${t.value}'` : t.value))
    .join(' ')
    .replace(/\s+\./g, '.')
    .replace(/\.\s+/g, '.')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .trim();
}

export function executeSqlQuery(rawQuery: string, schema: SqlDatabaseSchema): SqlExecutionResult {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const sqli = detectSqlInjectionAttempt(rawQuery);
  const cleanedRaw = rawQuery.trim().replace(/;+\s*$/, '');

  if (!cleanedRaw) {
    return {
      success: false,
      columns: [],
      rows: [],
      durationMs: 0,
      pipelineStages: [],
      errorRo: 'Editorul SQL este gol. Scrie o interogare SELECT sau alege un preset.',
      errorEn: 'SQL editor is empty. Write a SELECT query or load one of the quick presets.',
    };
  }

  const tokens = tokenizeSql(cleanedRaw);
  if (tokens.length === 0 || tokens[0].upper !== 'SELECT') {
    const firstWord = tokens[0]?.upper || '';
    const isWriteCmd = ['INSERT', 'UPDATE', 'DELETE', 'DROP', 'ALTER', 'CREATE'].includes(firstWord);
    return {
      success: false,
      columns: [],
      rows: [],
      durationMs: 1,
      pipelineStages: [],
      sqliWarningRo: sqli.isSqli ? sqli.ro : undefined,
      sqliWarningEn: sqli.isSqli ? sqli.en : undefined,
      errorRo: isWriteCmd
        ? `Comanda "${firstWord}" este blocată în modul Read-Only (siguranță educațională). Folosește interogări SELECT pentru a explora și agrega datele.`
        : 'Interogarea trebuie să înceapă cu cuvântul-cheie SELECT.',
      errorEn: isWriteCmd
        ? `Command "${firstWord}" is blocked in educational Read-Only mode. Use SELECT queries to explore, join, filter, and aggregate data.`
        : 'Query must start with the SELECT keyword.',
    };
  }

  // Find top-level clause boundaries
  let depth = 0;
  let fromIdx = -1;
  const joinIndices: { idx: number; kind: 'INNER' | 'LEFT' | 'RIGHT' }[] = [];
  let whereIdx = -1;
  let groupByIdx = -1;
  let havingIdx = -1;
  let orderByIdx = -1;
  let limitIdx = -1;

  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.value === '(') {
      depth++;
      continue;
    }
    if (t.value === ')') {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth !== 0) continue;

    if (t.upper === 'FROM' && fromIdx === -1) {
      fromIdx = i;
    } else if (fromIdx !== -1 && whereIdx === -1 && groupByIdx === -1 && orderByIdx === -1 && limitIdx === -1) {
      if (t.upper === 'INNER' && tokens[i + 1]?.upper === 'JOIN') {
        joinIndices.push({ idx: i, kind: 'INNER' });
      } else if (t.upper === 'LEFT' && (tokens[i + 1]?.upper === 'JOIN' || (tokens[i + 1]?.upper === 'OUTER' && tokens[i + 2]?.upper === 'JOIN'))) {
        joinIndices.push({ idx: i, kind: 'LEFT' });
      } else if (t.upper === 'RIGHT' && (tokens[i + 1]?.upper === 'JOIN' || (tokens[i + 1]?.upper === 'OUTER' && tokens[i + 2]?.upper === 'JOIN'))) {
        joinIndices.push({ idx: i, kind: 'RIGHT' });
      } else if (t.upper === 'JOIN' && !['INNER', 'LEFT', 'RIGHT', 'OUTER'].includes(tokens[i - 1]?.upper || '')) {
        joinIndices.push({ idx: i, kind: 'INNER' });
      }
    }

    if (t.upper === 'WHERE' && whereIdx === -1) whereIdx = i;
    else if (t.upper === 'GROUP' && tokens[i + 1]?.upper === 'BY' && groupByIdx === -1) groupByIdx = i;
    else if (t.upper === 'HAVING' && havingIdx === -1) havingIdx = i;
    else if (t.upper === 'ORDER' && tokens[i + 1]?.upper === 'BY' && orderByIdx === -1) orderByIdx = i;
    else if (t.upper === 'LIMIT' && limitIdx === -1) limitIdx = i;
  }

  if (fromIdx === -1) {
    return {
      success: false,
      columns: [],
      rows: [],
      durationMs: 1,
      pipelineStages: [],
      errorRo: 'Lipsește clauza FROM <nume_tabel> din interogarea ta.',
      errorEn: 'Missing FROM <table_name> clause in your SELECT query.',
      diagnosticRo: 'Orice interogare pe tabele are nevoie de SELECT ... FROM nume_tabel.',
      diagnosticEn: 'Every table query requires SELECT ... FROM table_name.',
    };
  }

  let selectStart = 1;
  let isDistinct = false;
  if (tokens[1]?.upper === 'DISTINCT') {
    isDistinct = true;
    selectStart = 2;
  }
  const selectTokens = tokens.slice(selectStart, fromIdx);
  if (selectTokens.length === 0) {
    return {
      success: false,
      columns: [],
      rows: [],
      durationMs: 1,
      pipelineStages: [],
      errorRo: 'Nu ai specificat coloanele după SELECT (folosește * sau nume de coloane).',
      errorEn: 'No columns specified after SELECT (use * or column names).',
    };
  }

  const fromEnd =
    joinIndices[0]?.idx ??
    (whereIdx !== -1 ? whereIdx : groupByIdx !== -1 ? groupByIdx : havingIdx !== -1 ? havingIdx : orderByIdx !== -1 ? orderByIdx : limitIdx !== -1 ? limitIdx : tokens.length);

  const fromTokens = tokens.slice(fromIdx + 1, fromEnd);
  if (fromTokens.length === 0) {
    return {
      success: false,
      columns: [],
      rows: [],
      durationMs: 1,
      pipelineStages: [],
      errorRo: 'Lipsește numele tabelului după FROM.',
      errorEn: 'Missing table name after FROM.',
    };
  }

  const findTable = (name: string): SqlTableDef | undefined =>
    schema.tables.find((tb) => tb.name.toLowerCase() === name.toLowerCase());

  const baseTableName = fromTokens[0].value;
  const baseTable = findTable(baseTableName);
  if (!baseTable) {
    const avail = schema.tables.map((t) => t.name).join(', ');
    return {
      success: false,
      columns: [],
      rows: [],
      durationMs: 1,
      pipelineStages: [],
      errorRo: `Tabelul "${baseTableName}" nu există în baza de date curentă.`,
      errorEn: `Table "${baseTableName}" does not exist in the current database.`,
      diagnosticRo: `Tabele disponibile: ${avail}. Verifică Schema Explorer-ul din stânga!`,
      diagnosticEn: `Available tables: ${avail}. Check the Schema Explorer on the left!`,
    };
  }

  let baseAlias = baseTable.name.toLowerCase();
  if (fromTokens[1]?.upper === 'AS' && fromTokens[2] && !KEYWORDS.has(fromTokens[2].upper)) {
    baseAlias = fromTokens[2].value.toLowerCase();
  } else if (fromTokens[1] && !KEYWORDS.has(fromTokens[1].upper)) {
    baseAlias = fromTokens[1].value.toLowerCase();
  }

  let workingRecords: InternalRecord[] = baseTable.rows.map((r) => ({
    sources: { [baseAlias]: { ...r } },
  }));

  const pipelineStages: SqlPipelineStage[] = [];
  const fromPrev = makePreviewRows(workingRecords);
  pipelineStages.push({
    step: 1,
    clause: 'FROM',
    rowCount: workingRecords.length,
    summaryRo: `Încărcat tabelul de bază "${baseTable.name}" (${workingRecords.length} rânduri inițiale).`,
    summaryEn: `Loaded base table "${baseTable.name}" (${workingRecords.length} initial rows).`,
    ...fromPrev,
  });

  // Process JOINs
  for (let j = 0; j < joinIndices.length; j++) {
    const jStart = joinIndices[j].idx;
    const jEnd =
      j + 1 < joinIndices.length
        ? joinIndices[j + 1].idx
        : whereIdx !== -1
        ? whereIdx
        : groupByIdx !== -1
        ? groupByIdx
        : havingIdx !== -1
        ? havingIdx
        : orderByIdx !== -1
        ? orderByIdx
        : limitIdx !== -1
        ? limitIdx
        : tokens.length;

    const jSlice = tokens.slice(jStart, jEnd);
    const onPos = jSlice.findIndex((t) => t.upper === 'ON');
    if (onPos === -1) {
      return {
        success: false,
        columns: [],
        rows: [],
        durationMs: 1,
        pipelineStages,
        errorRo: 'Fiecare clauză JOIN are nevoie de condiția ON (ex: ON elevi.id = note.elev_id).',
        errorEn: 'Every JOIN clause requires an ON condition (e.g., ON elevi.id = note.elev_id).',
      };
    }

    const joinKeywordIdx = jSlice.findIndex((t) => t.upper === 'JOIN');
    const targetTableToken = jSlice[joinKeywordIdx + 1];
    const targetTable = targetTableToken ? findTable(targetTableToken.value) : undefined;
    if (!targetTable) {
      return {
        success: false,
        columns: [],
        rows: [],
        durationMs: 1,
        pipelineStages,
        errorRo: `Tabelul "${targetTableToken?.value || '?'}" din JOIN nu există în schemă.`,
        errorEn: `Table "${targetTableToken?.value || '?'}" in JOIN does not exist in schema.`,
      };
    }

    let joinAlias = targetTable.name.toLowerCase();
    const afterName = jSlice.slice(joinKeywordIdx + 2, onPos);
    if (afterName[0]?.upper === 'AS' && afterName[1]) joinAlias = afterName[1].value.toLowerCase();
    else if (afterName[0]) joinAlias = afterName[0].value.toLowerCase();

    const onTokens = jSlice.slice(onPos + 1);
    const nullTemplate: SqlRow = {};
    for (const c of targetTable.columns) nullTemplate[c.name] = null;

    const nextRecords: InternalRecord[] = [];
    if (joinIndices[j].kind === 'RIGHT') {
      for (const rightRow of targetTable.rows) {
        let matched = false;
        for (const leftRec of workingRecords) {
          const candidate: InternalRecord = {
            sources: { ...leftRec.sources, [joinAlias]: { ...rightRow } },
          };
          if (Boolean(new ExprEvaluator(onTokens, candidate).eval())) {
            nextRecords.push(candidate);
            matched = true;
          }
        }
        if (!matched) {
          const emptyLeft: Record<string, SqlRow> = {};
          for (const [k, v] of Object.entries(workingRecords[0]?.sources || {})) {
            const nullLeft: SqlRow = {};
            for (const colKey of Object.keys(v)) nullLeft[colKey] = null;
            emptyLeft[k] = nullLeft;
          }
          nextRecords.push({
            sources: { ...emptyLeft, [joinAlias]: { ...rightRow } },
          });
        }
      }
    } else {
      for (const leftRec of workingRecords) {
        let matched = false;
        for (const rightRow of targetTable.rows) {
          const candidate: InternalRecord = {
            sources: { ...leftRec.sources, [joinAlias]: { ...rightRow } },
          };
          if (Boolean(new ExprEvaluator(onTokens, candidate).eval())) {
            nextRecords.push(candidate);
            matched = true;
          }
        }
        if (!matched && joinIndices[j].kind === 'LEFT') {
          nextRecords.push({
            sources: { ...leftRec.sources, [joinAlias]: { ...nullTemplate } },
          });
        }
      }
    }

    workingRecords = nextRecords;
    const jPrev = makePreviewRows(workingRecords);
    pipelineStages.push({
      step: pipelineStages.length + 1,
      clause: 'JOIN',
      rowCount: workingRecords.length,
      summaryRo: `${joinIndices[j].kind} JOIN cu "${targetTable.name}" -> ${workingRecords.length} rânduri rezultate.`,
      summaryEn: `${joinIndices[j].kind} JOIN with "${targetTable.name}" -> ${workingRecords.length} combined rows.`,
      ...jPrev,
    });
  }

  // Process WHERE
  if (whereIdx !== -1) {
    const whereEnd =
      groupByIdx !== -1
        ? groupByIdx
        : havingIdx !== -1
        ? havingIdx
        : orderByIdx !== -1
        ? orderByIdx
        : limitIdx !== -1
        ? limitIdx
        : tokens.length;
    const whereTokens = tokens.slice(whereIdx + 1, whereEnd);
    const beforeCount = workingRecords.length;
    workingRecords = workingRecords.filter((rec) => Boolean(new ExprEvaluator(whereTokens, rec).eval()));
    const wPrev = makePreviewRows(workingRecords);
    pipelineStages.push({
      step: pipelineStages.length + 1,
      clause: 'WHERE',
      rowCount: workingRecords.length,
      summaryRo: `Filtrat cu WHERE (${tokensToString(whereTokens)}): păstrate ${workingRecords.length} din ${beforeCount} rânduri.`,
      summaryEn: `Filtered with WHERE (${tokensToString(whereTokens)}): kept ${workingRecords.length} of ${beforeCount} rows.`,
      ...wPrev,
    });
  }

  // Parse SELECT list items
  interface SelectItem {
    exprTokens: Token[];
    exprText: string;
    alias?: string;
    aggregate?: ParsedAggregate | null;
  }

  const rawItems: Token[][] = [];
  let current: Token[] = [];
  let sDepth = 0;
  for (const tk of selectTokens) {
    if (tk.value === '(') sDepth++;
    else if (tk.value === ')') sDepth = Math.max(0, sDepth - 1);
    if (tk.value === ',' && sDepth === 0) {
      rawItems.push(current);
      current = [];
    } else {
      current.push(tk);
    }
  }
  if (current.length > 0) rawItems.push(current);

  const selectItems: SelectItem[] = rawItems.map((itemTokens) => {
    let asIdx = -1;
    let d = 0;
    for (let i = 0; i < itemTokens.length; i++) {
      if (itemTokens[i].value === '(') d++;
      else if (itemTokens[i].value === ')') d = Math.max(0, d - 1);
      else if (d === 0 && itemTokens[i].upper === 'AS') {
        asIdx = i;
        break;
      }
    }

    let exprPart = itemTokens;
    let alias: string | undefined;
    if (asIdx !== -1 && itemTokens[asIdx + 1]) {
      exprPart = itemTokens.slice(0, asIdx);
      alias = itemTokens[asIdx + 1].value;
    } else if (
      itemTokens.length >= 2 &&
      itemTokens[itemTokens.length - 1].type === 'word' &&
      !KEYWORDS.has(itemTokens[itemTokens.length - 1].upper) &&
      itemTokens[itemTokens.length - 2].value !== '.' &&
      itemTokens[itemTokens.length - 2].type !== 'op'
    ) {
      exprPart = itemTokens.slice(0, -1);
      alias = itemTokens[itemTokens.length - 1].value;
    }

    const exprText = tokensToString(exprPart);
    return {
      exprTokens: exprPart,
      exprText,
      alias,
      aggregate: parseAggregateCall(exprText),
    };
  });

  const hasAggregates = selectItems.some((item) => item.aggregate !== null);

  // Process GROUP BY & HAVING
  let outputColumns: string[] = [];
  let projectedRows: SqlRow[] = [];

  if (groupByIdx !== -1 || hasAggregates) {
    const groupByEnd =
      havingIdx !== -1 ? havingIdx : orderByIdx !== -1 ? orderByIdx : limitIdx !== -1 ? limitIdx : tokens.length;
    const groupCols: string[] = [];
    if (groupByIdx !== -1) {
      const gbTokens = tokens.slice(groupByIdx + 2, groupByEnd);
      const gbText = tokensToString(gbTokens);
      gbText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((c) => groupCols.push(c));
    }

    const groupsMap = new Map<string, InternalRecord[]>();
    if (groupCols.length === 0) {
      groupsMap.set('__all__', workingRecords);
    } else {
      for (const rec of workingRecords) {
        const keyVals = groupCols.map((c) => JSON.stringify(resolveIdentifier(c, rec)));
        const key = keyVals.join('|');
        const list = groupsMap.get(key) || [];
        list.push(rec);
        groupsMap.set(key, list);
      }
    }

    let groupBuckets = Array.from(groupsMap.values()).filter((b) => b.length > 0 || groupCols.length === 0);

    if (groupByIdx !== -1) {
      const gbPreviewRows: SqlRow[] = groupBuckets.slice(0, 4).map((bucket) => {
        const obj: SqlRow = {};
        groupCols.forEach((col) => {
          obj[col] = bucket[0] ? resolveIdentifier(col, bucket[0]) : null;
        });
        obj['rows_in_group'] = bucket.length;
        return obj;
      });
      pipelineStages.push({
        step: pipelineStages.length + 1,
        clause: 'GROUP BY',
        rowCount: groupBuckets.length,
        summaryRo: `Grupat pe (${groupCols.join(', ')}) -> ${groupBuckets.length} grupuri distincte.`,
        summaryEn: `Grouped by (${groupCols.join(', ')}) -> ${groupBuckets.length} distinct groups.`,
        sampleColumns: [...groupCols, 'rows_in_group'],
        sampleRows: gbPreviewRows,
      });
    }

    // HAVING filter
    if (havingIdx !== -1) {
      const havingEnd = orderByIdx !== -1 ? orderByIdx : limitIdx !== -1 ? limitIdx : tokens.length;
      const havingTokens = tokens.slice(havingIdx + 1, havingEnd);
      const beforeGroups = groupBuckets.length;
      groupBuckets = groupBuckets.filter((bucket) => {
        const rep = bucket[0] || { sources: {} };
        const computedAliases: SqlRow = {};
        for (const item of selectItems) {
          const key = item.alias || item.exprText;
          if (item.aggregate) {
            computedAliases[key] = computeAggregate(item.aggregate, bucket);
          } else {
            computedAliases[key] = new ExprEvaluator(item.exprTokens, rep, bucket).eval();
          }
        }
        return Boolean(new ExprEvaluator(havingTokens, rep, bucket, computedAliases).eval());
      });

      const hPreview = groupBuckets.slice(0, 4).map((bucket) => {
        const obj: SqlRow = {};
        groupCols.forEach((col) => {
          obj[col] = bucket[0] ? resolveIdentifier(col, bucket[0]) : null;
        });
        obj['rows_in_group'] = bucket.length;
        return obj;
      });
      pipelineStages.push({
        step: pipelineStages.length + 1,
        clause: 'HAVING',
        rowCount: groupBuckets.length,
        summaryRo: `Filtrat grupurile cu HAVING: păstrate ${groupBuckets.length} din ${beforeGroups} grupuri.`,
        summaryEn: `Filtered groups with HAVING: kept ${groupBuckets.length} of ${beforeGroups} groups.`,
        sampleColumns: [...groupCols, 'rows_in_group'],
        sampleRows: hPreview,
      });
    }

    outputColumns = selectItems.map((item) => item.alias || item.exprText);
    projectedRows = groupBuckets.map((bucket) => {
      const row: SqlRow = {};
      const rep = bucket[0] || { sources: {} };
      for (const item of selectItems) {
        const colName = item.alias || item.exprText;
        if (item.aggregate) {
          row[colName] = computeAggregate(item.aggregate, bucket);
        } else {
          row[colName] = new ExprEvaluator(item.exprTokens, rep, bucket).eval();
        }
      }
      return row;
    });
  } else {
    // Non-aggregated SELECT projection
    if (selectItems.length === 1 && selectItems[0].exprText === '*') {
      const colSet: string[] = [];
      const rowList: SqlRow[] = [];
      const multiTable = Object.keys(workingRecords[0]?.sources || {}).length > 1;
      for (const rec of workingRecords) {
        const out: SqlRow = {};
        for (const [alias, srcRow] of Object.entries(rec.sources)) {
          for (const [k, v] of Object.entries(srcRow)) {
            const finalKey = multiTable && Object.prototype.hasOwnProperty.call(out, k) ? `${alias}.${k}` : k;
            if (!colSet.includes(finalKey)) colSet.push(finalKey);
            out[finalKey] = v;
          }
        }
        rowList.push(out);
      }
      if (colSet.length === 0) {
        baseTable.columns.forEach((c) => colSet.push(c.name));
      }
      outputColumns = colSet;
      projectedRows = rowList;
    } else {
      outputColumns = selectItems.map((item) => {
        if (item.alias) return item.alias;
        if (item.exprText.includes('.')) return item.exprText.split('.')[1];
        return item.exprText;
      });
      projectedRows = workingRecords.map((rec) => {
        const row: SqlRow = {};
        selectItems.forEach((item, idx) => {
          const colName = outputColumns[idx];
          row[colName] = new ExprEvaluator(item.exprTokens, rec).eval();
        });
        return row;
      });
    }
  }

  if (isDistinct) {
    const seen = new Set<string>();
    projectedRows = projectedRows.filter((r) => {
      const sig = JSON.stringify(r);
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    });
  }

  pipelineStages.push({
    step: pipelineStages.length + 1,
    clause: 'SELECT',
    rowCount: projectedRows.length,
    summaryRo: `Proiectat ${outputColumns.length} coloane (${outputColumns.join(', ')})${isDistinct ? ' cu DISTINCT' : ''}.`,
    summaryEn: `Projected ${outputColumns.length} columns (${outputColumns.join(', ')})${isDistinct ? ' with DISTINCT' : ''}.`,
    sampleColumns: outputColumns.slice(0, 6),
    sampleRows: projectedRows.slice(0, 4),
  });

  // Process ORDER BY
  if (orderByIdx !== -1) {
    const orderEnd = limitIdx !== -1 ? limitIdx : tokens.length;
    const orderTokens = tokens.slice(orderByIdx + 2, orderEnd);
    const clauses: { key: string; dir: 'ASC' | 'DESC' }[] = [];
    let part: Token[] = [];
    for (const tk of orderTokens) {
      if (tk.value === ',') {
        if (part.length > 0) {
          const last = part[part.length - 1].upper;
          const dir = last === 'DESC' ? 'DESC' : 'ASC';
          const keyTokens = last === 'ASC' || last === 'DESC' ? part.slice(0, -1) : part;
          clauses.push({ key: tokensToString(keyTokens), dir });
          part = [];
        }
      } else {
        part.push(tk);
      }
    }
    if (part.length > 0) {
      const last = part[part.length - 1].upper;
      const dir = last === 'DESC' ? 'DESC' : 'ASC';
      const keyTokens = last === 'ASC' || last === 'DESC' ? part.slice(0, -1) : part;
      clauses.push({ key: tokensToString(keyTokens), dir });
    }

    projectedRows = [...projectedRows].sort((a, b) => {
      for (const cl of clauses) {
        const cleanKey = cl.key.includes('.') ? cl.key.split('.')[1] : cl.key;
        const valA = a[cl.key] !== undefined ? a[cl.key] : a[cleanKey] ?? null;
        const valB = b[cl.key] !== undefined ? b[cl.key] : b[cleanKey] ?? null;
        const cmp = compareSqlValues(valA, valB);
        if (cmp !== 0) return cl.dir === 'DESC' ? -cmp : cmp;
      }
      return 0;
    });
  }

  // Process LIMIT
  if (limitIdx !== -1 && tokens[limitIdx + 1]?.type === 'number') {
    const limitN = Math.max(0, parseInt(tokens[limitIdx + 1].value, 10));
    projectedRows = projectedRows.slice(0, limitN);
  }

  if (orderByIdx !== -1 || limitIdx !== -1) {
    pipelineStages.push({
      step: pipelineStages.length + 1,
      clause: 'ORDER BY / LIMIT',
      rowCount: projectedRows.length,
      summaryRo: `Sortat / limitat rezultatul final -> ${projectedRows.length} rânduri afișate.`,
      summaryEn: `Sorted / limited final output -> ${projectedRows.length} displayed rows.`,
      sampleColumns: outputColumns.slice(0, 6),
      sampleRows: projectedRows.slice(0, 4),
    });
  }

  const end = typeof performance !== 'undefined' ? performance.now() : Date.now();
  return {
    success: true,
    columns: outputColumns,
    rows: projectedRows,
    durationMs: Math.max(1, Math.round(end - start)),
    pipelineStages,
    sqliWarningRo: sqli.isSqli ? sqli.ro : undefined,
    sqliWarningEn: sqli.isSqli ? sqli.en : undefined,
  };
}
