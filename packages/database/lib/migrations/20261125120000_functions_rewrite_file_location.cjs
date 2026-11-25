exports.config = { transaction: true };

const NODE_ENV = process.env['NODE_ENV'];
const ENV_PREFIX = NODE_ENV === 'staging' ? 'staging' : NODE_ENV === 'production' ? 'production' : 'development';

/**
 * @param {import('knex').Knex} knex
 */
exports.up = async function (knex) {
    await knex.raw(
        `UPDATE "function_config_versions"
        SET "file_location" = regexp_replace("file_location", '^[^/]+/', ?)
        WHERE "file_location" <> '_LOCAL_FILE_'
        AND "file_location" NOT LIKE ?`,
        [`${ENV_PREFIX}/`, `${ENV_PREFIX}/%`]
    );
};

/**
 * @param {import('knex').Knex} knex
 */
exports.down = async function () {};
