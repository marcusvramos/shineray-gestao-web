export type LoginParams = { email: string; password: string };
export type ResetRequestParams = { email: string };
export type ResetPasswordParams = { token: string; password: string };

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const authApi = {
  async login({ email, password }: LoginParams) {
    await delay(700);
    if (email.toLowerCase() === 'teste@gmail.com' && password === '123123') {
      return { token: 'fake-jwt-token', user: { name: 'Moni Roy', email } };
    }
    throw new Error('Credenciais inválidas');
  },

  async requestPasswordReset({ email }: ResetRequestParams) {
    await delay(700);
    if (!email.includes('@')) throw new Error('E-mail inválido');
    return { ok: true };
  },

  async resetPassword({ token, password }: ResetPasswordParams) {
    await delay(700);
    if (!token || token.length < 10) throw new Error('Token inválido ou expirado');
    if (password.length < 6) throw new Error('Senha fraca');
    return { ok: true };
  },
};
