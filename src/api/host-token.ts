/**
 * Guarda o hostToken por aba (sessionStorage), não por navegador.
 *
 * Com localStorage, qualquer aba do mesmo navegador que abrisse o link de
 * participante herdava o token e via os controles do criador. Agora só a aba
 * que criou a sala ou abriu o link de administração (?adminToken=) tem os
 * controles. Recarregar a aba mantém o token; uma aba nova precisa do link
 * de administração.
 */
const key = (code: string) => `termofeed_host_${code}`;

export function saveHostToken(code: string, token: string): void {
  try {
    sessionStorage.setItem(key(code), token);
  } catch (err) {
    console.warn('Não foi possível salvar o hostToken:', err);
  }
}

export function loadHostToken(code: string): string | null {
  try {
    // Remove a cópia antiga do localStorage, que vazava para outras abas.
    localStorage.removeItem(key(code));
  } catch {
    // ignora
  }
  try {
    return sessionStorage.getItem(key(code));
  } catch {
    return null;
  }
}
