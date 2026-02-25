/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('users', (table) => {
    table.increments('id').primary(); // Unique ID
    table.string('full_name').notNullable();
    table.string('email').unique().notNullable(); // Ek email se ek hi account
    table.string('password').notNullable(); // Hashed password save karenge
    table.string('phone');
    table.string('role').defaultTo('user'); // 'admin' ya 'user'
    table.timestamps(true, true); // created_at aur updated_at apne aap ban jayenge
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('users');
};