// Stage 6 uses in-memory demo IDs until PostgreSQL replaces storage in Stage 7.
let counter = 100;

function nextId() {
  counter += 1;
  return counter;
}

module.exports = { nextId };
