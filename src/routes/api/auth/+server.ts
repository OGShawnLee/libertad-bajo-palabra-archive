import type { EmailOtpType } from '@supabase/supabase-js';
import { redirect } from '@sveltejs/kit';

export async function GET(event) {
  const tokenHash = event.url.searchParams.get('token-hash');
  const type = event.url.searchParams.get('type') as EmailOtpType | null;

  if (!tokenHash || !type) {
    return redirect(303, "/auth/error");
  }

  const { error } = await event.locals.db.auth.verifyOtp({
    type, token_hash: tokenHash
  });

  if (error) {
    return redirect(303, "/auth/error");
  }

  return redirect(303, "/");
}

// export const GET: RequestHandler = async ({ url, locals: { db } }) => {
//   const token_hash = url.searchParams.get('token_hash')
//   const type = url.searchParams.get('type') as EmailOtpType | null
//   const next = url.searchParams.get('next') ?? '/'

//   /**
//    * Clean up the redirect URL by deleting the Auth flow parameters.
//    *
//    * `next` is preserved for now, because it's needed in the error case.
//    */
//   const redirectTo = new URL(url)
//   redirectTo.pathname = next
//   redirectTo.searchParams.delete('token_hash')
//   redirectTo.searchParams.delete('type')

//   if (token_hash && type) {
//     const { error } = await supabase.auth.verifyOtp({ type, token_hash })
//     if (!error) {
//       redirectTo.searchParams.delete('next')
//       return redirect(303, redirectTo)
//     }
//   }

//   redirectTo.pathname = '/auth/error'
//   return redirect(303, redirectTo)
// }