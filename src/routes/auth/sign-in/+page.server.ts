import { error, fail, redirect } from '@sveltejs/kit';
import { loginSchema } from '$lib/valibot'
import { superValidate as useSuperValidate } from 'sveltekit-superforms'
import { valibot } from 'sveltekit-superforms/adapters'

export async function load() {
  return { 
    form: await useSuperValidate(valibot(loginSchema))
  };
}

export const actions = {
  async default(event) {
    const result = await useSuperValidate(event, valibot(loginSchema));

    if (result.valid == false) {
      return fail(400, { form: result.data });
    }
    
    const { error: err } = await event.locals.db.auth.signInWithPassword({
      email: result.data.email,
      password: result.data.password,
    });

    if (err) {
      const { status, message } = handleAuthError(err.message);
      throw error(status, { message });
    }

    return redirect(303, "/");
  }
};

enum AuthErrorKind {
  EMAIL_NOT_CONFIMED,
  INVALID_CREDENTIALS,
  UNKNOWN,
};

function handleAuthError(message: string): { status: number, message: string, kind: AuthErrorKind } {
  message = message.toLowerCase();

  if (message == "email not confirmed") {
    return { 
      status: 400, 
      message: "Revise su bandeja de entrada y siga las instrucciones para confirmarlo.", 
      kind: AuthErrorKind.EMAIL_NOT_CONFIMED 
    };
  } 

  if (message == "invalid login credentials") {
    return { 
      status: 403, 
      message: "Por favor revise su correo electrónico y contraseña.", 
      kind: AuthErrorKind.INVALID_CREDENTIALS 
    };
  }

  return { 
    status: 500, 
    message: "No se ha podido iniciar sesión. Intente más tarde.", 
    kind: AuthErrorKind.UNKNOWN 
  };
}