// The same ladder svitrio enforces, mirrored here so the site can decide what to
// render. Keep the order identical to
// api/internal/customerauth/profile.go — this is a copy, and a copy that drifts
// is worse than no copy at all.
export const ROLES = ['developer', 'manager', 'admin', 'superuser'];

const rank = new Map(ROLES.map((role, index) => [role, index + 1]));

/** Does `have` reach the rung `want`? An unknown rung on either side never
 *  satisfies anything: a role the site does not recognise must fail closed. */
export const roleAtLeast = (have, want) => {
	const h = rank.get(have);
	const w = rank.get(want);
	return Boolean(h && w && h >= w);
};
