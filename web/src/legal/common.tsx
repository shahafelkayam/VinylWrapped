import type { ReactNode } from 'react';
import { OPERATOR, type LegalId } from '../lib/legal.ts';

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

export interface LegalDoc {
  title: string;
  /** Short name for the menu between legal pages. */
  label: string;
  intro: ReactNode;
  sections: LegalSection[];
}

export type LegalDocs = Record<LegalId, LegalDoc>;

export function Email() {
  return <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>;
}

export function External({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a href={to} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

/** On phones the rows stack (see global.css), and each cell repeats its column's name. */
export function LegalTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="legal-table-wrap">
      <table className="legal-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} data-label={head[j]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
