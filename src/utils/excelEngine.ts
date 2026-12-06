export type ExcelValue = string | number | boolean | null;

export interface ExcelErrorInfo {
  code: '#DIV/0!' | '#NAME?' | '#VALUE!' | '#N/A' | '#REF!' | '#CIRCULAR!' | '#ERR!';
  titleRo: string;
  titleEn: string;
  fixRo: string;
  fixEn: string;
}

export interface EvaluatedCell {
  id: string;
  raw: string;
  isFormula: boolean;
  value: ExcelValue;
  display: string;
  error?: ExcelErrorInfo;
  precedents: string[];
}

export interface EvaluatedWorkbook {
  cells: Record<string, EvaluatedCell>;
  dependentsMap: Record<string, string[]>;
}

export function colIndexToLetter(index: number): string {
  let n = index;
  let res = '';
  while (n >= 0) {
    res = String.fromCharCode((n % 26) + 65) + res;
    n = Math.floor(n / 26) - 1;
  }
  return res;
}

export function colLetterToIndex(letters: string): number {
  let res = 0;
  const upper = letters.toUpperCase();
  for (let i = 0; i < upper.length; i++) {
    res = res * 26 + (upper.charCodeAt(i) - 64);
  }
  return res - 1;
}

export function parseCellRef(ref: string): {
  col: number;
  row: number;
  lockCol: boolean;
  lockRow: boolean;
  cleanId: string;
} | null {
  const m = ref.trim().match(/^(\$?)([A-Za-z]{1,2})(\$?)([1-9][0-9]*)$/);
  if (!m) return null;
  const lockCol = m[1] === '$';
  const colStr = m[2].toUpperCase();
  const lockRow = m[3] === '$';
  const row = parseInt(m[4], 10);
  return {
    col: colLetterToIndex(colStr),
    row,
    lockCol,
    lockRow,
    cleanId: `${colStr}${row}`,
  };
}

export function formatCellRef(col: number, row: number, lockCol = false, lockRow = false): string {
  return `${lockCol ? '$' : ''}${colIndexToLetter(Math.max(0, col))}${lockRow ? '$' : ''}${Math.max(1, row)}`;
}

export function expandRangeIds(startRef: string, endRef: string): string[] {
  const s = parseCellRef(startRef);
  const e = parseCellRef(endRef);
  if (!s || !e) return [];
  const r1 = Math.min(s.row, e.row);
  const r2 = Math.max(s.row, e.row);
  const c1 = Math.min(s.col, e.col);
  const c2 = Math.max(s.col, e.col);
  const out: string[] = [];
  for (let r = r1; r <= r2; r++) {
    for (let c = c1; c <= c2; c++) {
      out.push(`${colIndexToLetter(c)}${r}`);
    }
  }
  return out;
}

export function shiftFormulaReferences(formula: string, rowDelta: number, colDelta: number): string {
  if (!formula.startsWith('=')) return formula;
  return formula.replace(/(\$?[A-Za-z]{1,2}\$?[1-9][0-9]*)/g, (match, _p1, offset: number, fullStr: string) => {
    // Skip if inside double quotes
    let inQuotes = false;
    for (let i = 0; i < offset; i++) {
      if (fullStr[i] === '"') inQuotes = !inQuotes;
    }
    if (inQuotes) return match;

    const parsed = parseCellRef(match);
    if (!parsed) return match;
    const nextCol = parsed.lockCol ? parsed.col : Math.max(0, parsed.col + colDelta);
    const nextRow = parsed.lockRow ? parsed.row : Math.max(1, parsed.row + rowDelta);
    return formatCellRef(nextCol, nextRow, parsed.lockCol, parsed.lockRow);
  });
}

export function toggleF4ReferenceInText(text: string, cursorPos: number): { nextText: string; nextCursor: number } {
  const regex = /\$?[A-Za-z]{1,2}\$?[1-9][0-9]*/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    const start = m.index;
    const end = start + m[0].length;
    if (cursorPos >= start && cursorPos <= end) {
      const parsed = parseCellRef(m[0]);
      if (!parsed) break;
      let nextLockCol = false;
      let nextLockRow = false;
      if (!parsed.lockCol && !parsed.lockRow) {
        nextLockCol = true;
        nextLockRow = true; // A1 -> $A$1
      } else if (parsed.lockCol && parsed.lockRow) {
        nextLockCol = false;
        nextLockRow = true; // $A$1 -> A$1
      } else if (!parsed.lockCol && parsed.lockRow) {
        nextLockCol = true;
        nextLockRow = false; // A$1 -> $A1
      }
      const replaced = formatCellRef(parsed.col, parsed.row, nextLockCol, nextLockRow);
      const nextText = text.slice(0, start) + replaced + text.slice(end);
      return { nextText, nextCursor: start + replaced.length };
    }
  }
  return { nextText: text, nextCursor: cursorPos };
}

class FormulaEvalError extends Error {
  info: ExcelErrorInfo;
  constructor(info: ExcelErrorInfo) {
    super(info.code);
    this.info = info;
  }
}

const ERR_DIV0: ExcelErrorInfo = {
  code: '#DIV/0!',
  titleRo: 'Împărțire la zero (#DIV/0!)',
  titleEn: 'Division by zero (#DIV/0!)',
  fixRo: 'Numitorul formulei este 0 sau referă o celulă goală. Verifică numitorul sau învelește în IFERROR(formula, 0).',
  fixEn: 'The denominator evaluated to 0 or an empty cell. Fix the divisor or wrap in IFERROR(formula, 0).',
};

const ERR_VALUE: ExcelErrorInfo = {
  code: '#VALUE!',
  titleRo: 'Tip de date invalid (#VALUE!)',
  titleEn: 'Invalid value type (#VALUE!)',
  fixRo: 'Ai combinat text cu operații aritmetice (+, *, /) în loc de numere.',
  fixEn: 'You mixed plain text into an arithmetic operation (+, *, /). Check cell types.',
};

const ERR_NA: ExcelErrorInfo = {
  code: '#N/A',
  titleRo: 'Valoare negăsită (#N/A)',
  titleEn: 'Value not available (#N/A)',
  fixRo: 'VLOOKUP sau XLOOKUP nu a găsit cheia căutată în tabel. Verifică ortografia sau folosește IFERROR.',
  fixEn: 'VLOOKUP or XLOOKUP did not find the lookup key. Check spelling or wrap with IFERROR.',
};

const ERR_CIRCULAR: ExcelErrorInfo = {
  code: '#CIRCULAR!',
  titleRo: 'Referință circulară (#CIRCULAR!)',
  titleEn: 'Circular reference (#CIRCULAR!)',
  fixRo: 'Formula depinde direct sau indirect de propria ei celulă (ex: B5 conține =B5+1). Elimină bucla!',
  fixEn: 'This formula references its own cell directly or indirectly. Break the cycle!',
};

type XToken =
  | { type: 'number'; val: number }
  | { type: 'string'; val: string }
  | { type: 'bool'; val: boolean }
  | { type: 'ref'; val: string }
  | { type: 'range'; start: string; end: string }
  | { type: 'func'; val: string }
  | { type: 'op'; val: string }
  | { type: 'punct'; val: string };

function tokenizeFormula(expr: string): XToken[] {
  const tokens: XToken[] = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (ch === '"') {
      i++;
      let s = '';
      while (i < expr.length) {
        if (expr[i] === '"' && expr[i + 1] === '"') {
          s += '"';
          i += 2;
        } else if (expr[i] === '"') {
          i++;
          break;
        } else {
          s += expr[i++];
        }
      }
      tokens.push({ type: 'string', val: s });
      continue;
    }

    const two = expr.slice(i, i + 2);
    if (two === '<=' || two === '>=' || two === '<>' || two === '!=') {
      tokens.push({ type: 'op', val: two });
      i += 2;
      continue;
    }

    if ('+-*/^&=<>'.includes(ch)) {
      tokens.push({ type: 'op', val: ch });
      i++;
      continue;
    }

    if ('(),;'.includes(ch)) {
      tokens.push({ type: 'punct', val: ch });
      i++;
      continue;
    }

    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(expr[i + 1] || ''))) {
      let numStr = '';
      while (i < expr.length && /[0-9.]/.test(expr[i])) {
        numStr += expr[i++];
      }
      let numVal = parseFloat(numStr);
      if (expr[i] === '%') {
        numVal = numVal / 100;
        i++;
      }
      tokens.push({ type: 'number', val: numVal });
      continue;
    }

    // Check Range A1:B5 or Cell ref $A$1
    const remaining = expr.slice(i);
    const rangeMatch = remaining.match(/^(\$?[A-Za-z]{1,2}\$?[1-9][0-9]*):(\$?[A-Za-z]{1,2}\$?[1-9][0-9]*)/);
    if (rangeMatch) {
      tokens.push({ type: 'range', start: rangeMatch[1], end: rangeMatch[2] });
      i += rangeMatch[0].length;
      continue;
    }

    const refMatch = remaining.match(/^(\$?[A-Za-z]{1,2}\$?[1-9][0-9]*)(?![A-Za-z0-9_(])/);
    if (refMatch) {
      tokens.push({ type: 'ref', val: refMatch[1] });
      i += refMatch[0].length;
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      let name = '';
      while (i < expr.length && /[A-Za-z0-9_.]/.test(expr[i])) {
        name += expr[i++];
      }
      const upper = name.toUpperCase();
      if (expr[i] === '(') {
        tokens.push({ type: 'func', val: upper });
      } else if (upper === 'TRUE' || upper === 'ADEVARAT') {
        tokens.push({ type: 'bool', val: true });
      } else if (upper === 'FALSE' || upper === 'FALS') {
        tokens.push({ type: 'bool', val: false });
      } else {
        throw new FormulaEvalError({
          code: '#NAME?',
          titleRo: `Nume necunoscut "${name}" (#NAME?)`,
          titleEn: `Unknown name "${name}" (#NAME?)`,
          fixRo: `Textele din formule trebuie puse între ghilimele ("${name}"), iar funcțiile au paranteze ().`,
          fixEn: `Wrap text strings in quotes ("${name}") or check function spelling.`,
        });
      }
      continue;
    }

    i++;
  }

  return tokens;
}

function toNumber(v: ExcelValue): number {
  if (v === null || v === '') return 0;
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  const cleaned = v.trim().replace('%', '');
  const n = Number(cleaned);
  if (!Number.isNaN(n) && cleaned !== '') {
    return v.trim().endsWith('%') ? n / 100 : n;
  }
  throw new FormulaEvalError(ERR_VALUE);
}

function matchesExcelCriteria(cellVal: ExcelValue, criteria: ExcelValue): boolean {
  if (criteria === null) return cellVal === null || cellVal === '';
  const critStr = String(criteria).trim();
  const opMatch = critStr.match(/^(>=|<=|<>|!=|=|>|<)(.*)$/);
  if (opMatch) {
    const op = opMatch[1];
    const rhsRaw = opMatch[2].trim();
    const rhsNum = Number(rhsRaw);
    const lhsNum = typeof cellVal === 'number' ? cellVal : Number(cellVal);
    const bothNumeric =
      rhsRaw !== '' && !Number.isNaN(rhsNum) && cellVal !== null && cellVal !== '' && !Number.isNaN(lhsNum);

    if (bothNumeric) {
      if (op === '=') return lhsNum === rhsNum;
      if (op === '<>' || op === '!=') return lhsNum !== rhsNum;
      if (op === '>') return lhsNum > rhsNum;
      if (op === '>=') return lhsNum >= rhsNum;
      if (op === '<') return lhsNum < rhsNum;
      if (op === '<=') return lhsNum <= rhsNum;
    } else {
      const a = String(cellVal ?? '').toLowerCase();
      const b = rhsRaw.toLowerCase();
      if (op === '=') return a === b;
      if (op === '<>' || op === '!=') return a !== b;
      if (op === '>') return a > b;
      if (op === '<') return a < b;
    }
  }

  if (typeof criteria === 'number' && typeof cellVal === 'number') return cellVal === criteria;
  return String(cellVal ?? '').toLowerCase() === critStr.toLowerCase();
}

export function evaluateWorkbook(rawCells: Record<string, string>): EvaluatedWorkbook {
  const evaluated: Record<string, EvaluatedCell> = {};
  const dependentsMap: Record<string, string[]> = {};
  const visiting = new Set<string>();

  const evalCell = (rawCellId: string): EvaluatedCell => {
    const cellId = rawCellId.toUpperCase();
    if (evaluated[cellId]) return evaluated[cellId];

    const raw = rawCells[cellId] ?? '';
    if (visiting.has(cellId)) {
      throw new FormulaEvalError(ERR_CIRCULAR);
    }

    if (!raw.startsWith('=')) {
      const trimmed = raw.trim();
      let val: ExcelValue = raw;
      if (trimmed === '') {
        val = null;
      } else if (/^-?[0-9]+(\.[0-9]+)?$/.test(trimmed)) {
        val = parseFloat(trimmed);
      } else if (/^-?[0-9]+(\.[0-9]+)?%$/.test(trimmed)) {
        val = parseFloat(trimmed.slice(0, -1)) / 100;
      } else if (trimmed.toUpperCase() === 'TRUE') {
        val = true;
      } else if (trimmed.toUpperCase() === 'FALSE') {
        val = false;
      }
      const res: EvaluatedCell = {
        id: cellId,
        raw,
        isFormula: false,
        value: val,
        display: val === null ? '' : typeof val === 'number' && trimmed.endsWith('%') ? trimmed : String(val),
        precedents: [],
      };
      evaluated[cellId] = res;
      return res;
    }

    visiting.add(cellId);
    const precedentSet = new Set<string>();

    const recordPrecedent = (targetId: string) => {
      const norm = targetId.toUpperCase();
      precedentSet.add(norm);
      if (!dependentsMap[norm]) dependentsMap[norm] = [];
      if (!dependentsMap[norm].includes(cellId)) dependentsMap[norm].push(cellId);
    };

    try {
      const tokens = tokenizeFormula(raw.slice(1));
      let pos = 0;

      const peek = (): XToken | undefined => tokens[pos];
      const consume = (): XToken | undefined => tokens[pos++];
      const tokenStr = (t: XToken | undefined): string =>
        t && t.type !== 'range' ? String(t.val) : '';
      const isPunct = (t: XToken | undefined, ch: string): boolean =>
        t?.type === 'punct' && t.val === ch;
      const isOp = (t: XToken | undefined, ops: string[]): boolean =>
        t?.type === 'op' && ops.includes(t.val);

      const readCellVal = (id: string): ExcelValue => {
        const c = evalCell(id);
        if (c.error) throw new FormulaEvalError(c.error);
        return c.value;
      };

      const evalComparison = (): ExcelValue => {
        let left = evalConcat();
        while (isOp(peek(), ['=', '<>', '!=', '<', '<=', '>', '>='])) {
          const op = tokenStr(consume());
          const right = evalConcat();
          const bothNums = typeof left === 'number' && typeof right === 'number';
          const cmp = bothNums
            ? (left as number) - (right as number)
            : String(left ?? '').localeCompare(String(right ?? ''), 'ro', { sensitivity: 'base' });
          if (op === '=') left = cmp === 0;
          else if (op === '<>' || op === '!=') left = cmp !== 0;
          else if (op === '<') left = cmp < 0;
          else if (op === '<=') left = cmp <= 0;
          else if (op === '>') left = cmp > 0;
          else if (op === '>=') left = cmp >= 0;
        }
        return left;
      };

      const evalConcat = (): ExcelValue => {
        let left = evalAddSub();
        while (isOp(peek(), ['&'])) {
          consume();
          const right = evalAddSub();
          left = `${left ?? ''}${right ?? ''}`;
        }
        return left;
      };

      const evalAddSub = (): ExcelValue => {
        let left = evalMulDiv();
        while (isOp(peek(), ['+', '-'])) {
          const op = tokenStr(consume());
          const right = evalMulDiv();
          const a = toNumber(left);
          const b = toNumber(right);
          left = Math.round((op === '+' ? a + b : a - b) * 10000) / 10000;
        }
        return left;
      };

      const evalMulDiv = (): ExcelValue => {
        let left = evalPower();
        while (isOp(peek(), ['*', '/'])) {
          const op = tokenStr(consume());
          const right = evalPower();
          const a = toNumber(left);
          const b = toNumber(right);
          if (op === '/' && b === 0) throw new FormulaEvalError(ERR_DIV0);
          left = Math.round((op === '*' ? a * b : a / b) * 10000) / 10000;
        }
        return left;
      };

      const evalPower = (): ExcelValue => {
        let left = evalPrimary();
        while (isOp(peek(), ['^'])) {
          consume();
          const right = evalPrimary();
          left = Math.pow(toNumber(left), toNumber(right));
        }
        return left;
      };

      interface ArgUnit {
        kind: 'range' | 'scalar';
        ids?: string[];
        startRef?: string;
        endRef?: string;
        val?: ExcelValue;
      }

      const evalArgUnits = (funcToken: string): ArgUnit[] => {
        const args: ArgUnit[] = [];
        if (isPunct(peek(), '(')) consume();
        if (isPunct(peek(), ')')) {
          consume();
          return args;
        }

        // Special lazy short-circuit handling for IF / IFERROR
        if (funcToken === 'IF' || funcToken === 'DACA' || funcToken === 'IFERROR') {
          // Parse raw token slices split at depth 0 by , or ;
          const argSlices: XToken[][] = [];
          let slice: XToken[] = [];
          let d = 0;
          while (pos < tokens.length) {
            const tk = consume();
            if (!tk) break;
            if (isPunct(tk, '(')) {
              d++;
              slice.push(tk);
            } else if (isPunct(tk, ')')) {
              if (d === 0) {
                if (slice.length > 0) argSlices.push(slice);
                break;
              }
              d--;
              slice.push(tk);
            } else if ((isPunct(tk, ',') || isPunct(tk, ';')) && d === 0) {
              argSlices.push(slice);
              slice = [];
            } else {
              slice.push(tk);
            }
          }

          const evalSubTokens = (sub: XToken[]): ExcelValue => {
            const savedTokens = [...tokens];
            const savedPos = pos;
            tokens.splice(0, tokens.length, ...sub);
            pos = 0;
            const out = evalComparison();
            tokens.splice(0, tokens.length, ...savedTokens);
            pos = savedPos;
            return out;
          };

          if (funcToken === 'IFERROR') {
            try {
              const v = argSlices[0] ? evalSubTokens(argSlices[0]) : null;
              return [{ kind: 'scalar', val: v }];
            } catch {
              const fb = argSlices[1] ? evalSubTokens(argSlices[1]) : '';
              return [{ kind: 'scalar', val: fb }];
            }
          }

          const condVal = argSlices[0] ? Boolean(evalSubTokens(argSlices[0])) : false;
          const branch = condVal ? argSlices[1] : argSlices[2];
          const branchVal = branch ? evalSubTokens(branch) : condVal;
          return [{ kind: 'scalar', val: branchVal }];
        }

        while (pos < tokens.length && !isPunct(peek(), ')')) {
          const t = peek();
          const nextTok = tokens[pos + 1];
          if (t?.type === 'range' && (isPunct(nextTok, ',') || isPunct(nextTok, ';') || isPunct(nextTok, ')'))) {
            consume();
            const ids = expandRangeIds(t.start, t.end);
            ids.forEach(recordPrecedent);
            args.push({ kind: 'range', ids, startRef: t.start, endRef: t.end });
          } else {
            args.push({ kind: 'scalar', val: evalComparison() });
          }
          if (isPunct(peek(), ',') || isPunct(peek(), ';')) consume();
        }
        if (isPunct(peek(), ')')) consume();
        return args;
      };

      const flattenNumbers = (args: ArgUnit[]): number[] => {
        const nums: number[] = [];
        for (const a of args) {
          if (a.kind === 'range' && a.ids) {
            for (const id of a.ids) {
              const v = readCellVal(id);
              if (typeof v === 'number') nums.push(v);
              else if (typeof v === 'string' && v.trim() !== '' && !Number.isNaN(Number(v))) nums.push(Number(v));
            }
          } else if (a.val !== null && a.val !== undefined && typeof a.val === 'number') {
            nums.push(a.val);
          } else if (typeof a.val === 'string' && a.val.trim() !== '' && !Number.isNaN(Number(a.val))) {
            nums.push(Number(a.val));
          }
        }
        return nums;
      };

      const flattenValues = (args: ArgUnit[]): ExcelValue[] => {
        const vals: ExcelValue[] = [];
        for (const a of args) {
          if (a.kind === 'range' && a.ids) {
            for (const id of a.ids) vals.push(readCellVal(id));
          } else {
            vals.push(a.val ?? null);
          }
        }
        return vals;
      };

      const evalPrimary = (): ExcelValue => {
        const t = peek();
        if (!t) return null;

        if (isPunct(t, '(')) {
          consume();
          const v = evalComparison();
          if (isPunct(peek(), ')')) consume();
          return v;
        }

        if (t.type === 'op' && t.val === '-') {
          consume();
          return -toNumber(evalPrimary());
        }

        if (t.type === 'op' && t.val === '+') {
          consume();
          return toNumber(evalPrimary());
        }

        if (t.type === 'number' || t.type === 'string' || t.type === 'bool') {
          consume();
          return t.val;
        }

        if (t.type === 'ref') {
          consume();
          const parsed = parseCellRef(t.val);
          if (!parsed) return null;
          recordPrecedent(parsed.cleanId);
          return readCellVal(parsed.cleanId);
        }

        if (t.type === 'func') {
          const fn = tokenStr(consume());
          const args = evalArgUnits(fn);

          if (fn === 'IF' || fn === 'DACA' || fn === 'IFERROR') {
            return args[0]?.val ?? null;
          }
          if (fn === 'SUM' || fn === 'SUMA') {
            return Math.round(flattenNumbers(args).reduce((a, b) => a + b, 0) * 1000) / 1000;
          }
          if (fn === 'AVERAGE' || fn === 'MEDIA') {
            const nums = flattenNumbers(args);
            if (nums.length === 0) throw new FormulaEvalError(ERR_DIV0);
            return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
          }
          if (fn === 'MIN') {
            const nums = flattenNumbers(args);
            return nums.length ? Math.min(...nums) : 0;
          }
          if (fn === 'MAX') {
            const nums = flattenNumbers(args);
            return nums.length ? Math.max(...nums) : 0;
          }
          if (fn === 'MEDIAN') {
            const nums = flattenNumbers(args).sort((a, b) => a - b);
            if (!nums.length) return 0;
            const mid = Math.floor(nums.length / 2);
            return nums.length % 2 !== 0 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
          }
          if (fn === 'STDEV') {
            const nums = flattenNumbers(args);
            if (nums.length < 2) throw new FormulaEvalError(ERR_DIV0);
            const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
            const variance = nums.reduce((acc, x) => acc + Math.pow(x - mean, 2), 0) / (nums.length - 1);
            return Math.round(Math.sqrt(variance) * 100) / 100;
          }
          if (fn === 'COUNT') {
            return flattenValues(args).filter((v) => typeof v === 'number').length;
          }
          if (fn === 'COUNTA') {
            return flattenValues(args).filter((v) => v !== null && v !== '').length;
          }
          if (fn === 'COUNTBLANK') {
            return flattenValues(args).filter((v) => v === null || v === '').length;
          }
          if (fn === 'COUNTIF') {
            const rangeVals = args[0]?.ids ? args[0].ids.map(readCellVal) : [];
            const crit = args[1]?.val ?? null;
            return rangeVals.filter((v) => matchesExcelCriteria(v, crit)).length;
          }
          if (fn === 'SUMIF') {
            const critIds = args[0]?.ids || [];
            const crit = args[1]?.val ?? null;
            const sumIds = args[2]?.ids || critIds;
            let total = 0;
            critIds.forEach((id, idx) => {
              if (matchesExcelCriteria(readCellVal(id), crit)) {
                const targetVal = sumIds[idx] ? readCellVal(sumIds[idx]) : 0;
                if (typeof targetVal === 'number') total += targetVal;
              }
            });
            return Math.round(total * 100) / 100;
          }
          if (fn === 'AVERAGEIF') {
            const critIds = args[0]?.ids || [];
            const crit = args[1]?.val ?? null;
            const avgIds = args[2]?.ids || critIds;
            const collected: number[] = [];
            critIds.forEach((id, idx) => {
              if (matchesExcelCriteria(readCellVal(id), crit)) {
                const targetVal = avgIds[idx] ? readCellVal(avgIds[idx]) : null;
                if (typeof targetVal === 'number') collected.push(targetVal);
              }
            });
            if (!collected.length) throw new FormulaEvalError(ERR_DIV0);
            return Math.round((collected.reduce((a, b) => a + b, 0) / collected.length) * 100) / 100;
          }
          if (fn === 'AND' || fn === 'SI') {
            return flattenValues(args).every((v) => Boolean(v));
          }
          if (fn === 'OR' || fn === 'SAU') {
            return flattenValues(args).some((v) => Boolean(v));
          }
          if (fn === 'NOT' || fn === 'NU') {
            return !Boolean(args[0]?.val);
          }
          if (fn === 'ROUND') {
            const num = toNumber(args[0]?.val ?? 0);
            const digits = toNumber(args[1]?.val ?? 0);
            const factor = Math.pow(10, digits);
            return Math.round(num * factor) / factor;
          }
          if (fn === 'ABS') return Math.abs(toNumber(args[0]?.val ?? 0));
          if (fn === 'SQRT') return Math.round(Math.sqrt(Math.max(0, toNumber(args[0]?.val ?? 0))) * 1000) / 1000;
          if (fn === 'POWER') return Math.pow(toNumber(args[0]?.val ?? 0), toNumber(args[1]?.val ?? 1));
          if (fn === 'MOD') {
            const d = toNumber(args[1]?.val ?? 1);
            if (d === 0) throw new FormulaEvalError(ERR_DIV0);
            return toNumber(args[0]?.val ?? 0) % d;
          }
          if (fn === 'INT') return Math.floor(toNumber(args[0]?.val ?? 0));
          if (fn === 'LEN') return String(args[0]?.val ?? '').length;
          if (fn === 'UPPER') return String(args[0]?.val ?? '').toUpperCase();
          if (fn === 'LOWER') return String(args[0]?.val ?? '').toLowerCase();
          if (fn === 'TRIM') return String(args[0]?.val ?? '').trim().replace(/\s+/g, ' ');
          if (fn === 'LEFT') {
            const s = String(args[0]?.val ?? '');
            const n = Math.max(0, toNumber(args[1]?.val ?? 1));
            return s.slice(0, n);
          }
          if (fn === 'RIGHT') {
            const s = String(args[0]?.val ?? '');
            const n = Math.max(0, toNumber(args[1]?.val ?? 1));
            return n === 0 ? '' : s.slice(-n);
          }
          if (fn === 'MID') {
            const s = String(args[0]?.val ?? '');
            const start1 = Math.max(1, toNumber(args[1]?.val ?? 1));
            const len = Math.max(0, toNumber(args[2]?.val ?? 1));
            return s.slice(start1 - 1, start1 - 1 + len);
          }
          if (fn === 'CONCAT' || fn === 'CONCATENATE') {
            return flattenValues(args).map((v) => String(v ?? '')).join('');
          }
          if (fn === 'TODAY') {
            return new Date().toISOString().slice(0, 10);
          }
          if (fn === 'VLOOKUP') {
            const lookupKey = args[0]?.val ?? null;
            const tableStart = parseCellRef(args[1]?.startRef || '');
            const tableEnd = parseCellRef(args[1]?.endRef || '');
            const colIdxNum = Math.round(toNumber(args[2]?.val ?? 1));
            if (!tableStart || !tableEnd) throw new FormulaEvalError(ERR_VALUE);
            const r1 = Math.min(tableStart.row, tableEnd.row);
            const r2 = Math.max(tableStart.row, tableEnd.row);
            const c1 = Math.min(tableStart.col, tableEnd.col);
            const c2 = Math.max(tableStart.col, tableEnd.col);
            const targetCol = c1 + colIdxNum - 1;
            if (colIdxNum < 1 || targetCol > c2) throw new FormulaEvalError({
              code: '#REF!',
              titleRo: 'Coloană invalidă în VLOOKUP (#REF!)',
              titleEn: 'VLOOKUP column index out of bounds (#REF!)',
              fixRo: 'Al 3-lea argument (col_index_num) depășește numărul de coloane din tabelul selectat.',
              fixEn: 'The 3rd argument (col_index_num) exceeds the width of the table array.',
            });
            for (let r = r1; r <= r2; r++) {
              const firstColId = `${colIndexToLetter(c1)}${r}`;
              const candidate = readCellVal(firstColId);
              if (matchesExcelCriteria(candidate, lookupKey)) {
                return readCellVal(`${colIndexToLetter(targetCol)}${r}`);
              }
            }
            throw new FormulaEvalError(ERR_NA);
          }
          if (fn === 'XLOOKUP') {
            const key = args[0]?.val ?? null;
            const lookupIds = args[1]?.ids || [];
            const returnIds = args[2]?.ids || [];
            const fallback = args[3]?.val;
            for (let idx = 0; idx < lookupIds.length; idx++) {
              if (matchesExcelCriteria(readCellVal(lookupIds[idx]), key)) {
                return returnIds[idx] ? readCellVal(returnIds[idx]) : null;
              }
            }
            if (fallback !== undefined) return fallback;
            throw new FormulaEvalError(ERR_NA);
          }

          throw new FormulaEvalError({
            code: '#NAME?',
            titleRo: `Funcție necunoscută: ${fn}() (#NAME?)`,
            titleEn: `Unknown function: ${fn}() (#NAME?)`,
            fixRo: `Verifică numele funcției Excel (ex: SUM, AVERAGE, IF, COUNTIF, VLOOKUP, XLOOKUP).`,
            fixEn: `Check Excel function spelling (e.g., SUM, AVERAGE, IF, COUNTIF, VLOOKUP, XLOOKUP).`,
          });
        }

        consume();
        return null;
      };

      const finalVal = evalComparison();
      const display =
        finalVal === null || finalVal === undefined
          ? ''
          : typeof finalVal === 'boolean'
          ? finalVal
            ? 'TRUE'
            : 'FALSE'
          : typeof finalVal === 'number'
          ? Number.isInteger(finalVal)
            ? String(finalVal)
            : String(Math.round(finalVal * 100) / 100)
          : String(finalVal);

      const res: EvaluatedCell = {
        id: cellId,
        raw,
        isFormula: true,
        value: finalVal,
        display,
        precedents: Array.from(precedentSet),
      };
      evaluated[cellId] = res;
      return res;
    } catch (err) {
      const info: ExcelErrorInfo =
        err instanceof FormulaEvalError
          ? err.info
          : {
              code: '#ERR!',
              titleRo: 'Eroare de sintaxă (#ERR!)',
              titleEn: 'Formula syntax error (#ERR!)',
              fixRo: 'Verifică parantezele și separatorii (poți folosi atât ";" cât și ",").',
              fixEn: 'Check matching parentheses and argument separators (";" or ",").',
            };
      const res: EvaluatedCell = {
        id: cellId,
        raw,
        isFormula: true,
        value: info.code,
        display: info.code,
        error: info,
        precedents: Array.from(precedentSet),
      };
      evaluated[cellId] = res;
      return res;
    } finally {
      visiting.delete(cellId);
    }
  };

  for (const id of Object.keys(rawCells)) {
    evalCell(id);
  }

  return { cells: evaluated, dependentsMap };
}
