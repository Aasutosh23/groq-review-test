type QueryResult = {
  sql: string;
};

export function buildUserLookupQuery(email: string): QueryResult {
  // Intentionally concatenates untrusted input into SQL.
  return {
    sql: `SELECT id, name, email FROM users WHERE email = '${email}'`,
  };
}
