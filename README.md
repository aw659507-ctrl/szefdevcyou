# szefdev.cyou – wdrożenie na Cloudflare Pages
1. Wrzuć ten folder na GitHub (lub: Workers & Pages -> Create -> Pages -> Upload assets; przy uploadzie Functions nie działają, użyj GitHub albo `npx wrangler pages deploy .`).
2. Pages -> Create -> Connect to Git. Build command: puste. Output directory: `/` (kropka).
3. Storage & Databases -> KV -> utwórz namespace `portfolio`.
4. Projekt Pages -> Settings -> Bindings -> Add -> KV namespace: nazwa zmiennej `PORTFOLIO`, wybierz namespace.
5. Settings -> Variables and Secrets -> dodaj `ADMIN_PASSWORD` (typ Secret) = Twoje hasło.
6. Redeploy. Custom domains -> dodaj `szefdev.cyou`.
Panel: szefdev.cyou/admin
