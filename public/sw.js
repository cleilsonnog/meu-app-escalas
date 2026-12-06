// Service worker mínimo: só torna o app instalável (PWA).
//
// NÃO adicionar um handler de "fetch". Interceptar a navegação quebra o handshake do
// Clerk ao voltar para o app depois de um tempo em segundo plano (o token de sessão
// expira, o Clerk renova com redirecionamentos e o PWA entra em loop de recarregamento).
// O Chrome não exige mais um handler de fetch para o app ser instalável.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  // Apaga os caches das versões anteriores (escalas-shell-v1/v2) e assume as abas abertas
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});
