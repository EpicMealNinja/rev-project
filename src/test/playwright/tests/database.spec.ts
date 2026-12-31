import { expect } from '@playwright/test';
import { DatabaseSync } from 'node:sqlite';
import { resolve } from 'node:path';
import { planetariumTest as test } from '../fixtures/planetariumTestBase';

test.describe('Database Validation Tests', () => {
    test.beforeEach(async ({ request }) => {
        expect((await request.post('http://localhost:8080/reset')).status()).toBe(200);
    });

    function withDatabase(check: (db: DatabaseSync) => void) {
        const db = new DatabaseSync(resolve(process.env.PLANETARIUM_TEST_DB ?? 'planetarium.db'), { readOnly: true });
        try {
            check(db);
        } finally {
            db.close();
        }
    }

    for (const { table, names } of [
        { table: 'planets', names: ['Earth', 'Mars'] },
        { table: 'moons', names: ['Luna', 'Titan'] },
    ]) {
        for (const name of names) {
            test(`Seeded ${table} contains ${name}`, async () => {
                withDatabase(db => {
                    expect(db.prepare(`SELECT COUNT(*) AS count FROM ${table} WHERE name = ?`).get(name)?.count).toBe(1);
                });
            });
        }
        test(`No duplicate names in ${table}`, async () => {
            withDatabase(db => {
                expect(db.prepare(`SELECT name FROM ${table} GROUP BY name HAVING COUNT(*) > 1`).all()).toEqual([]);
            });
        });
    }
});
