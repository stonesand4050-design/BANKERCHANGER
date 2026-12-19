/* eslint-disable camelcase */

exports.shorthands = undefined;

exports.up = (pgm) => {
  pgm.sql(`
    CREATE INDEX markets_search_vector_idx
    ON markets USING GIN (
      to_tsvector(
        'simple',
        coalesce(fighter_a, '') || ' ' || coalesce(fighter_b, '') || ' ' ||
        coalesce(venue, '') || ' ' || coalesce(match_id, '')
      )
    )
  `);
};

exports.down = (pgm) => {
  pgm.sql('DROP INDEX markets_search_vector_idx');
};
