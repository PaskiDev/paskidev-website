import { redirect } from '@sveltejs/kit';

// Renamed. The old path keeps working so nothing already linked goes dead.
export const load = () => redirect(308, '/logs');
