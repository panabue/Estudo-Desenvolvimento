#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/70d932b31b3260aed0153a18c28e79772b3bcf00c2e15d6685b37a4e50d03b06/contract';
import startContract from '../../snapshots/70d932b31b3260aed0153a18c28e79772b3bcf00c2e15d6685b37a4e50d03b06/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/92040b643a0de0d7dedab8007fb7a741fae04a12a137b97b795ae42a5bcf004b/contract';
import endContract from '../../snapshots/92040b643a0de0d7dedab8007fb7a741fae04a12a137b97b795ae42a5bcf004b/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({ schema: 'public', table: 'Event', constraint: 'Event_company_key' }),
      this.dropColumn({ schema: 'public', table: 'Event', column: 'company' }),
      this.createTable({
        schema: 'public',
        table: 'Company',
        columns: [
          col('ceo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('cnpj', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('cpf', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('state', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Event',
        column: 'companyId',
        type: 'int4',
      }),
      this.addUnique({
        schema: 'public',
        table: 'Company',
        constraint: 'Company_cnpj_key',
        columns: ['cnpj'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Company',
        constraint: 'Company_cpf_key',
        columns: ['cpf'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Event',
        constraint: 'Event_companyId_key',
        columns: ['companyId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Event',
        foreignKey: {
          name: 'Event_companyId_fkey',
          columns: ['companyId'],
          references: { schema: 'public', table: 'Company', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
